#!/usr/bin/env bash
# Puts the signing certificate in a keychain of its own for one CI job, and removes it. For padlight-release.yml.
#   signing.sh import   needs CERTIFICATE (base64), CERTIFICATE_PASSWORD and ASC_KEY
#   signing.sh remove
set -euo pipefail
umask 077

folder="${RUNNER_TEMP:?Run this in GitHub Actions}/padlight-signing"
keychain="$folder/signing.keychain-db"

case "${1:-}" in
  import)
    for name in CERTIFICATE CERTIFICATE_PASSWORD ASC_KEY; do
      [ -n "${!name:-}" ] || { echo "::error title=Missing secret::$name is empty. padlight-release.yml lists the secrets."; exit 1; }
    done
    mkdir -p "$folder"
    printf '%s' "$ASC_KEY" > "$folder/asc.p8"
    printf '%s' "$CERTIFICATE" | base64 --decode > "$folder/certificate.p12"

    # Only this job uses the keychain, so its password is made up and forgotten.
    password=$(openssl rand -hex 24)
    security create-keychain -p "$password" "$keychain"
    security set-keychain-settings -lut 21600 "$keychain"
    security unlock-keychain -p "$password" "$keychain"
    security import "$folder/certificate.p12" -P "$CERTIFICATE_PASSWORD" -f pkcs12 -k "$keychain" -T /usr/bin/codesign
    rm "$folder/certificate.p12"
    # Apple's certificates between Developer ID ones and its root, which a .p12 often leaves out.
    for name in DeveloperIDG2CA DeveloperIDCA; do
      curl -fsSL "https://www.apple.com/certificateauthority/$name.cer" -o "$folder/$name.cer"
      security import "$folder/$name.cer" -k "$keychain"
    done
    # Lets codesign use the key without asking on screen.
    security set-key-partition-list -S apple-tool:,apple: -k "$password" "$keychain" > /dev/null

    # Add it to the keychains that codesign searches, and keep the ones other jobs on the Mac use.
    searched=()
    while IFS= read -r line; do searched+=("$line"); done < <(security list-keychains -d user | sed -E 's/^ *"(.*)"$/\1/')
    security list-keychains -d user -s "$keychain" ${searched[@]+"${searched[@]}"}
    security find-identity -v -p codesigning "$keychain" | grep "Developer ID Application" || {
      echo "::error title=Wrong certificate::The .p12 has no valid Developer ID Application certificate."
      exit 1
    }
    ;;
  remove)
    # This also takes it out of the search list.
    [ ! -e "$keychain" ] || security delete-keychain "$keychain"
    rm -rf "$folder"
    ;;
  *)
    sed -n '2,4p' "$0"
    exit 1
    ;;
esac
