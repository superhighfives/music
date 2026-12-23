import Foundation
import XCTest
@testable import IndigoCore

final class CoreTests: XCTestCase {
    private func pad(_ column: Int, _ row: Int) -> Pad { Pad(column: column, row: row) }
    private func down(_ pad: Pad, _ velocity: UInt8 = 100) -> Message { Message(0x90, pad.number, velocity) }
    private func up(_ pad: Pad) -> Message { Message(0x80, pad.number, 0) }

    // The notes padGrid in tools/music/music.ts gives.
    func testLayouts() {
        XCTAssertEqual(Tuning().note(for: pad(0, 0)), 57)
        XCTAssertEqual(Tuning().note(for: pad(7, 3)), 79)
        let fourths = Tuning(layout: .inKey4ths, key: 2, scaleID: "minor")
        XCTAssertEqual((0..<8).map { fourths.note(for: pad($0, 0)) }, [50, 52, 53, 55, 57, 58, 60, 62])
        XCTAssertEqual(fourths.note(for: pad(0, 1)), 55)
        XCTAssertEqual(Tuning(layout: .inKeyOctaves, key: 2, scaleID: "minor").note(for: pad(0, 1)), 62)
        // A pentatonic scale's fourth is its third degree.
        XCTAssertEqual(Tuning(layout: .inKey4ths, scaleID: "minor-pentatonic").note(for: pad(0, 1)), 53)
    }

    func testPadNumbers() {
        XCTAssertEqual(Pad.all.map(\.number), Array(68...99))
        for pad in Pad.all { XCTAssertEqual(Pad(number: pad.number), pad) }
        XCTAssertNil(Pad(number: 67))
        XCTAssertNil(Pad(number: 100))
    }

    func testPlaysAndLetsGo() {
        var engine = Engine()
        XCTAssertEqual(engine.receive(down(pad(0, 0), 90)), [Message(0x90, 57, 90)])
        XCTAssertEqual(engine.receive(Message(0xA0, pad(0, 0).number, 40)), [Message(0xA0, 57, 40)])
        // A note-on with velocity 0 is a note-off.
        XCTAssertEqual(engine.receive(down(pad(0, 0), 0)), [Message(0x80, 57, 0)])
        XCTAssertEqual(engine.receive(up(pad(0, 0))), [])
        // A pad fade on channel 6, as Indigo sends it to Move, doesn't play.
        XCTAssertEqual(engine.receive(Message(0x95, pad(0, 0).number, 124)), [])
    }

    func testTwoPadsWithTheSameNote() {
        var engine = Engine()
        // In Chromatic, five columns right is one row up.
        _ = engine.receive(down(pad(5, 0)))
        XCTAssertEqual(engine.receive(down(pad(0, 1))), [Message(0x80, 62, 0), Message(0x90, 62, 100)])
        XCTAssertEqual(engine.receive(up(pad(5, 0))), [])
        XCTAssertEqual(engine.receive(up(pad(0, 1))), [Message(0x80, 62, 0)])
    }

    func testANoteEndsAsItStartedWhenTheKeyOrOctaveChanges() {
        var engine = Engine(tuning: Tuning(layout: .inKey4ths))
        _ = engine.receive(down(pad(0, 0)))
        engine.tuning.key = 5
        XCTAssertEqual(engine.receive(Message(0xB0, Engine.Button.right, 127)), [])
        XCTAssertEqual(engine.octave, 1)
        XCTAssertEqual(engine.receive(up(pad(0, 0))), [Message(0x80, 48, 0)])
        XCTAssertEqual(engine.receive(down(pad(0, 0))), [Message(0x90, 65, 100)])
    }

    func testOctavesStopAtTheEndsAndSkipNotesOutsideMIDI() {
        var engine = Engine(tuning: Tuning(layout: .inKeyOctaves, key: 11))
        for _ in 0..<9 { _ = engine.receive(Message(0xB0, Engine.Button.right, 127)) }
        XCTAssertEqual(engine.octave, 3)
        XCTAssertNil(engine.tuning.note(for: pad(7, 3), octave: 3))
        XCTAssertEqual(engine.receive(down(pad(7, 3))), [])
        XCTAssertEqual(engine.receive(up(pad(7, 3))), [])
        XCTAssertEqual(engine.color(of: pad(7, 3)), .off)
    }

    func testReleaseAll() {
        var engine = Engine()
        _ = engine.receive(down(pad(1, 0)))
        _ = engine.receive(down(pad(0, 0)))
        XCTAssertEqual(engine.receive(Message(0xB0, Engine.Button.shift, 127)), [Message(0xB0, 64, 127)])
        XCTAssertEqual(engine.releaseAll(), [Message(0x80, 57, 0), Message(0x80, 58, 0), Message(0xB0, 64, 0)])
        XCTAssertEqual(engine.releaseAll(), [])
    }

    func testLights() {
        // C major from A: A is in the scale, A♯ isn't, and C is the root.
        var engine = Engine()
        XCTAssertEqual([0, 1, 3].map { engine.color(of: pad($0, 0)) }, [.dim, .off, .indigo])
        _ = engine.receive(down(pad(5, 0)))
        _ = engine.receive(down(pad(1, 0)))
        XCTAssertEqual(engine.color(of: pad(5, 0)), .green)
        XCTAssertEqual(engine.color(of: pad(0, 1)), .greenDim)
        XCTAssertEqual(engine.color(of: pad(1, 0)), .red)
        XCTAssertEqual(engine.lights.count, Engine.lightsOff.count)
    }

    private func osc(_ root: Int32, _ mask: Int32) -> Data {
        var data = Data("/indigo/key\0,ii\0".utf8)
        for number in [root, mask] { withUnsafeBytes(of: number.bigEndian) { data.append(contentsOf: $0) } }
        return data
    }

    func testReadsTheDevicesKey() throws {
        // D minor, the same as in tools/max/indigo/test.mjs.
        let key = try XCTUnwrap(LiveKey(osc: osc(2, 0b0101_1010_1101)))
        XCTAssertEqual(key.root, 2)
        XCTAssertEqual(key.intervals, [0, 2, 3, 5, 7, 8, 10])
        // A root and scales that no key has, a cut-off message, and something else.
        for bad in [osc(12, 1), osc(-1, 1), osc(0, 2), osc(0, 4097), osc(2, 1).dropLast(), Data("/other".utf8), Data()] { XCTAssertNil(LiveKey(osc: bad)) }
    }

    func testFrames() throws {
        let key = try XCTUnwrap(LiveKey(root: 11, mask: 0xFFF))
        for frame in [Frame.play(Message(0x90, 60, 100)), .play(Message(0xB0, 64, 127)), .key(key), .alive] {
            XCTAssertEqual(frame.bytes.count, Frame.size)
            XCTAssertEqual(Frame(bytes: frame.bytes), frame)
        }
        // Another control change, a data byte over 127, a key with no root, plain text, and a short frame.
        for bad: [UInt8] in [[0xB0, 7, 1], [0x90, 200, 1], [0xF1, 0, 2], Array("GET".utf8), [0xFE]] { XCTAssertNil(Frame(bytes: bad)) }
    }

    func testEndsWhatTheOtherMacLeft() {
        var sounding = Sounding()
        for message in [Message(0x90, 60, 100), Message(0x90, 64, 100), Message(0x80, 60, 0), Message(0xB0, 64, 127)] { sounding.follow(message) }
        XCTAssertEqual(sounding.releaseAll(), [Message(0x80, 64, 0), Message(0xB0, 64, 0)])
        XCTAssertEqual(sounding.releaseAll(), [])
    }

    func testClosestScale() {
        for scale in Scale.all {
            let match = Scale.closest(to: scale.intervals)
            XCTAssertEqual(match.scale, scale)
            XCTAssertTrue(match.exact)
        }
        let match = Scale.closest(to: [0, 2, 4, 5, 7, 9, 10, 11])
        XCTAssertEqual(match.scale.id, "major")
        XCTAssertFalse(match.exact)
    }

    func testMessageWords() {
        let message = Message(0x91, 60, 127)
        XCTAssertEqual(message.word, 0x2091_3C7F)
        XCTAssertEqual(Message(word: message.word), message)
        XCTAssertNil(Message(word: 0x1000_0000))
    }
}
