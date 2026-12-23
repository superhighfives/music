import AppKit

/// Looks for new releases on GitHub, and installs one when you ask. It never restarts Indigo by itself, because
/// you could be playing.
@MainActor
public final class Updater: ObservableObject {
    public enum State: Equatable, Sendable {
        case idle
        case checking
        case upToDate
        case available(Release)
        case installing(Release)
        /// The release is nil when the check itself failed.
        case failed(String, Release?)
    }

    private static let releases = URL(string: "https://api.github.com/repos/superhighfives/music/releases?per_page=100")!
    private static let checkEvery: Duration = .seconds(6 * 60 * 60)

    @Published public private(set) var state: State
    public let current: Version?
    private let app: URL
    private var checks: Task<Void, Never>?

    public init(app: URL = Bundle.main.bundleURL, state: State = .idle) {
        self.app = app
        self.state = state
        let info = Bundle(url: app)?.infoDictionary
        current = (info?["CFBundleShortVersionString"] as? String).flatMap(Version.init)
    }

    /// Checks now and every six hours. Only a released Indigo does: a build from source isn't replaced.
    public func start() {
        guard checks == nil, current != nil else { return }
        checks = Task { [weak self, app] in
            guard await Task.detached(operation: { (try? Installer.verify(app)) != nil }).value else { return }
            while !Task.isCancelled {
                await self?.check(quietly: true)
                try? await Task.sleep(for: Updater.checkEvery)
            }
        }
    }

    /// A quiet check only shows a new version. One you ask for also says when there is none, or why it failed.
    public func check(quietly: Bool = false) async {
        switch state {
        case .checking, .installing: return
        case .available where quietly: break
        default: if !quietly { state = .checking }
        }
        do {
            var request = URLRequest(url: Updater.releases, cachePolicy: .reloadIgnoringLocalCacheData, timeoutInterval: 20)
            request.setValue("application/vnd.github+json", forHTTPHeaderField: "Accept")
            let (json, response) = try await URLSession.shared.data(for: request)
            guard (response as? HTTPURLResponse)?.statusCode == 200 else { throw UpdateError("GitHub didn't answer. Try again later.") }
            let newest = try Release.newest(in: json)
            // An install can start while a quiet check waits for GitHub.
            if case .installing = state { return }
            if let newest, let current, newest.version > current { state = .available(newest) } else if !quietly { state = .upToDate }
        } catch {
            if !quietly { state = .failed(error.localizedDescription, nil) }
        }
    }

    public func install(_ release: Release) async {
        if case .installing = state { return }
        state = .installing(release)
        do {
            // macOS runs a downloaded app from a hidden, read-only place until it is moved.
            guard !app.path.contains("/AppTranslocation/"), !app.path.hasPrefix("/Volumes/") else {
                throw UpdateError("Move Indigo to your Applications folder first, then open it from there.")
            }
            let (file, response) = try await URLSession.shared.download(from: release.download)
            defer { try? FileManager.default.removeItem(at: file) }
            guard (response as? HTTPURLResponse)?.statusCode == 200 else { throw UpdateError("The download failed. Try again later.") }
            // hdiutil goes by the name's extension.
            let dmg = file.deletingPathExtension().appendingPathExtension("dmg")
            try FileManager.default.moveItem(at: file, to: dmg)
            defer { try? FileManager.default.removeItem(at: dmg) }
            try await Task.detached { [app] in
                try Installer.install(dmg, version: release.version, over: app)
                do { try Installer.reopen(app) } catch {
                    // The new version is in place, so this isn't a failed update.
                    throw UpdateError("Indigo \(release.version) is installed. Quit Indigo and open it again to use it.")
                }
            }.value
            NSApp.terminate(nil)
        } catch {
            state = .failed(error.localizedDescription, release)
        }
    }

    public func dismiss() {
        if case .installing = state { return }
        state = .idle
    }
}
