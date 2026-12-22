import Foundation

/// The key set in Live, from the Padlight device (tools/max/padlight/padlight.js).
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

    /// Reads the device's OSC message: "/padlight/key", the type tags ",ii", then two big-endian numbers.
    public init?(osc data: Data) {
        // Each text ends in a zero and fills up to a multiple of four bytes.
        let start = Array("/padlight/key\0\0\0,ii\0".utf8)
        let bytes = Array(data)
        guard bytes.count == start.count + 8, bytes.starts(with: start) else { return nil }
        func number(at i: Int) -> Int { Int(Int32(bitPattern: bytes[i..<i + 4].reduce(0) { $0 << 8 | UInt32($1) })) }
        self.init(root: number(at: start.count), mask: number(at: start.count + 4))
    }
}
