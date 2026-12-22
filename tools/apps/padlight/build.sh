#!/usr/bin/env bash
# Builds build/Padlight.app for this Mac's kind of processor, signed to run here only. release.sh makes the one to share.
#   ARCHS="arm64 x86_64"  processors to build for
#   CODESIGN_IDENTITY     a certificate in the keychain. Without one, the app is signed ad hoc.
set -euo pipefail
cd "$(dirname "$0")"

version=0.1.0
identity="${CODESIGN_IDENTITY:--}"
app=build/Padlight.app
flags=(-c release)
for arch in ${ARCHS:-$(uname -m)}; do flags+=(--arch "$arch"); done

swift build "${flags[@]}" --product Padlight
rm -rf build
mkdir -p "$app/Contents/MacOS" "$app/Contents/Resources" build/icon.iconset
cp "$(swift build "${flags[@]}" --show-bin-path)/Padlight" "$app/Contents/MacOS/"
cp ../../max/padlight/padlight.amxd "$app/Contents/Resources/Padlight.amxd"

for size in 16 32 128 256 512; do
  sips -z $size $size assets/icon.png --out "build/icon.iconset/icon_${size}x$size.png" > /dev/null
  sips -z $((size * 2)) $((size * 2)) assets/icon.png --out "build/icon.iconset/icon_${size}x$size@2x.png" > /dev/null
done
iconutil -c icns build/icon.iconset -o "$app/Contents/Resources/Padlight.icns"
rm -r build/icon.iconset

# LSUIElement: a menu bar app, with no Dock icon.
cat > "$app/Contents/Info.plist" <<PLIST
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>CFBundleIdentifier</key><string>com.superhighfives.Padlight</string>
  <key>CFBundleName</key><string>Padlight</string>
  <key>CFBundleExecutable</key><string>Padlight</string>
  <key>CFBundleIconFile</key><string>Padlight</string>
  <key>CFBundlePackageType</key><string>APPL</string>
  <key>CFBundleShortVersionString</key><string>$version</string>
  <key>CFBundleVersion</key><string>$version</string>
  <key>LSMinimumSystemVersion</key><string>13.0</string>
  <key>LSUIElement</key><true/>
  <key>NSLocalNetworkUsageDescription</key><string>Padlight connects the Mac with Move to the Mac with Live.</string>
  <key>NSBonjourServices</key><array><string>_padlight._tcp</string></array>
</dict>
</plist>
PLIST
plutil -lint "$app/Contents/Info.plist"

sign=(--force --options runtime --sign "$identity")
[ "$identity" = - ] || sign+=(--timestamp)
codesign "${sign[@]}" "$app"
codesign --verify --strict "$app"
echo "Built $app $version"
