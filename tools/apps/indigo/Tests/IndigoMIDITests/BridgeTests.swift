import CoreMIDI
import Network
import IndigoCore
import XCTest
@testable import IndigoMIDI

/// Runs the bridge against real Core MIDI, with virtual ports in place of Move.
final class BridgeTests: XCTestCase {
    /// The virtual Move's name. It isn't a real Move's, so the tests also pass with a Move plugged in.
    private static let moveName = "Indigo tests Move"
    /// Not the app's, so an Indigo app on the network doesn't join the tests' hosts.
    private static let service = "_indigo-tests._tcp"
    private var client = MIDIClientRef()
    private var bridges: [Bridge] = []
    /// Ports from before the test, such as those of an Indigo app that is open.
    private var others: [MIDIEndpointRef] = []

    override func setUpWithError() throws {
        let status = MIDIClientCreate("Indigo tests" as CFString, nil, nil, &client)
        // The MIDI server isn't available everywhere, such as in some sandboxes.
        try XCTSkipIf(status != noErr, "No MIDI server: \(status)")
        others = MIDIEndpointRef.sources
    }

    override func tearDown() {
        bridges.forEach { $0.stop() }
        bridges = []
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

    /// Live, listening to the app's own port.
    private func live() throws -> Log<Message> {
        let log = Log<Message>()
        var port = MIDIPortRef()
        try check(MIDIInputPortCreateWithProtocol(client, "Live" as CFString, ._1_0, &port) { list, _ in
            // Live drops notes stamped 0.
            for packet in list.unsafeSequence() { XCTAssertNotEqual(packet.pointee.timeStamp, 0) }
            forEachMessage(in: list, log.add)
        })
        var indigo: MIDIEndpointRef?
        wait("finds the app's port") {
            indigo = MIDIEndpointRef.sources.first { $0.displayName == Bridge.portName && !others.contains($0) }
            return indigo != nil
        }
        try check(MIDIPortConnectSource(port, try XCTUnwrap(indigo), nil))
        return log
    }

    /// The Indigo device in Live, setting D minor.
    private func sendDMinor(to port: UInt16) {
        var data = Data("/indigo/key\0,ii\0".utf8)
        data.append(contentsOf: [0, 0, 0, 2, 0, 0, 0b0101, 0b1010_1101])
        let socket = Darwin.socket(AF_INET, SOCK_DGRAM, 0)
        defer { close(socket) }
        var address = sockaddr_in()
        address.sin_family = sa_family_t(AF_INET)
        address.sin_port = port.bigEndian
        address.sin_addr.s_addr = INADDR_LOOPBACK.bigEndian
        let sent = data.withUnsafeBytes { bytes in
            withUnsafePointer(to: &address) {
                $0.withMemoryRebound(to: sockaddr.self, capacity: 1) { sendto(socket, bytes.baseAddress, bytes.count, 0, $0, socklen_t(MemoryLayout<sockaddr_in>.size)) }
            }
        }
        XCTAssertEqual(sent, data.count)
    }

    private func bridge(_ role: Role, keyPort: UInt16, direct: NWEndpoint? = nil, _ statuses: Log<Status>) throws -> Bridge {
        var configuration = Configuration()
        configuration.role = role
        let bridge = try Bridge(configuration: configuration, keyPort: keyPort, direct: direct, service: BridgeTests.service, isMovePort: { $0.displayName == BridgeTests.moveName }) {
            statuses.add($0)
        }
        bridges.append(bridge)
        return bridge
    }

    func testOneMac() throws {
        let move = try source(BridgeTests.moveName)
        let lights = try destination(BridgeTests.moveName)
        let statuses = Log<Status>()
        let bridge = try bridge(.both, keyPort: 27431, statuses)
        let live = try live()
        wait("finds Move") { statuses.all.last?.moveConnected == true }
        // Pad (3, 0) is C, the root.
        wait("lights the pads") { lights.all.contains(Message(0x90, 71, PadColor.indigo.rawValue)) }

        send([Message(0x90, 68, 100)], from: move)
        wait("plays the note") { live.all == [Message(0x90, 57, 100)] }
        wait("lights the held pad") { lights.all.contains(Message(0x90, 68, PadColor.green.rawValue)) }
        lights.clear()
        send([Message(0x80, 68, 0)], from: move)
        wait("ends the note") { live.all.last == Message(0x80, 57, 0) }
        // A is in C major, so the pad fades back to dim on channel 6, then is sent again on channel 1.
        wait("fades the pad back") { lights.all.contains(Message(0x95, 68, PadColor.dim.rawValue)) }
        wait("lights it after the fade") { lights.all.contains(Message(0x90, 68, PadColor.dim.rawValue)) }

        // The root moves to pad (5, 0).
        lights.clear()
        sendDMinor(to: 27431)
        wait("takes Live's key") { statuses.all.last?.tuning.key == 2 && statuses.all.last?.tuning.scaleID == "minor" }
        wait("moves the lights") { lights.all.contains(Message(0x90, 73, PadColor.indigo.rawValue)) }
        lights.clear()
        wait("keeps the lights on") { lights.all.count >= Pad.all.count }

        send([Message(0x90, 68, 100)], from: move)
        wait("plays the note") { live.all.last == Message(0x90, 57, 100) }
        lights.clear()
        bridge.stop()
        wait("ends the held note") { live.all.last == Message(0x80, 57, 0) }
        wait("turns the lights off") { lights.all.contains(Message(0x90, 73, 0)) }

        // A pad pressed as the app quits stays silent.
        live.clear()
        send([Message(0x90, 70, 100)], from: move)
        RunLoop.current.run(until: Date().addingTimeInterval(0.3))
        XCTAssertEqual(live.all, [])
    }

    /// Two bridges, connected over TCP on this Mac.
    func testTwoMacs() throws {
        let move = try source(BridgeTests.moveName)
        let lights = try destination(BridgeTests.moveName)
        let hostStatuses = Log<Status>()
        let host = try bridge(.host, keyPort: 27432, hostStatuses)
        let live = try live()
        wait("opens a port") { host.linkState.port != nil }
        // Before the other Mac connects, so it has to be told on connecting.
        sendDMinor(to: 27432)
        wait("hears Live's key") { hostStatuses.all.last?.liveKey?.root == 2 }

        let statuses = Log<Status>()
        let port = try XCTUnwrap(NWEndpoint.Port(rawValue: try XCTUnwrap(host.linkState.port)))
        let controller = try bridge(.controller, keyPort: 27433, direct: .hostPort(host: "127.0.0.1", port: port), statuses)
        wait("connects") { statuses.all.last?.linked == true && hostStatuses.all.last?.linked == true }
        wait("takes the key from the other Mac") { statuses.all.last?.tuning.scaleID == "minor" }
        wait("lights the pads in it") { lights.all.contains(Message(0x90, 73, PadColor.indigo.rawValue)) }
        XCTAssertEqual(hostStatuses.all.last?.moveConnected, false)

        // Pad (0, 0) is A, and Shift sustains.
        send([Message(0x90, 68, 100), Message(0xB0, 49, 127)], from: move)
        wait("plays in Live") { live.all == [Message(0x90, 57, 100), Message(0xB0, 64, 127)] }

        // The connection goes with a note held. The host ends it, and the controller comes back by itself.
        host.link.set(.off)
        wait("ends what was playing") { live.all.suffix(2) == [Message(0x80, 57, 0), Message(0xB0, 64, 0)] }
        wait("notices") { statuses.all.last?.linked == false }
        controller.stop()
        wait("turns the lights off") { lights.all.last?.data2 == 0 }
    }

    func testChangingRoleEndsNotes() throws {
        let move = try source(BridgeTests.moveName)
        let lights = try destination(BridgeTests.moveName)
        let statuses = Log<Status>()
        let bridge = try bridge(.both, keyPort: 27434, statuses)
        let live = try live()
        wait("finds Move") { statuses.all.last?.moveConnected == true }
        send([Message(0x90, 68, 100)], from: move)
        wait("plays the note") { live.all == [Message(0x90, 57, 100)] }
        var configuration = Configuration()
        configuration.role = .host
        bridge.configure(configuration)
        wait("ends the note") { live.all.last == Message(0x80, 57, 0) }
        wait("lets go of Move") { statuses.all.last?.moveConnected == false }
        wait("turns the lights off") { lights.all.last?.data2 == 0 }
    }

    func testTakesOverTheKeyPortWhenAnotherIndigoQuits() throws {
        let first = try bridge(.both, keyPort: 27435, Log())
        let statuses = Log<Status>()
        _ = try bridge(.both, keyPort: 27435, statuses)
        wait("says the port is taken") { statuses.all.last?.problem != nil }
        first.stop()
        wait("takes the port") { statuses.all.last?.problem == nil }
        sendDMinor(to: 27435)
        wait("hears the key") { statuses.all.last?.liveKey?.root == 2 }
    }

    /// Finds the host as the app does. Some build machines keep Bonjour from working, so it skips there.
    func testFindsTheHostWithBonjour() throws {
        let host = Log<Link.State>()
        let controller = Log<Link.State>()
        let frames = Log<Frame>()
        let a = Link(service: BridgeTests.service, onFrame: { frames.add($0) }, onState: { host.add($0) })
        let b = Link(service: BridgeTests.service, onFrame: { _ in }, onState: { controller.add($0) })
        defer { a.stop(); b.stop() }
        a.set(.host)
        b.set(.controller(host: nil))
        let end = Date().addingTimeInterval(10)
        while controller.all.last?.hosts.isEmpty != false, Date() < end { RunLoop.current.run(until: Date().addingTimeInterval(0.05)) }
        try XCTSkipIf(controller.all.last?.hosts.isEmpty != false, "No Bonjour here: \(controller.all.last?.problem ?? "nothing found")")
        wait("connects") { controller.all.last?.connected == true && host.all.last?.connected == true }
        b.send([.play(Message(0x90, 60, 100))])
        wait("sends") { frames.all == [.play(Message(0x90, 60, 100))] }
    }
}
