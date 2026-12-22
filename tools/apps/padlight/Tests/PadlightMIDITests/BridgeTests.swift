import CoreMIDI
import PadlightCore
import XCTest
@testable import PadlightMIDI

/// Runs the bridge against real Core MIDI, with virtual ports in place of Move, the network session and Live Key.
final class BridgeTests: XCTestCase {
    private var client = MIDIClientRef()
    private var bridge: Bridge?

    override func setUpWithError() throws {
        let status = MIDIClientCreate("Padlight tests" as CFString, nil, nil, &client)
        // The MIDI server isn't available everywhere, such as in some sandboxes.
        try XCTSkipIf(status != noErr, "No MIDI server: \(status)")
    }

    override func tearDown() {
        bridge?.stop()
        bridge = nil
        MIDIClientDispose(client)
    }

    private final class Log<Item>: @unchecked Sendable {
        private let lock = NSLock()
        private var items: [Item] = []
        func add(_ item: Item) { lock.withLock { items.append(item) } }
        func clear() { lock.withLock { items = [] } }
        var all: [Item] { lock.withLock { items } }
    }

    private func source(_ name: String) throws -> MIDIEndpointRef {
        var endpoint = MIDIEndpointRef()
        try check(MIDISourceCreateWithProtocol(client, name as CFString, ._1_0, &endpoint))
        return endpoint
    }

    private func destination(_ name: String) throws -> Log<Message> {
        let log = Log<Message>()
        var endpoint = MIDIEndpointRef()
        try check(MIDIDestinationCreateWithProtocol(client, name as CFString, ._1_0, &endpoint) { list, _ in
            forEachMessage(in: list, log.add)
        })
        return log
    }

    private func send(_ messages: [Message], from source: MIDIEndpointRef) {
        withEventLists(messages) { MIDIReceivedEventList(source, $0) }
    }

    private func wait(_ what: String, _ condition: () -> Bool, line: UInt = #line) {
        let end = Date().addingTimeInterval(5)
        while !condition(), Date() < end { RunLoop.current.run(until: Date().addingTimeInterval(0.01)) }
        XCTAssertTrue(condition(), what, line: line)
    }

    func testPlaysToTheNetworkAndLightsThePadsInLivesKey() throws {
        let move = try source("Ableton Move Live Port")
        let lights = try destination("Ableton Move Live Port")
        let network = try destination("Test Session")
        let live = try source("Test Session")
        let statuses = Log<Status>()
        var configuration = Configuration()
        configuration.destination = "Test Session"
        bridge = try Bridge(configuration: configuration, onStatus: { statuses.add($0) })

        wait("finds Move") { statuses.all.last?.moveConnected == true }
        XCTAssertEqual(statuses.all.last?.destinations.contains("Test Session"), true)
        XCTAssertEqual(statuses.all.last?.destinations.contains("Ableton Move Live Port"), false)
        // Pad (3, 0) is C, the root.
        wait("lights the pads") { lights.all.contains(Message(0x90, 71, PadColor.cyan.rawValue)) }

        send([Message(0x90, 68, 100)], from: move)
        wait("sends the note") { network.all == [Message(0x90, 57, 100)] }
        wait("lights the held pad") { lights.all.contains(Message(0x90, 68, PadColor.green.rawValue)) }
        send([Message(0x80, 68, 0)], from: move)
        wait("ends the note") { network.all.last == Message(0x80, 57, 0) }

        // D minor from Live. The root moves to pad (5, 0).
        lights.clear()
        send([Message(0xB0, 20, 2), Message(0xB0, 21, 0b101101), Message(0xB0, 22, 0b010110)], from: live)
        wait("takes Live's key") { statuses.all.last?.tuning.key == 2 && statuses.all.last?.tuning.scaleID == "minor" }
        wait("moves the lights") { lights.all.contains(Message(0x90, 73, PadColor.cyan.rawValue)) }

        // The lights are sent again, so Move keeps them on.
        lights.clear()
        wait("keeps the lights on") { lights.all.count >= Pad.all.count }

        send([Message(0x90, 68, 100)], from: move)
        wait("sends the note") { network.all.last == Message(0x90, 57, 100) }
        lights.clear()
        bridge?.stop()
        wait("ends the held note") { network.all.last == Message(0x80, 57, 0) }
        wait("turns the lights off") { lights.all.contains(Message(0x90, 73, 0)) }

        // A pad pressed as the app quits stays silent.
        network.clear()
        send([Message(0x90, 70, 100)], from: move)
        RunLoop.current.run(until: Date().addingTimeInterval(0.3))
        XCTAssertEqual(network.all, [])
    }

    func testSwitchesToItsOwnPortWithoutLeavingANoteOn() throws {
        let move = try source("Ableton Move Live Port")
        _ = try destination("Ableton Move Live Port")
        let network = try destination("Test Session")
        let statuses = Log<Status>()
        var configuration = Configuration()
        configuration.destination = "Test Session"
        bridge = try Bridge(configuration: configuration, onStatus: { statuses.add($0) })
        wait("finds Move") { statuses.all.last?.moveConnected == true }
        send([Message(0x90, 68, 100)], from: move)
        wait("sends the note") { network.all == [Message(0x90, 57, 100)] }

        // Live on this Mac, listening to the app's own port.
        let own = Log<Message>()
        var port = MIDIPortRef()
        try check(MIDIInputPortCreateWithProtocol(client, "In" as CFString, ._1_0, &port) { list, _ in forEachMessage(in: list, own.add) })
        let padlight = try XCTUnwrap(MIDIEndpointRef.sources.first { $0.displayName == Bridge.portName })
        try check(MIDIPortConnectSource(port, padlight, nil))

        configuration.destination = nil
        bridge?.configure(configuration)
        wait("ends the note on the old output") { network.all.last == Message(0x80, 57, 0) }
        send([Message(0x90, 69, 100)], from: move)
        wait("plays on its own port") { own.all.contains(Message(0x90, 58, 100)) }
        XCTAssertFalse(network.all.contains(Message(0x90, 58, 100)))
    }
}
