import CoreMIDI
import Foundation
import PadlightCore

public struct Configuration: Codable, Equatable, Sendable {
    public var tuning = Tuning()
    /// The MIDI output that gets the notes, by name. Nil is the app's own port, for Live on this Mac.
    public var destination: String?
    public var followLive = true
    public var lights = true

    public init() {}
}

/// What the app shows.
public struct Status: Equatable, Sendable {
    public var moveConnected = false
    public var destinations: [String] = []
    public var destinationConnected = true
    public var liveKey: LiveKey?
    /// The layout in use, with Live's key when following it.
    public var tuning = Tuning()
    public var octave = 0
    public var colors: [Pad: PadColor] = [:]

    public init() {}
}

/// Connects Move, the output and the Live Key device through Core MIDI, and keeps them connected as they come and go.
///
/// Notes are handled on Core MIDI's own thread, so they aren't delayed. `lock` guards everything it shares with
/// `queue`, which looks after the ports. Ports are made and removed outside the lock, because removing one can wait
/// for a message that is being handled.
public final class Bridge: @unchecked Sendable {
    /// The name of the app's own port, which other apps on this Mac see.
    public static let portName = "Padlight"
    /// Without Live open, Move turns its lights off 1–2 s after the last message, so they are sent again.
    private static let keepLit = DispatchTimeInterval.milliseconds(500)

    private let queue = DispatchQueue(label: "com.superhighfives.Padlight.midi", qos: .userInitiated)
    private let lock = NSLock()
    /// Delivers statuses in the order they were made, whichever thread made them.
    private let statusQueue = DispatchQueue(label: "com.superhighfives.Padlight.status", qos: .userInteractive)
    private let onStatus: @Sendable (Status) -> Void

    private var client = MIDIClientRef()
    private var output = MIDIPortRef()
    private var ownSource = MIDIEndpointRef()
    private var ownDestination = MIDIEndpointRef()
    private var timer: DispatchSourceTimer?
    /// Used on `queue` only.
    private var inputs: [MIDIEndpointRef: MIDIPortRef] = [:]

    // Guarded by `lock`.
    private var configuration: Configuration
    private var engine: Engine
    private var liveKey: LiveKey?
    private var move: MIDIEndpointRef?
    private var destination: MIDIEndpointRef?
    private var destinations: [String] = []
    private var sent: [UInt16: UInt8] = [:]
    private var last: Status?
    private var stopped = false

    /// `onStatus` is called in order on a queue of its own, each time something the app shows has changed.
    public init(configuration: Configuration, onStatus: @escaping @Sendable (Status) -> Void) throws {
        self.configuration = configuration
        self.onStatus = onStatus
        engine = Engine(tuning: configuration.tuning)

        try check(MIDIClientCreateWithBlock(Bridge.portName as CFString, &client) { [weak self] notification in
            guard notification.pointee.messageID == .msgSetupChanged else { return }
            self?.queue.async { self?.refresh() }
        })
        try check(MIDIOutputPortCreate(client, "Output" as CFString, &output))
        try check(MIDISourceCreateWithProtocol(client, Bridge.portName as CFString, ._1_0, &ownSource))
        // Live Key can send here when Live is on this Mac.
        try check(MIDIDestinationCreateWithProtocol(client, Bridge.portName as CFString, ._1_0, &ownDestination, keyHandler()))

        queue.sync { refresh() }
        let timer = DispatchSource.makeTimerSource(queue: queue)
        timer.schedule(deadline: .now() + Bridge.keepLit, repeating: Bridge.keepLit)
        timer.setEventHandler { [weak self] in self?.update { $0.sent = [:] } }
        timer.resume()
        self.timer = timer
    }

    deinit {
        timer?.cancel()
        finish()
        MIDIClientDispose(client)
    }

    public func configure(_ new: Configuration) {
        queue.async { [self] in
            update { bridge in
                let lightsWentOff = bridge.configuration.lights && !new.lights
                bridge.configuration = new
                if lightsWentOff { bridge.sendToMove(Engine.lightsOff) }
                bridge.sent = [:]
            }
            refresh()
        }
    }

    /// Lets go of every note, turns the lights off, and ignores anything after that. Call it before the app quits.
    public func stop() {
        queue.sync {
            timer?.cancel()
            finish()
        }
    }

    private func finish() {
        lock.lock()
        defer { lock.unlock() }
        guard !stopped else { return }
        stopped = true
        play(engine.releaseAll())
        if configuration.lights { sendToMove(Engine.lightsOff) }
    }

    // MARK: Ports

    /// Finds Move, the output and the other inputs again.
    private func refresh() {
        let sources = MIDIEndpointRef.sources.filter { $0 != ownSource }
        let available = MIDIEndpointRef.destinations.filter { $0 != ownDestination }
        let moveSource = sources.first(where: \.isMoveLivePort)
        // Never Move's ports: a note sent to its Live port sets a pad's color instead of playing.
        let outputs = available.filter { !$0.isMove && !$0.displayName.isEmpty }

        update { bridge in
            let newMove = moveSource == nil ? nil : available.first(where: \.isMoveLivePort)
            let newDestination = outputs.first { $0.displayName == bridge.configuration.destination }
            if newMove != bridge.move || newDestination != bridge.destination || (bridge.configuration.destination == nil) != bridge.usesOwnPort {
                bridge.play(bridge.engine.releaseAll())
                bridge.sent = [:]
            }
            bridge.move = newMove
            bridge.destination = newDestination
            bridge.usesOwnPort = bridge.configuration.destination == nil
            bridge.destinations = outputs.map(\.displayName).reduce(into: []) { if !$0.contains($1) { $0.append($1) } }
        }

        // Pads from Move, and the key from any input but Move's.
        let wanted = sources.filter { $0 == moveSource || !$0.isMove }
        for (source, port) in inputs where !wanted.contains(source) {
            MIDIPortDispose(port)
            inputs[source] = nil
        }
        for source in wanted where inputs[source] == nil {
            var port = MIDIPortRef()
            let handler = source == moveSource ? padHandler() : keyHandler()
            guard MIDIInputPortCreateWithProtocol(client, "Input" as CFString, ._1_0, &port, handler) == noErr else { continue }
            if MIDIPortConnectSource(port, source, nil) == noErr { inputs[source] = port } else { MIDIPortDispose(port) }
        }
    }

    private var usesOwnPort = true

    private func padHandler() -> MIDIReceiveBlock {
        { [weak self] list, _ in
            self?.update { bridge in
                forEachMessage(in: list) { bridge.play(bridge.engine.receive($0)) }
            }
        }
    }

    private func keyHandler() -> MIDIReceiveBlock {
        let reader = Box(LiveKeyReader())
        return { [weak self] list, _ in
            var key: LiveKey?
            forEachMessage(in: list) { key = reader.value.read($0) ?? key }
            if let key { self?.update { $0.liveKey = key } }
        }
    }

    // MARK: State

    /// Makes a change, then sends the lights and the status that it changed.
    private func update(_ change: (Bridge) -> Void) {
        lock.lock()
        defer { lock.unlock() }
        guard !stopped else { return }
        change(self)
        var tuning = configuration.tuning
        if configuration.followLive, let liveKey {
            tuning.key = liveKey.key
            tuning.scaleID = Scale.closest(to: liveKey.intervals).scale.id
        }
        engine.tuning = tuning
        if configuration.lights { sendLights() }

        var status = Status()
        status.moveConnected = move != nil
        status.destinations = destinations
        status.destinationConnected = configuration.destination == nil || destination != nil
        status.liveKey = liveKey
        status.tuning = tuning
        status.octave = engine.octave
        status.colors = Dictionary(uniqueKeysWithValues: Pad.all.map { ($0, engine.color(of: $0)) })
        guard status != last else { return }
        last = status
        // Queued with the lock held, so statuses line up in the order of the changes.
        statusQueue.async { [onStatus] in onStatus(status) }
    }

    // The rest is called with the lock held.

    private func play(_ messages: [Message]) {
        withEventLists(messages) { list in
            if usesOwnPort { MIDIReceivedEventList(ownSource, list) }
            else if let destination { MIDISendEventList(output, destination, list) }
        }
    }

    private func sendLights() {
        let changed = engine.lights.filter { sent[UInt16($0.status) << 8 | UInt16($0.data1)] != $0.data2 }
        for light in changed { sent[UInt16(light.status) << 8 | UInt16(light.data1)] = light.data2 }
        sendToMove(changed)
    }

    private func sendToMove(_ messages: [Message]) {
        guard let move else { return }
        withEventLists(messages) { MIDISendEventList(output, move, $0) }
    }
}

/// Holds a value for one MIDI input. Core MIDI calls an input's block one message list at a time.
private final class Box<Value>: @unchecked Sendable {
    var value: Value
    init(_ value: Value) { self.value = value }
}
