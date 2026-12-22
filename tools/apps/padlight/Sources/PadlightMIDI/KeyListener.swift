import Foundation
import PadlightCore

/// Hears the Padlight device in Live, on this Mac only.
final class KeyListener {
    /// tools/max/padlight/padlight.maxpat sends here.
    static let port: UInt16 = 17432

    private let source: DispatchSourceRead

    init(port: UInt16 = KeyListener.port, queue: DispatchQueue, onKey: @escaping @Sendable (LiveKey) -> Void) throws {
        let socket = Darwin.socket(AF_INET, SOCK_DGRAM, 0)
        guard socket >= 0 else { throw POSIXError(POSIXErrorCode(rawValue: errno) ?? .EIO) }
        var address = sockaddr_in()
        address.sin_len = UInt8(MemoryLayout<sockaddr_in>.size)
        address.sin_family = sa_family_t(AF_INET)
        address.sin_port = port.bigEndian
        // Loopback, so nothing on the network can reach it.
        address.sin_addr.s_addr = INADDR_LOOPBACK.bigEndian
        let bound = withUnsafePointer(to: &address) {
            $0.withMemoryRebound(to: sockaddr.self, capacity: 1) { bind(socket, $0, socklen_t(MemoryLayout<sockaddr_in>.size)) }
        }
        guard bound == 0 else {
            let code = errno
            close(socket)
            throw POSIXError(POSIXErrorCode(rawValue: code) ?? .EIO)
        }
        source = DispatchSource.makeReadSource(fileDescriptor: socket, queue: queue)
        source.setEventHandler {
            var buffer = [UInt8](repeating: 0, count: 256)
            let count = recv(socket, &buffer, buffer.count, MSG_DONTWAIT)
            if count > 0, let key = LiveKey(osc: Data(buffer[..<count])) { onKey(key) }
        }
        source.setCancelHandler { close(socket) }
        source.resume()
    }

    deinit { source.cancel() }
}
