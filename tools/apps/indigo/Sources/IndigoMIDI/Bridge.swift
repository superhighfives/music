import CoreMIDI
import Foundation
import Network
import IndigoCore

/// What is on this Mac.
public enum Role: String, Codable, CaseIterable, Sendable {
    /// Move. Another Mac has Live.
    case controller
    /// Live. Another Mac has Move.
    case host
    /// Move and Live.
    case both

    public var hasMove: Bool { self != .host }
    public var hasLive: Bool { self != .controller }
}

public struct Configuration: Codable, Equatable, Sendable {
    public var role = Role.both
    /// On the controller, the name of the Mac to play. Nil is the first one found.
    public var host: String?
    public var tuning = Tuning()
    public var followLive = true
    public var lights = true

    public init() {}
}

/// What the app shows.
public struct Status: Equatable, Sendable {
    public var moveConnected = false
    /// The other Mac is connected.
    public var linked = false
    /// The host's name, on the controller.
    public var hostName: String?
    /// The hosts found, on the controller.
    public var hosts: [String] = []
    public var problem: String?
    public var liveKey: LiveKey?
    /// The layout in use, with Live's key when following it.
    public var tuning = Tuning()
    public var octave = 0
    public var colors: [Pad: PadColor] = [:]

    public init() {}
}

/// Connects Move, Live and the other Mac, and keeps them connected as they come and go.
///
/// Move's messages are handled on Core MIDI's own thread, so notes aren't delayed. `lock` guards everything that
/// more than one thread uses. `queue` looks after the MIDI ports. They are made and removed outside the lock,
/// because removing one can wait for a message that is being handled.
public final class Bridge: @unchecked Sendable {
    /// The MIDI input that Live sees.
    public static let portName = "Indigo"
    /// The same every time the app opens, so other apps know the port again.
    private static let portID: Int32 = 0x50_41_44_4C
    /// Without Live open, Move turns its lights off 1–2 s after the last message, so they are sent again.
    private static let keepLit = DispatchTimeInterval.milliseconds(500)
    /// A note-on on channel 6 fades a pad from its last color to the new one, in about 0.8 s. About 2 s later Move
    /// turns that light off, so it is sent again on channel 1 when the fade is done. From web/src/chords/lib/move.ts.
    private static let fadeChannel: UInt8 = 6
    private static let fadeTime = DispatchTimeInterval.milliseconds(900)

    private let queue = DispatchQueue(label: "com.superhighfives.Indigo.midi", qos: .userInitiated)
    private let lock = NSLock()
    /// Delivers statuses in the order they were made, whichever thread made them.
    private let statusQueue = DispatchQueue(label: "com.superhighfives.Indigo.status", qos: .userInteractive)
    private let onStatus: @Sendable (Status) -> Void
    private let keyPort: UInt16
    /// Which port is Move's. Tests pick their own virtual ports, so a real Move that is plugged in doesn't get used.
    private let isMovePort: @Sendable (MIDIEndpointRef) -> Bool

    private var client = MIDIClientRef()
    private var output = MIDIPortRef()
    private var timer: DispatchSourceTimer?
    /// Set in `init`, before anything can use it. It can't be a `let`, because its callbacks need `self` first.
    private(set) var link: Link!

    // Used on `queue` only.
    private var input: (source: MIDIEndpointRef, port: MIDIPortRef)?
    private var keyListener: KeyListener?

    // Guarded by `lock`.
    private var configuration: Configuration
    private var engine: Engine
    private var liveKey: LiveKey?
    private var move: MIDIEndpointRef?
    /// The app's own port, on a Mac with Live.
    private var livePort: MIDIEndpointRef?
    private var remote = Sounding()
    private(set) var linkState = Link.State()
    private var keyProblem: String?
    private var sent: [UInt16: UInt8] = [:]
    /// Pads that were playing when the lights were last sent.
    private var playing: Set<UInt8> = []
    /// Pads in a fade, with the color they fade to. `id` tells a fade from a newer one on the same pad.
    private var fading: [UInt8: (color: UInt8, id: Int)] = [:]
    private var fadeID = 0
    private var last: Status?
    private var stopped = false

    /// `onStatus` is called in order on a queue of its own, each time something the app shows has changed.
    public convenience init(configuration: Configuration, onStatus: @escaping @Sendable (Status) -> Void) throws {
        try self.init(configuration: configuration, keyPort: KeyListener.port, direct: nil, onStatus: onStatus)
    }

    init(
        configuration: Configuration,
        keyPort: UInt16,
        direct: NWEndpoint?,
        service: String = Link.appService,
        isMovePort: @escaping @Sendable (MIDIEndpointRef) -> Bool = { $0.isMoveLivePort },
        onStatus: @escaping @Sendable (Status) -> Void
    ) throws {
        self.configuration = configuration
        self.keyPort = keyPort
        self.isMovePort = isMovePort
        self.onStatus = onStatus
        engine = Engine(tuning: configuration.tuning)
        link = Link(
            direct: direct,
            service: service,
            onFrame: { [weak self] frame in self?.receive(frame) },
            onState: { [weak self] state in self?.linkChanged(state) }
        )
        try check(MIDIClientCreateWithBlock(Bridge.portName as CFString, &client) { [weak self] notification in
            guard notification.pointee.messageID == .msgSetupChanged else { return }
            self?.queue.async { self?.refresh() }
        })
        try check(MIDIOutputPortCreate(client, "Output" as CFString, &output))

        queue.sync { apply() }
        let timer = DispatchSource.makeTimerSource(queue: queue)
        timer.schedule(deadline: .now() + Bridge.keepLit, repeating: Bridge.keepLit)
        timer.setEventHandler { [weak self] in
            self?.update { $0.sent = [:] }
            self?.listenForKey()
        }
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
                let old = bridge.configuration
                if old.role != new.role {
                    // End everything where it is playing now, before that changes.
                    bridge.releaseAll()
                    bridge.liveKey = nil
                }
                if old.lights, old.role.hasMove, !new.lights || !new.role.hasMove { bridge.sendToMove(Engine.lightsOff) }
                bridge.configuration = new
                bridge.sent = [:]
            }
            apply()
        }
    }

    /// Lets go of every note, turns the lights off, and ignores anything after that. Call it before the app quits.
    public func stop() {
        queue.sync {
            timer?.cancel()
            keyListener = nil
            finish()
        }
    }

    private func finish() {
        lock.lock()
        let first = !stopped
        stopped = true
        if first {
            releaseAll()
            if configuration.lights, configuration.role.hasMove { sendToMove(Engine.lightsOff) }
        }
        lock.unlock()
        if first { link.stop() }
    }

    // MARK: Ports, on `queue`

    /// Opens what this Mac's role needs, and closes the rest.
    private func apply() {
        lock.lock()
        let role = configuration.role
        let host = configuration.host
        let port = livePort
        let isStopped = stopped
        lock.unlock()
        guard !isStopped else { return }

        if role.hasLive, port == nil {
            var source = MIDIEndpointRef()
            if MIDISourceCreateWithProtocol(client, Bridge.portName as CFString, ._1_0, &source) == noErr {
                MIDIObjectSetIntegerProperty(source, kMIDIPropertyUniqueID, Bridge.portID)
                update { $0.livePort = source }
            }
        } else if !role.hasLive, let port {
            update { $0.livePort = nil }
            MIDIEndpointDispose(port)
        }

        listenForKey()
        switch role {
        case .controller: link.set(.controller(host: host))
        case .host: link.set(.host)
        case .both: link.set(.off)
        }
        refresh()
    }

    /// Opens the port for the Live device. Tried again with the lights, in case another Indigo had it and quit.
    private func listenForKey() {
        lock.lock()
        let wanted = configuration.role.hasLive && !stopped
        lock.unlock()
        guard wanted else {
            keyListener = nil
            return update { $0.keyProblem = nil }
        }
        guard keyListener == nil else { return }
        do {
            keyListener = try KeyListener(port: keyPort, queue: queue) { [weak self] key in self?.update { $0.hear(key) } }
            update { $0.keyProblem = nil }
        } catch {
            update { $0.keyProblem = "Indigo can't hear its Live device (\(error.localizedDescription)). Is another Indigo open?" }
        }
    }

    /// Finds Move again.
    private func refresh() {
        lock.lock()
        let wanted = configuration.role.hasMove && !stopped
        lock.unlock()
        let source = wanted ? MIDIEndpointRef.sources.first(where: isMovePort) : nil
        let destination = source == nil ? nil : MIDIEndpointRef.destinations.first(where: isMovePort)
        update { bridge in
            guard destination != bridge.move else { return }
            bridge.play(bridge.engine.releaseAll())
            bridge.sent = [:]
            bridge.move = destination
        }

        guard input?.source != source else { return }
        if let input { MIDIPortDispose(input.port) }
        input = nil
        guard let source else { return }
        var port = MIDIPortRef()
        let created = MIDIInputPortCreateWithProtocol(client, "Input" as CFString, ._1_0, &port) { [weak self] list, _ in
            self?.update { bridge in
                forEachMessage(in: list) { bridge.play(bridge.engine.receive($0)) }
            }
        }
        guard created == noErr else { return }
        if MIDIPortConnectSource(port, source, nil) == noErr { input = (source, port) } else { MIDIPortDispose(port) }
    }

    // MARK: The other Mac, on the link's queue

    private func receive(_ frame: Frame) {
        update { bridge in
            switch frame {
            case .play(let message) where bridge.configuration.role == .host:
                bridge.remote.follow(message)
                bridge.sendToLive([message])
            case .key(let key) where bridge.configuration.role == .controller:
                bridge.liveKey = key
            default:
                break
            }
        }
    }

    private func linkChanged(_ state: Link.State) {
        update { bridge in
            if state.session != bridge.linkState.session {
                // Each side ends its own: the controller forgets what it held, and the host ends what was playing.
                _ = bridge.engine.releaseAll()
                bridge.sendToLive(bridge.remote.releaseAll())
            }
            bridge.linkState = state
            if state.connected, bridge.configuration.role == .host, let key = bridge.liveKey { bridge.link.send([.key(key)]) }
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
        if configuration.followLive || !configuration.role.hasMove, let liveKey {
            tuning.key = liveKey.root
            tuning.scaleID = Scale.closest(to: liveKey.intervals).scale.id
        }
        engine.tuning = tuning
        if configuration.lights, configuration.role.hasMove { sendLights() }

        var status = Status()
        status.moveConnected = move != nil
        status.linked = linkState.connected
        status.hostName = linkState.name
        status.hosts = linkState.hosts
        status.problem = linkState.problem ?? keyProblem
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

    /// The device repeats its key, so only a new one goes to the other Mac.
    private func hear(_ key: LiveKey) {
        guard key != liveKey else { return }
        liveKey = key
        if configuration.role == .host { link.send([.key(key)]) }
    }

    /// Plays Move's notes, in Live here or on the other Mac.
    private func play(_ messages: [Message]) {
        if configuration.role == .controller { link.send(messages.map(Frame.play)) } else { sendToLive(messages) }
    }

    private func releaseAll() {
        play(engine.releaseAll())
        sendToLive(remote.releaseAll())
    }

    private func sendToLive(_ messages: [Message]) {
        guard let livePort else { return }
        withEventLists(messages) { MIDIReceivedEventList(livePort, $0) }
    }

    /// Sends the lights that changed. A pad that stops playing fades back, like the Chords page.
    private func sendLights() {
        let playingNow = Set(Pad.all.filter(engine.isPlaying).map(\.number))
        var messages: [Message] = []
        for light in engine.lights {
            let key = UInt16(light.status) << 8 | UInt16(light.data1)
            guard sent[key] != light.data2 else { continue }
            sent[key] = light.data2
            guard light.status == 0x90 else {
                messages.append(light)
                continue
            }
            let pad = light.data1
            // The keep-lit timer forgets what was sent. Sending the color on channel 1 now would stop the fade.
            if fading[pad]?.color == light.data2 { continue }
            fading[pad] = nil
            guard playing.contains(pad), !playingNow.contains(pad) else {
                messages.append(light)
                continue
            }
            messages.append(Message(0x90 | (Bridge.fadeChannel - 1), pad, light.data2))
            fadeID += 1
            let id = fadeID
            fading[pad] = (light.data2, id)
            queue.asyncAfter(deadline: .now() + Bridge.fadeTime) { [weak self] in
                self?.update { bridge in
                    guard bridge.fading[pad]?.id == id else { return }
                    bridge.fading[pad] = nil
                    bridge.sent[key] = nil
                }
            }
        }
        playing = playingNow
        sendToMove(messages)
    }

    private func sendToMove(_ messages: [Message]) {
        guard let move else { return }
        withEventLists(messages) { MIDISendEventList(output, move, $0) }
    }
}
