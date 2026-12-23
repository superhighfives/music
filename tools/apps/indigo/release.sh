#!/usr/bin/env bash
# Builds release/Indigo-<version>.dmg for Apple silicon and Intel, signed and notarized, with release/tag and
# release/notes.md beside it for the GitHub release. It does not publish: release-indigo.yml does, from n1's build.
#
# On n1, neon-sign signs and notarizes, so the job never sees the certificate or the App Store Connect key.
# On your Mac, without neon-sign, it uses the same certificate and stored credentials as
# tools/plugins/chord-name/release.sh.
# NOTARIZE=0 signs only, for a test.
set -euo pipefail
cd "$(dirname "$0")"

if command -v neon-sign >/dev/null; then
  # build.sh signs ad hoc. neon-sign signs again with the Developer ID, and keeps the entitlements.
  sign() { neon-sign sign "$1"; }
  notarize() { neon-sign notarize "$1"; }
else
  # build.sh signs the app with this. The .dmg is signed below.
  export CODESIGN_IDENTITY="${CODESIGN_IDENTITY:-Developer ID Application}"
  sign() {
    case "$1" in
      *.app) ;;
      *) codesign --force --timestamp --sign "$CODESIGN_IDENTITY" "$1" ;;
    esac
  }
  # notarytool can end with success when Apple says no, so this reads the answer, and prints Apple's reasons.
  notarize() {
    local upload=$1 result id
    if [[ "$1" == *.app ]]; then
      upload=release/app.zip
      ditto -c -k --keepParent "$1" "$upload"
    fi
    result=$(xcrun notarytool submit "$upload" --keychain-profile "${NOTARY_PROFILE:-notary}" --wait --output-format json)
    echo "$result"
    id=$(plutil -extract id raw -o - - <<< "$result")
    [ "$(plutil -extract status raw -o - - <<< "$result")" = Accepted ] || {
      xcrun notarytool log "$id" --keychain-profile "${NOTARY_PROFILE:-notary}"
      return 1
    }
    [ "$upload" = "$1" ] || rm "$upload"
    xcrun stapler staple "$1"
  }
fi

ARCHS="arm64 x86_64" ./build.sh
version=$(plutil -extract CFBundleShortVersionString raw build/Indigo.app/Contents/Info.plist)
stage="release/Indigo $version"
dmg="release/Indigo-$version.dmg"

rm -rf release
mkdir -p "$stage"
sign build/Indigo.app
[ "${NOTARIZE:-1}" = 0 ] || notarize build/Indigo.app
ditto build/Indigo.app "$stage/Indigo.app"
ln -s /Applications "$stage/Applications"
diskutil image create from --format UDZO --volumeName "Indigo $version" "$stage" "$dmg"
sign "$dmg"
if [ "${NOTARIZE:-1}" != 0 ]; then
  notarize "$dmg"
  # As Gatekeeper checks it on another Mac.
  spctl --assess --type open --context context:primary-signature --verbose=2 "$dmg"
  spctl --assess --type execute --verbose=2 "$stage/Indigo.app"
fi
rm -rf "$stage"

# For the GitHub release.
printf 'indigo-%s' "$version" > release/tag
cp notes.md release/notes.md
ls -l release
