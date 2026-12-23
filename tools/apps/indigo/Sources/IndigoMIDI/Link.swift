import dnssd
import Foundation
import Network
import IndigoCore

/// Connects two Indigos on the same network. The Mac with Live is the host, and announces itself with Bonjour.
/// The Mac with Move is the controller, and finds it.
///
/// It uses TCP, so a note-off can't get lost. Everything runs on `queue`.
final class Link: @unchecked Sendable {
    enum Mode: Equatable {
        case off
        case host
        /// Connects to this host, or to the first one found.
        case controller(host: String?)
    }

    struct State: Equatable {
        /// Goes up with every connection made or lost.
        var session = 0
        var connected = false
        /// The host's name, on the controller.
        var name: String?
        /// The hosts found, on the controller.
        var hosts: [String] = []
        var problem: String?
        /// The host's port, for tests.
        var port: UInt16?
    }

    static let appService = "_indigo._tcp"
    private static let aliveEvery = 1.0
    private static let goneAfter = 4.0
    private static let retryAfter = 1.0
    private static func problem(_ error: NWError) -> String {
        guard case .dns(let code) = error, code == kDNSServiceErr_PolicyDenied else { return "Indigo is waiting for the network." }
        return "macOS is keeping Indigo off your network. Allow it in System Settings > Privacy & Security > Local Network."
    }

    private let queue = DispatchQueue(label: "com.superhighfives.Indigo.link", qos: .userInteractive)
    private let onFrame: @Sendable (Frame) -> Void
    private let onState: @Sendable (State) -> Void
    /// Where to connect in tests, in place of a host found with Bonjour.
    private let direct: NWEndpoint?
    /// The Bonjour service type. Tests use their own, so an Indigo app on the network doesn't join them.
    private let service: String

    private var mode = Mode.off
    private var state = State() { didSet { if state != oldValue { onState(state) } } }
    private var listener: NWListener?
    private var browser: NWBrowser?
    private var found: [String: NWEndpoint] = [:]
    private var connection: NWConnection?
    private var connectingTo: String?
    private var received: [UInt8] = []
    private var lastHeard = Date.distantPast
    private var timer: DispatchSourceTimer?
    /// Goes up when the mode changes, so work planned before is dropped.
    private var generation = 0

    init(
        direct: NWEndpoint? = nil,
        service: String = Link.appService,
        onFrame: @escaping @Sendable (Frame) -> Void,
        onState: @escaping @Sendable (State) -> Void
    ) {
        self.direct = direct
        self.service = service
        self.onFrame = onFrame
        self.onState = onState
    }

    func set(_ new: Mode) {
        queue.async { [self] in
            guard new != mode else { return }
            tearDown()
            mode = new
            switch new {
            case .off: return
            case .host: listen()
            case .controller: if direct == nil { browse() } else { connect() }
            }
            let timer = DispatchSource.makeTimerSource(queue: queue)
            timer.schedule(deadline: .now() + Link.aliveEvery, repeating: Link.aliveEvery)
            timer.setEventHandler { [weak self] in self?.tick() }
            timer.resume()
            self.timer = timer
        }
    }

    func send(_ frames: [Frame]) {
        guard !frames.isEmpty else { return }
        queue.async { [self] in
            guard state.connected else { return }
            write(frames)
        }
    }

    /// Closes the connection, once what was sent before is on its way. The other side ends its notes when it does.
    func stop() {
        queue.async { [self] in tearDown() }
    }

    private func tearDown() {
        generation += 1
        mode = .off
        timer?.cancel()
        timer = nil
        listener?.cancel()
        listener = nil
        browser?.cancel()
        browser = nil
        found = [:]
        drop()
        state = State(session: state.session)
    }

    private func later(_ work: @escaping (Link) -> Void) {
        let planned = generation
        queue.asyncAfter(deadline: .now() + Link.retryAfter) { [weak self] in
            guard let self, self.generation == planned else { return }
            work(self)
        }
    }

    private var parameters: NWParameters {
        let tcp = NWProtocolTCP.Options()
        // Send each note at once, without waiting to fill a packet.
        tcp.noDelay = true
        let parameters = NWParameters(tls: nil, tcp: tcp)
        parameters.serviceClass = .interactiveVoice
        return parameters
    }

    // MARK: Host

    private func listen() {
        let listener: NWListener
        do { listener = try NWListener(using: parameters) } catch {
            state.problem = "Indigo couldn't open a network port: \(error.localizedDescription)"
            return later { $0.listen() }
        }
        // No name means the Mac's own name.
        listener.service = NWListener.Service(type: service)
        listener.stateUpdateHandler = { [weak self, weak listener] new in
            guard let self, let listener, self.listener === listener else { return }
            switch new {
            case .ready:
                self.state.problem = nil
                self.state.port = listener.port?.rawValue
            case .waiting(let error): self.state.problem = Link.problem(error)
            case .failed:
                listener.cancel()
                self.listener = nil
                self.later { $0.listen() }
            default: break
            }
        }
        listener.newConnectionHandler = { [weak self] new in
            // One controller at a time. A lost one is dropped after a few seconds, and then the next try gets in.
            guard let self, self.connection == nil else { return new.cancel() }
            self.adopt(new)
        }
        self.listener = listener
        listener.start(queue: queue)
    }

    // MARK: Controller

    private func browse() {
        let browser = NWBrowser(for: .bonjour(type: service, domain: nil), using: parameters)
        browser.stateUpdateHandler = { [weak self, weak browser] new in
            guard let self, let browser, self.browser === browser else { return }
            switch new {
            case .ready: self.state.problem = nil
            case .waiting(let error): self.state.problem = Link.problem(error)
            case .failed:
                browser.cancel()
                self.browser = nil
                self.later { $0.browse() }
            default: break
            }
        }
        browser.browseResultsChangedHandler = { [weak self] results, _ in
            guard let self else { return }
            self.found = [:]
            for result in results {
                if case .service(let name, _, _, _) = result.endpoint { self.found[name] = result.endpoint }
            }
            self.state.hosts = self.found.keys.sorted()
            self.connect()
        }
        self.browser = browser
        browser.start(queue: queue)
    }

    private func connect() {
        guard connection == nil, case .controller(let preferred) = mode else { return }
        if let direct {
            connectingTo = "Test host"
            return adopt(NWConnection(to: direct, using: parameters))
        }
        guard let name = preferred ?? found.keys.sorted().first, let endpoint = found[name] else { return }
        connectingTo = name
        adopt(NWConnection(to: endpoint, using: parameters))
    }

    // MARK: The connection

    private func adopt(_ new: NWConnection) {
        connection = new
        received = []
        lastHeard = Date()
        new.stateUpdateHandler = { [weak self, weak new] change in
            guard let self, let new, self.connection === new else { return }
            switch change {
            // Say hello, so the other side knows it got in.
            case .ready: self.write([.alive])
            case .failed, .cancelled: self.lost()
            default: break
            }
        }
        read(new)
        new.start(queue: queue)
    }

    private func read(_ from: NWConnection) {
        from.receive(minimumIncompleteLength: 1, maximumLength: 1024) { [weak self, weak from] data, _, isComplete, error in
            guard let self, let from, self.connection === from else { return }
            if let data {
                self.received += data
                while self.received.count >= Frame.size {
                    let bytes = Array(self.received.prefix(Frame.size))
                    self.received.removeFirst(Frame.size)
                    // Not a Indigo, or not one that this one understands.
                    guard let frame = Frame(bytes: bytes) else { return self.lost() }
                    self.heard(frame)
                }
            }
            if isComplete || error != nil { return self.lost() }
            self.read(from)
        }
    }

    private func heard(_ frame: Frame) {
        lastHeard = Date()
        if !state.connected {
            var new = state
            new.session += 1
            new.connected = true
            new.name = connectingTo
            state = new
        }
        if frame != .alive { onFrame(frame) }
    }

    private func write(_ frames: [Frame]) {
        connection?.send(content: Data(frames.flatMap(\.bytes)), completion: .idempotent)
    }

    private func tick() {
        guard connection != nil else { return }
        // Also gives up on a connection that never gets through.
        if Date().timeIntervalSince(lastHeard) > Link.goneAfter { return lost() }
        write([.alive])
    }

    private func lost() {
        drop()
        if case .controller = mode { later { $0.connect() } }
    }

    private func drop() {
        let old = connection
        connection = nil
        connectingTo = nil
        old?.cancel()
        guard state.connected else { return }
        var new = state
        new.session += 1
        new.connected = false
        new.name = nil
        state = new
    }
}
