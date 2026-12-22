/// Follows messages from another Mac, to end what is still sounding when the connection goes.
public struct Sounding: Sendable {
    private var notes: Set<UInt8> = []
    private var sustain = false

    public init() {}

    public mutating func follow(_ message: Message) {
        switch message.kind {
        case 0x90 where message.data2 > 0: notes.insert(message.data1)
        case 0x80, 0x90: notes.remove(message.data1)
        case 0xB0 where message.data1 == Message.sustainController: sustain = message.data2 >= 64
        default: break
        }
    }

    public mutating func releaseAll() -> [Message] {
        defer { self = Sounding() }
        return notes.sorted().map { .noteOff(Int($0)) } + (sustain ? [.sustain(false)] : [])
    }
}
