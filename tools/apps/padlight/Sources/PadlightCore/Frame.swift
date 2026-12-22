/// What two Padlights send each other: three bytes each, one after another.
public enum Frame: Equatable, Sendable {
    public static let size = 3

    /// From the Mac with Move: a note, pressure, or the sustain pedal.
    case play(Message)
    /// From the Mac with Live.
    case key(LiveKey)
    /// Sent every second by both, so each notices when the other is gone.
    case alive

    public var bytes: [UInt8] {
        switch self {
        case .play(let message): return [message.status, message.data1, message.data2]
        case .key(let key):
            let value = key.root << 12 | key.mask
            return [0xF1, UInt8(value >> 8), UInt8(value & 0xFF)]
        case .alive: return [0xFE, 0, 0]
        }
    }

    /// Nil for anything Padlight doesn't send, because the bytes come from the network.
    public init?(bytes: [UInt8]) {
        guard bytes.count == Frame.size else { return nil }
        switch bytes[0] {
        case 0xF1:
            let value = Int(bytes[1]) << 8 | Int(bytes[2])
            guard let key = LiveKey(root: value >> 12, mask: value & 0xFFF) else { return nil }
            self = .key(key)
        case 0xFE:
            self = .alive
        case 0x80, 0x90, 0xA0, 0xB0:
            guard bytes[1] < 128, bytes[2] < 128, bytes[0] != 0xB0 || bytes[1] == Message.sustainController else { return nil }
            self = .play(Message(bytes[0], bytes[1], bytes[2]))
        default:
            return nil
        }
    }
}
