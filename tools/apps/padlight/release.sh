#!/usr/bin/env bash
# Builds release/Padlight-<version>.dmg for Apple silicon and Intel, signed and notarized. It does not tag or publish.
# On your Mac, it needs the same certificate and stored credentials as tools/plugins/chord-name/release.sh.
# In CI, ASC_KEY_PATH, ASC_KEY_ID and ASC_ISSUER_ID are an App Store Connect API key, used in place of the credentials.
# NOTARIZE=0 skips notarization, for a local test.
set -euo pipefail
cd "$(dirname "$0")"

export CODESIGN_IDENTITY="${CODESIGN_IDENTITY:-Developer ID Application}"
if [ -n "${ASC_KEY_PATH:-}" ]; then
  credentials=(--key "$ASC_KEY_PATH" --key-id "$ASC_KEY_ID" --issuer "$ASC_ISSUER_ID")
else
  credentials=(--keychain-profile "${NOTARY_PROFILE:-notary}")
fi

# notarytool can end with success when Apple says no, so this reads the answer, and prints Apple's reasons.
notarize() {
  local result id
  result=$(xcrun notarytool submit "$1" "${credentials[@]}" --wait --output-format json)
  echo "$result"
  id=$(plutil -extract id raw -o - - <<< "$result")
  [ "$(plutil -extract status raw -o - - <<< "$result")" = Accepted ] || {
    xcrun notarytool log "$id" "${credentials[@]}"
    return 1
  }
}

ARCHS="arm64 x86_64" ./build.sh
version=$(plutil -extract CFBundleShortVersionString raw build/Padlight.app/Contents/Info.plist)
stage="release/Padlight $version"
dmg="release/Padlight-$version.dmg"

rm -rf release
mkdir -p "$stage"
if [ "${NOTARIZE:-1}" != 0 ]; then
  ditto -c -k --keepParent build/Padlight.app release/app.zip
  notarize release/app.zip
  xcrun stapler staple build/Padlight.app
  rm release/app.zip
fi
ditto build/Padlight.app "$stage/Padlight.app"
ln -s /Applications "$stage/Applications"
diskutil image create from --format UDZO --volumeName "Padlight $version" "$stage" "$dmg"
codesign --force --timestamp --sign "$CODESIGN_IDENTITY" "$dmg"
if [ "${NOTARIZE:-1}" != 0 ]; then
  notarize "$dmg"
  xcrun stapler staple "$dmg"
  # As Gatekeeper checks it on another Mac.
  spctl --assess --type open --context context:primary-signature --verbose=2 "$dmg"
  spctl --assess --type execute --verbose=2 "$stage/Padlight.app"
fi
rm -rf "$stage"
ls -l release
