#!/usr/bin/env bash
# Builds the files for a Chord Name release into release/:
#   Chord-Name-<version>.dmg  the app, VST3, AU and AU MIDI FX for Apple silicon and Intel, signed and notarized
#   chord-name.amxd           the Max for Live device
# With release/tag and release/notes.md beside them, for the GitHub release. It does not publish:
# release-chord-name.yml does, from n1's build.
#
# On n1, neon-sign signs and notarizes, so the job never sees the certificate or the App Store Connect key.
# On your Mac, without neon-sign, it needs a "Developer ID Application" certificate in the keychain, and
# notarization credentials, stored once with:
#   xcrun notarytool store-credentials notary --apple-id <Apple ID> --team-id <team ID>
# NOTARIZE=0 skips notarization, for a test. The .dmg then opens only on the Mac that signed it.
set -euo pipefail
cd "$(dirname "$0")"

version=$(sed -n 's/^project(CHORD_NAME VERSION \(.*\))$/\1/p' CMakeLists.txt)
build=build-release
artefacts="$build/ChordName_artefacts/Release"
midifx="$build/ChordNameMIDIFX_artefacts/Release"
out=release
stage="$out/Chord Name $version"
dmg="$out/Chord-Name-$version.dmg"

if command -v neon-sign >/dev/null; then
  sign() { neon-sign sign "$1"; }
  submit() { neon-sign notarize "$1"; }
else
  identity="${CODESIGN_IDENTITY:-Developer ID Application}"
  sign() {
    case "$1" in
      *.dmg) codesign --force --timestamp --identifier com.superhighfives.ChordName.dmg --sign "$identity" "$1" ;;
      # The hardened runtime is required for notarization.
      *) codesign --force --timestamp --options runtime --sign "$identity" "$1" ;;
    esac
  }
  submit() { xcrun notarytool submit "$1" --keychain-profile "${NOTARY_PROFILE:-notary}" --wait; }
fi

notarize() {
  if [ "${NOTARIZE:-1}" = 0 ]; then
    echo "Skipping notarization of $1"
    return 1
  fi
  submit "$1"
}

echo "== Chord Name $version"
pnpm install --frozen-lockfile
pnpm build:ui
cmake -S . -B "$build" -DCMAKE_BUILD_TYPE=Release -DCMAKE_OSX_ARCHITECTURES="arm64;x86_64" -DCHORD_NAME_INSTALL=OFF
cmake --build "$build" --config Release -j "$(sysctl -n hw.ncpu)"

# The Max device is built from the same chord list, so check that the two still agree.
(cd ../../max/chord-name && node build.mjs && node test.mjs)

rm -rf "$out"
mkdir -p "$stage"
for bundle in "$artefacts/Standalone/Chord Name.app" "$artefacts/VST3/Chord Name.vst3" \
  "$artefacts/AU/Chord Name.component" "$midifx/AU/Chord Name MIDI FX.component"; do
  ditto "$bundle" "$stage/$(basename "$bundle")"
  sign "$stage/$(basename "$bundle")"
  codesign --verify --strict --verbose=1 "$stage/$(basename "$bundle")"
done

# Notarize the bundles, then staple each ticket, so a copy taken out of the .dmg still opens offline.
ditto -c -k --keepParent "$stage" "$out/bundles.zip"
if notarize "$out/bundles.zip"; then
  for bundle in "$stage"/*.app "$stage"/*.vst3 "$stage"/*.component; do xcrun stapler staple "$bundle"; done
fi
rm "$out/bundles.zip"

# Drop targets for each bundle. Plug-ins go in /Library, the one folder every user shares;
# Finder asks for an administrator password when you drag into it.
ln -s /Applications "$stage/Applications"
ln -s /Library/Audio/Plug-Ins/VST3 "$stage/VST3 Plug-Ins"
ln -s /Library/Audio/Plug-Ins/Components "$stage/AU Plug-Ins"
cp LICENSE "$stage/LICENSE.txt"
cat > "$stage/Read me.txt" <<TEXT
Chord Name $version

Shows the notes you hold and their chord name, such as Am7/E, from any MIDI device.
It needs macOS 12 or later, on Apple silicon or Intel.

Install
- The app: drag Chord Name.app to Applications.
- VST3: drag Chord Name.vst3 to VST3 Plug-Ins.
- AU: drag Chord Name.component to AU Plug-Ins.
- Logic MIDI FX (experimental): drag Chord Name MIDI FX.component to AU Plug-Ins.
Then restart your host, or rescan its plug-ins.

Chord Name sends on the MIDI it gets. In Logic, put Chord Name MIDI FX in a
track's MIDI FX slot, in front of the instrument. It is experimental and has not
been tested in Logic yet. In Live, Chord Name is an
instrument, so put it on its own MIDI track. The Max for Live device can sit in
front of another instrument instead. More:
https://github.com/superhighfives/music/tree/main/tools/plugins/chord-name

Chord Name is free software under the GNU AGPLv3 (LICENSE.txt). Its source is at
https://github.com/superhighfives/music
TEXT

diskutil image create from --format UDZO --volumeName "Chord Name $version" "$stage" "$dmg"
sign "$dmg"
if notarize "$dmg"; then
  xcrun stapler staple "$dmg"
  spctl --assess --type open --context context:primary-signature --verbose=2 "$dmg"
fi
rm -rf "$stage"

cp ../../max/chord-name/chord-name.amxd "$out/"
# For the GitHub release.
printf 'chord-name-%s' "$version" > "$out/tag"
cp notes.md "$out/notes.md"

echo "== Done"
ls -l "$out"
