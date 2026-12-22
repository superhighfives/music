public let noteNames = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"]

func mod(_ n: Int, _ m: Int) -> Int { ((n % m) + m) % m }

public struct Scale: Identifiable, Hashable, Sendable {
    public let id: String
    public let name: String
    public let intervals: [Int]

    public static func byID(_ id: String) -> Scale { all.first { $0.id == id } ?? all[0] }

    /// The scale with these intervals. When there is none, the one with the fewest notes different, and `exact` is false.
    public static func closest(to intervals: [Int]) -> (scale: Scale, exact: Bool) {
        func difference(_ scale: Scale) -> Int { Set(scale.intervals).symmetricDifference(intervals).count }
        var best = all[0]
        for scale in all where difference(scale) < difference(best) { best = scale }
        return (best, difference(best) == 0)
    }
}

/// Move's pad layouts, the same as on the Chords page.
public enum Layout: String, CaseIterable, Codable, Identifiable, Sendable {
    case chromatic
    case inKey4ths = "in-key-4ths"
    case inKeyOctaves = "in-key-octaves"

    public var id: String { rawValue }
    public var name: String {
        switch self {
        case .chromatic: return "Chromatic"
        case .inKey4ths: return "In-Key 4ths"
        case .inKeyOctaves: return "In-Key Octaves"
        }
    }
}

/// One of Move's 32 pads. Row 0 is at the bottom.
public struct Pad: Hashable, Sendable {
    public static let columns = 8
    public static let rows = 4
    public static let all = (0..<rows).flatMap { row in (0..<columns).map { Pad(column: $0, row: row) } }

    public let column: Int
    public let row: Int

    public init(column: Int, row: Int) {
        self.column = column
        self.row = row
    }

    /// The pad's number in Move's messages: 68 at the bottom left to 99 at the top right.
    public var number: UInt8 { UInt8(68 + row * Pad.columns + column) }

    public init?(number: UInt8) {
        guard (68...99).contains(number) else { return nil }
        self.init(column: (Int(number) - 68) % Pad.columns, row: (Int(number) - 68) / Pad.columns)
    }
}

/// How the pads are laid out.
public struct Tuning: Codable, Equatable, Sendable {
    public var layout: Layout
    /// Pitch class of the key, 0 (C) to 11 (B).
    public var key: Int
    public var scaleID: String
    /// Pitch class of the bottom-left pad in Chromatic. The in-key layouts start on the key.
    public var base: Int

    public init(layout: Layout = .chromatic, key: Int = 0, scaleID: String = "major", base: Int = 9) {
        self.layout = layout
        self.key = key
        self.scaleID = scaleID
        self.base = base
    }

    public var scale: Scale { Scale.byID(scaleID) }

    public func contains(note: Int) -> Bool { scale.intervals.contains(mod(note - key, 12)) }

    /// The pad's MIDI note, the same as padGrid in tools/music/music.ts, moved by octaves. Nil outside MIDI's range.
    public func note(for pad: Pad, octave: Int = 0) -> Int? {
        let low = 48 + 12 * octave
        let note: Int
        if layout == .chromatic {
            note = low + base + pad.column + 5 * pad.row
        } else {
            let intervals = scale.intervals
            let fourth = intervals.count == 7 ? 3 : intervals.firstIndex { $0 >= 5 } ?? intervals.count
            let degree = pad.column + (layout == .inKeyOctaves ? intervals.count : fourth) * pad.row
            note = low + key + 12 * (degree / intervals.count) + intervals[degree % intervals.count]
        }
        return (0...127).contains(note) ? note : nil
    }
}
