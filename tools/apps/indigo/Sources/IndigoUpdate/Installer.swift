import Foundation
import Security

/// Why an update didn't install, in words for the panel.
struct UpdateError: LocalizedError, Equatable {
    let errorDescription: String?
    init(_ text: String) { errorDescription = text }
}

/// Puts the app from a release's .dmg in place of this one.
enum Installer {
    /// Signed by this developer, as Indigo, for use outside the App Store, and checked by Apple. This is what makes
    /// an update safe to install, wherever it came from.
    private static let requirement = """
        anchor apple generic and identifier "com.superhighfives.Indigo" \
        and certificate 1[field.1.2.840.113635.100.6.2.6] and certificate leaf[field.1.2.840.113635.100.6.1.13] \
        and certificate leaf[subject.OU] = "TGHU37N6EX" and notarized
        """

    static func verify(_ app: URL) throws {
        var code: SecStaticCode?
        var rule: SecRequirement?
        let flags = SecCSFlags(rawValue: kSecCSCheckAllArchitectures | kSecCSCheckNestedCode | kSecCSStrictValidate)
        guard SecStaticCodeCreateWithPath(app as CFURL, [], &code) == errSecSuccess, let code,
              SecRequirementCreateWithString(requirement as CFString, [], &rule) == errSecSuccess, let rule,
              SecStaticCodeCheckValidity(code, flags, rule) == errSecSuccess
        else { throw UpdateError("The download isn't a signed copy of Indigo, so it wasn't installed.") }
    }

    /// Checks a copy, not the disk image, so what is checked is what gets installed. The old app stays until the end.
    static func install(_ dmg: URL, version: Version, over app: URL) throws {
        let files = FileManager.default
        let mount = files.temporaryDirectory.appendingPathComponent("Indigo-\(UUID().uuidString)")
        try files.createDirectory(at: mount, withIntermediateDirectories: true)
        defer { try? files.removeItem(at: mount) }
        try run("/usr/bin/hdiutil", "attach", dmg.path, "-nobrowse", "-readonly", "-noautoopen", "-mountpoint", mount.path)
        defer { try? run("/usr/bin/hdiutil", "detach", mount.path, "-force") }

        // On the app's own disk, so it can be swapped in at once.
        let folder = try files.url(for: .itemReplacementDirectory, in: .userDomainMask, appropriateFor: app, create: true)
        defer { try? files.removeItem(at: folder) }
        let copy = folder.appendingPathComponent("Indigo.app")
        try run("/usr/bin/ditto", mount.appendingPathComponent("Indigo.app").path, copy.path)
        try verify(copy)
        let info = NSDictionary(contentsOf: copy.appendingPathComponent("Contents/Info.plist"))
        guard info?["CFBundleShortVersionString"] as? String == version.description else {
            throw UpdateError("The download isn't Indigo \(version), so it wasn't installed.")
        }
        _ = try files.replaceItemAt(app, withItemAt: copy, options: .usingNewMetadataOnly)
    }

    /// Opens the app again once this process has ended.
    static func reopen(_ app: URL) throws {
        let process = Process()
        process.executableURL = URL(fileURLWithPath: "/bin/sh")
        let script = #"while /bin/kill -0 "$1" 2>/dev/null; do /bin/sleep 0.2; done; exec /usr/bin/open "$2""#
        process.arguments = ["-c", script, "sh", String(ProcessInfo.processInfo.processIdentifier), app.path]
        try process.run()
    }

    private static func run(_ tool: String, _ arguments: String...) throws {
        let process = Process()
        process.executableURL = URL(fileURLWithPath: tool)
        process.arguments = arguments
        process.standardOutput = FileHandle.nullDevice
        process.standardError = FileHandle.nullDevice
        try process.run()
        process.waitUntilExit()
        guard process.terminationStatus == 0 else { throw UpdateError("The download couldn't be opened.") }
    }
}
