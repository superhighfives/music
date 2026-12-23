import Foundation

/// The key set in Live, from the Indigo device (tools/max/indigo/indigo.js).
public struct LiveKey: Equatable, Sendable {
    /// Pitch class of the root, 0 (C) to 11 (B).
    public let root: Int
    /// Bit n is set when interval n is in the scale.
    let mask: Int

    public init?(root: Int, mask: Int) {
        // Every scale has its root, so bit 0 is always set.
        guard (0..<12).contains(root), (1..<4096).contains(mask), mask & 1 == 1 else { return nil }
        self.root = root
        self.mask = mask
    }

    public var intervals: [Int] { (0..<12).filter { mask & (1 << $0) != 0 } }

    /// Reads the device's OSC message: "/indigo/key", the type tags ",ii", then two big-endian numbers.
    public init?(osc data: Data) {
        // Each text ends in a zero and fills up to a multiple of four bytes, so the zeros depend on its length.
        func text(_ string: String) -> [UInt8] {
            let bytes = Array(string.utf8) + [0]
            return bytes + Array(repeating: 0, count: (4 - bytes.count % 4) % 4)
        }
        let start = text("/indigo/key") + text(",ii")
        let bytes = Array(data)
        guard bytes.count == start.count + 8, bytes.starts(with: start) else { return nil }
        func number(at i: Int) -> Int { Int(Int32(bitPattern: bytes[i..<i + 4].reduce(0) { $0 << 8 | UInt32($1) })) }
        self.init(root: number(at: start.count), mask: number(at: start.count + 4))
    }
}
