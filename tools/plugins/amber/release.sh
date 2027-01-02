#!/usr/bin/env bash
# Builds the file for an Amber release into release/:
#   Amber-<version>.dmg  the app, VST3 and AU for Apple silicon and Intel, signed and notarized
# With release/tag and release/notes.md beside them, for the GitHub release. It does not publish:
# release-amber.yml does, from n1's build.
#
# On n1, neon-sign signs and notarizes, so the job never sees the certificate or the App Store Connect key.
# On your Mac, without neon-sign, it needs a "Developer ID Application" certificate in the keychain, and
# notarization credentials, stored once with:
#   xcrun notarytool store-credentials notary --apple-id <Apple ID> --team-id <team ID>
# NOTARIZE=0 skips notarization, for a test. The .dmg then opens only on the Mac that signed it.
set -euo pipefail
cd "$(dirname "$0")"

version=$(sed -n 's/^project(AMBER VERSION \(.*\))$/\1/p' CMakeLists.txt)
build=build-release
artefacts="$build/Amber_artefacts/Release"
out=release
stage="$out/Amber $version"
dmg="$out/Amber-$version.dmg"

if command -v neon-sign >/dev/null; then
  sign() { neon-sign sign "$1"; }
  submit() { neon-sign notarize "$1"; }
else
  identity="${CODESIGN_IDENTITY:-Developer ID Application}"
  sign() {
    case "$1" in
      *.dmg) codesign --force --timestamp --identifier com.superhighfives.Amber.dmg --sign "$identity" "$1" ;;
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

echo "== Amber $version"
pnpm install --frozen-lockfile
pnpm build:ui
cmake -S . -B "$build" -DCMAKE_BUILD_TYPE=Release -DCMAKE_OSX_ARCHITECTURES="arm64;x86_64" -DAMBER_INSTALL=OFF
cmake --build "$build" --config Release -j "$(sysctl -n hw.ncpu)"
# The render test checks levels and limits on this build before it is signed.
"$build/AmberRender_artefacts/Release/AmberRender"

rm -rf "$out"
mkdir -p "$stage"
for bundle in "$artefacts/Standalone/Amber.app" "$artefacts/VST3/Amber.vst3" "$artefacts/AU/Amber.component"; do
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
Amber $version

An ambient noise maker: tuned drones, colored noise, tape hiss, crackle and found
sounds, through tape wow, an echo and a reverb. It is silent until you play: play a
chord and the drones swell up on it. It needs macOS 12 or later, on Apple silicon or Intel.

Install
- The app: drag Amber.app to Applications.
- VST3: drag Amber.vst3 to VST3 Plug-Ins.
- AU: drag Amber.component to AU Plug-Ins.
Then restart your host, or rescan its plug-ins.

Amber is an instrument. In Live, put it on a MIDI track. More:
https://github.com/superhighfives/music/tree/main/tools/plugins/amber

Amber is free software under the GNU AGPLv3 (LICENSE.txt). Its source is at
https://github.com/superhighfives/music
TEXT

diskutil image create from --format UDZO --volumeName "Amber $version" "$stage" "$dmg"
sign "$dmg"
if notarize "$dmg"; then
  xcrun stapler staple "$dmg"
  spctl --assess --type open --context context:primary-signature --verbose=2 "$dmg"
fi
rm -rf "$stage"

# For the GitHub release.
printf 'amber-%s' "$version" > "$out/tag"
cp notes.md "$out/notes.md"

echo "== Done"
ls -l "$out"
