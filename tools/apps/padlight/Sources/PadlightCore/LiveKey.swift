/// The key set in Live, from the Live Key device.
public struct LiveKey: Equatable, Sendable {
    public let key: Int
    public let intervals: [Int]

    public init(key: Int, intervals: [Int]) {
        self.key = key
        self.intervals = intervals
    }
}

/// Reads the messages that the Live Key device sends, which tools/max/live-key/live-key.js describes. Use
/// one per input, so two inputs can't mix. The channel is ignored, because Live's MIDI To setting picks it.
public struct LiveKeyReader: Sendable {
    private var root: Int?
    private var low: Int?

    public init() {}

    /// Gives the key when a whole one has arrived.
    public mutating func read(_ message: Message) -> LiveKey? {
        guard message.kind == 0xB0 else { return nil }
        let value = Int(message.data2)
        switch message.data1 {
        case 20:
            root = value < 12 ? value : nil
            low = nil
        case 21:
            // Every scale has its root, so bit 0 is always set.
            low = root != nil && value < 64 && value & 1 == 1 ? value : nil
        case 22:
            defer { root = nil; low = nil }
            guard let root, let low, value < 64 else { return nil }
            let mask = low | value << 6
            return LiveKey(key: root, intervals: (0..<12).filter { mask & (1 << $0) != 0 })
        default:
            break
        }
        return nil
    }
}
