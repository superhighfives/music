import AppKit
import PadlightCore
import PadlightMIDI
import ServiceManagement

@MainActor
public final class AppModel: ObservableObject {
    private static let configurationKey = "configuration"

    @Published public var configuration: Configuration {
        didSet {
            guard configuration != oldValue else { return }
            if let data = try? JSONEncoder().encode(configuration) { defaults.set(data, forKey: Self.configurationKey) }
            bridge?.configure(configuration)
        }
    }
    @Published public internal(set) var status = Status()
    /// Why something didn't work, to show in the panel.
    @Published public internal(set) var problem: String?
    @Published public private(set) var opensAtLogin = SMAppService.mainApp.status == .enabled

    private let defaults: UserDefaults
    private var bridge: Bridge?

    public init(defaults: UserDefaults = .standard) {
        self.defaults = defaults
        let saved = defaults.data(forKey: Self.configurationKey).flatMap { try? JSONDecoder().decode(Configuration.self, from: $0) }
        configuration = saved ?? Configuration()
    }

    public func start() {
        guard bridge == nil else { return }
        do {
            bridge = try Bridge(configuration: configuration) { [weak self] status in
                // The main queue keeps their order, which separate Tasks might not.
                DispatchQueue.main.async { MainActor.assumeIsolated { self?.status = status } }
            }
        } catch {
            problem = "Padlight couldn't start MIDI (\(error)). Quit it and open it again."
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
    var device: URL? { Bundle.main.url(forResource: "Padlight", withExtension: "amxd") }

    func showDevice() {
        if let device { NSWorkspace.shared.activateFileViewerSelecting([device]) }
    }

    var role: Role { configuration.role }

    /// Live sets the key and scale now, so the pickers are off.
    var followsLive: Bool { configuration.followLive && status.liveKey != nil }

    var title: String {
        if role.hasMove, !status.moveConnected { return "Move not found" }
        if role == .host, status.liveKey == nil { return "Padlight" }
        return "\(noteNames[status.tuning.key]) \(status.tuning.scale.name)"
    }

    /// How the other Mac is doing.
    var linkStatus: String {
        switch role {
        case .both: return ""
        case .host: return status.linked ? "Connected to the Mac with Move." : "Open Padlight on the Mac with Move, and choose Move there."
        case .controller:
            if status.linked { return "Connected to \(status.hostName ?? "the Mac with Live")." }
            if let host = configuration.host { return "Looking for \(host)." }
            return status.hosts.isEmpty ? "Open Padlight on the Mac with Live, and choose Live there." : "Connecting."
        }
    }

    var keyStatus: String {
        if role.hasMove, !configuration.followLive { return "" }
        guard let key = status.liveKey else {
            return role.hasLive
                ? "No key from Live yet. Drop the Padlight device on a MIDI track, and turn on Scale in Live's control bar."
                : "No key from Live yet."
        }
        return Scale.closest(to: key.intervals).exact ? "Key and scale from Live." : "Key from Live, with the closest scale to Live's."
    }

    /// Everything that should work does, for the menu bar icon.
    public var isReady: Bool { (!role.hasMove || status.moveConnected) && (role == .both || status.linked) }
}
