#!/usr/bin/env bash
# Builds release/Padlight-<version>.dmg for Apple silicon and Intel, signed and notarized. It does not tag or publish.
# It needs the same certificate and stored credentials as tools/plugins/chord-name/release.sh.
# NOTARIZE=0 skips notarization, for a local test.
set -euo pipefail
cd "$(dirname "$0")"

export CODESIGN_IDENTITY="${CODESIGN_IDENTITY:-Developer ID Application}"
profile="${NOTARY_PROFILE:-notary}"
ARCHS="arm64 x86_64" ./build.sh
version=$(plutil -extract CFBundleShortVersionString raw build/Padlight.app/Contents/Info.plist)
stage="release/Padlight $version"
dmg="release/Padlight-$version.dmg"

rm -rf release
mkdir -p "$stage"
if [ "${NOTARIZE:-1}" != 0 ]; then
  ditto -c -k --keepParent build/Padlight.app release/app.zip
  xcrun notarytool submit release/app.zip --keychain-profile "$profile" --wait
  xcrun stapler staple build/Padlight.app
  rm release/app.zip
fi
ditto build/Padlight.app "$stage/Padlight.app"
ln -s /Applications "$stage/Applications"
diskutil image create from --format UDZO --volumeName "Padlight $version" "$stage" "$dmg"
codesign --force --timestamp --sign "$CODESIGN_IDENTITY" "$dmg"
if [ "${NOTARIZE:-1}" != 0 ]; then
  xcrun notarytool submit "$dmg" --keychain-profile "$profile" --wait
  xcrun stapler staple "$dmg"
fi
rm -rf "$stage"
ls -l release
