#!/bin/zsh
# Copy the Music drive one way onto the backup drive, so the backup can replace it.
# Usage: zsh setup/scripts/backup-music.sh [--dry-run]
#
# Files deleted or changed on Music are not lost on the backup: their old copies move to
# .deleted/<date> on the backup. Empty those folders by hand when you need the space.
# To use the backup as Music, rename the volume to Music in Finder.
# Override the volume names with MUSIC_SRC and MUSIC_DEST.
set -euo pipefail
src="${MUSIC_SRC:-/Volumes/Music}"
dest="${MUSIC_DEST:-/Volumes/Music Backup}"
dry=()
[[ "${1:-}" == --dry-run ]] && dry=(--dry-run)

# An unmounted drive can leave an empty folder at its path. Copying from an empty
# folder with --delete would empty the backup, so require two real, different volumes.
for vol in "$src" "$dest"; do
  [[ "$(df "$vol" 2>/dev/null | awk 'NR==2 {print $NF}')" == "$vol" ]] ||
    { echo "error: $vol is not a mounted volume" >&2; exit 1; }
done
[[ "$(stat -f %d "$src")" != "$(stat -f %d "$dest")" ]] ||
  { echo "error: $src and $dest are the same volume" >&2; exit 1; }

echo "==> copying $src to $dest"
rsync -aEH --delete --stats "${dry[@]}" \
  --backup --backup-dir="$dest/.deleted/$(date +%Y-%m-%d-%H%M%S)" \
  --exclude=/.deleted --exclude=/.Spotlight-V100 --exclude=/.fseventsd \
  --exclude=/.Trashes --exclude=/.TemporaryItems --exclude=/.DocumentRevisions-V100 \
  "$src/" "$dest/"
echo "==> done"
