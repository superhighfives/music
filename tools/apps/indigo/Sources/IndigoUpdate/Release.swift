import Foundation

/// A version such as 0.1.4, compared number by number.
public struct Version: Comparable, CustomStringConvertible, Sendable {
    let numbers: [Int]

    public init?(_ text: String) {
        let parts = text.split(separator: ".", omittingEmptySubsequences: false).map { Int($0) }
        guard parts.count == 3, !parts.contains(where: { $0 == nil || $0! < 0 }) else { return nil }
        numbers = parts.compactMap { $0 }
    }

    public var description: String { numbers.map(String.init).joined(separator: ".") }
    public static func < (a: Version, b: Version) -> Bool { a.numbers.lexicographicallyPrecedes(b.numbers) }
}

/// An Indigo release on GitHub.
public struct Release: Equatable, Sendable {
    public let version: Version
    let download: URL
    /// The release's page, with its notes.
    public let page: URL

    public init(version: Version, download: URL, page: URL) {
        self.version = version
        self.download = download
        self.page = page
    }

    private struct Item: Decodable {
        struct Asset: Decodable {
            let name: String
            let browser_download_url: URL
        }
        let tag_name: String
        let draft: Bool
        let prerelease: Bool
        let html_url: URL
        let assets: [Asset]
    }

    /// The newest published Indigo in GitHub's list, which also has the repo's other releases.
    static func newest(in json: Data) throws -> Release? {
        try JSONDecoder().decode([Item].self, from: json).compactMap { item -> Release? in
            guard !item.draft, !item.prerelease, item.tag_name.hasPrefix("indigo-"),
                  let version = Version(String(item.tag_name.dropFirst("indigo-".count))),
                  let asset = item.assets.first(where: { $0.name.hasSuffix(".dmg") })
            else { return nil }
            return Release(version: version, download: asset.browser_download_url, page: item.html_url)
        }.max { $0.version < $1.version }
    }
}
