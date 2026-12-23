import AppKit
import IndigoCore
import IndigoMIDI
import IndigoUpdate
import ServiceManagement

@MainActor
public final class AppModel: ObservableObject {
    private static let configurationKey = "configuration"

    @Published public var configuration: Configuration {
        didSet {
            guard configuration != oldValue else { return }
            save()
            bridge?.configure(configuration)
        }
    }
    @Published public internal(set) var status = Status()
    /// Why something didn't work, to show in the panel.
    @Published public internal(set) var problem: String?
    @Published public private(set) var opensAtLogin = SMAppService.mainApp.status == .enabled

    /// Whether someone has said what this Mac has. Until then, the panel asks.
    @Published private(set) var hasChosenRole: Bool
    let updater: Updater

    private let defaults: UserDefaults
    private var bridge: Bridge?

    public init(defaults: UserDefaults = .standard, updater: Updater? = nil) {
        self.defaults = defaults
        self.updater = updater ?? Updater()
        let saved = defaults.data(forKey: Self.configurationKey).flatMap { try? JSONDecoder().decode(Configuration.self, from: $0) }
        configuration = saved ?? Configuration()
        // Only a changed configuration is saved, so there is none before the first choice.
        hasChosenRole = saved != nil
    }

    private func save() {
        if let data = try? JSONEncoder().encode(configuration) { defaults.set(data, forKey: Self.configurationKey) }
    }

    public func start() {
        guard bridge == nil else { return }
        updater.start()
        do {
            bridge = try Bridge(configuration: configuration) { [weak self] status in
                // The main queue keeps their order, which separate Tasks might not.
                DispatchQueue.main.async { MainActor.assumeIsolated { self?.status = status } }
            }
        } catch {
            problem = "Indigo couldn't start MIDI (\(error)). Quit it and open it again."
        }
    }

    public func stop() {
        bridge?.stop()
    }

    public func setOpensAtLogin(_ on: Bool) {
        do {
            if on { try SMAppService.mainApp.register() } else { try SMAppService.mainApp.unregister() }
            problem = nil
        } catch {
            problem = "macOS didn't change Open at login: \(error.localizedDescription)"
        }
        opensAtLogin = SMAppService.mainApp.status == .enabled
    }

    /// The Max for Live device that comes with the app.
    var device: URL? { Bundle.main.url(forResource: "Indigo", withExtension: "amxd") }

    func showDevice() {
        if let device { NSWorkspace.shared.activateFileViewerSelecting([device]) }
    }

    var role: Role { configuration.role }

    func choose(_ role: Role) {
        configuration.role = role
        // Also when it was that already, so the panel stops asking.
        save()
        hasChosenRole = true
    }

    /// Live sets the key and scale now, so the panel has no pickers for them.
    var followsLive: Bool { configuration.followLive && status.liveKey != nil }

    /// The key, or the app's name on a Mac that has no key to show.
    var title: String {
        if !role.hasMove, status.liveKey == nil { return "Indigo" }
        return "\(noteNames[status.tuning.key]) \(status.tuning.scale.name)"
    }

    /// Live's scale isn't one of Indigo's, so the panel shows the closest.
    var isClosestScale: Bool {
        guard role == .host || followsLive, let key = status.liveKey else { return false }
        return !Scale.closest(to: key.intervals).exact
    }

    /// Something Indigo connects to, for the line of dots under the title.
    struct Connection: Identifiable, Equatable {
        let name: String
        let isOn: Bool
        var id: String { name }
    }

    var connections: [Connection] {
        var all: [Connection] = []
        if role.hasMove { all.append(Connection(name: "Move", isOn: status.moveConnected)) }
        switch role {
        case .controller: all.append(Connection(name: status.hostName ?? configuration.host ?? "Mac with Live", isOn: status.linked))
        case .host: all.append(Connection(name: "Mac with Move", isOn: status.linked))
        case .both: break
        }
        if role == .host || configuration.followLive { all.append(Connection(name: "Live's key", isOn: status.liveKey != nil)) }
        return all
    }

    /// What to do next, while something is missing. The panel shows one at a time.
    enum Step: Equatable {
        case chooseRole
        case connectMove
        case openOnTheOtherMac
        case setUpLive
    }

    var step: Step? {
        if !hasChosenRole { return .chooseRole }
        if role.hasMove, !status.moveConnected { return .connectMove }
        if role != .both, !status.linked { return .openOnTheOtherMac }
        if role.hasLive, status.liveKey == nil, role == .host || configuration.followLive { return .setUpLive }
        return nil
    }

    /// Everything that should work does, for the menu bar icon.
    public var isReady: Bool { (!role.hasMove || status.moveConnected) && (role == .both || status.linked) }
}
