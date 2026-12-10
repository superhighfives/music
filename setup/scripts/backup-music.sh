#!/bin/zsh
# Copy the music library one way onto the backup drive.
# Usage: zsh setup/scripts/backup-music.sh [--dry-run]
#
# Files deleted or changed in the library are not lost on the backup: their old copies
# move to .deleted/<date> on the backup. Empty those folders by hand when you need the space.
# Override the paths with MUSIC_SRC and MUSIC_DEST.
set -euo pipefail
src="${MUSIC_SRC:-$HOME/Documents/Music}"
dest="${MUSIC_DEST:-/Volumes/Music Backup}"
dry=()
[[ "${1:-}" == --dry-run ]] && dry=(--dry-run)

# Copying from an empty or missing folder with --delete would empty the backup.
[[ -d "$src" && -n "$(ls -A "$src")" ]] ||
  { echo "error: $src is missing or empty" >&2; exit 1; }
# An unmounted drive can leave an empty folder at its path; don't copy into the boot disk.
[[ "$(df "$dest" 2>/dev/null | awk 'NR==2 {print $NF}')" == "$dest" ]] ||
  { echo "error: $dest is not a mounted volume" >&2; exit 1; }

echo "==> copying $src to $dest"
rsync -aEH --delete --stats "${dry[@]}" \
  --backup --backup-dir="$dest/.deleted/$(date +%Y-%m-%d-%H%M%S)" \
  --exclude=/.deleted --exclude=/.Spotlight-V100 --exclude=/.fseventsd \
  --exclude=/.Trashes --exclude=/.TemporaryItems --exclude=/.DocumentRevisions-V100 \
  "$src/" "$dest/"
echo "==> done"
