#!/bin/zsh
# Keep the music library on the Mini and its copy on a drive in step, one way at a time.
# Usage: zsh setup/scripts/sync-production.sh [--dry-run] [--yes] [--force] status|push|pull [volume]
#
#   sync-production.sh status shows what changed on each side since the last sync, then asks
#                             which way to sync
#   sync-production.sh push   copies ~/Music/Production to /Volumes/Music/Production
#   sync-production.sh pull   copies /Volumes/Music/Production back to ~/Music/Production
#
# The Mini is the base. Push before taking the drive away (it is also the backup); pull
# when it comes back with work from another computer. A sync mirrors: afterwards the side
# it copies to matches the other exactly, so files deleted on one side are deleted on the
# other. Only the drive's Production folder is synced; nothing else on the drive is
# touched. Pass a volume name to use a drive with another name.
#
# The drive remembers when it was last synced (Production/.last-sync). A push stops if the drive
# has changed since then, and a pull stops if the Mini has: sync the other way first, or
# pass --force to overwrite those changes. A sync shows what it will do and asks first;
# --yes skips the question. --dry-run lists every change and stops.
# MUSIC_SRC overrides the library, ~/Music/Production.
set -euo pipefail
dry=0 force=0 yes=0
while [[ "${1:-}" == --* ]]; do
  case "$1" in
    (--dry-run) dry=1 ;;
    (--force) force=1 ;;
    (--yes) yes=1 ;;
    (*) echo "error: unknown option $1" >&2; exit 2 ;;
  esac
  shift
done
(( $# == 1 || $# == 2 )) && [[ "$1" == (status|push|pull) ]] || { sed -n '3,8p' "$0" | sed 's/^# \{0,1\}//' >&2; exit 2; }
direction="$1" volume="${2:-Music}"

# A path is a volume only if something is mounted there: an unplugged drive can leave an
# empty folder at /Volumes/<name>, and copying into it would fill the boot disk.
mounted() { [[ "$(df "/Volumes/$1" 2>/dev/null | awk 'NR==2 {print $NF}')" == "/Volumes/$1" ]]; }

# Run a command, showing a spinner and a message on the terminal until it finishes. Its
# output comes out afterwards, as usual. Without a terminal, it just runs the command.
spin() {
  local msg="$1"; shift
  [[ -t 2 ]] || { "$@"; return; }
  local out=$(mktemp) frames=(⠋ ⠙ ⠹ ⠸ ⠼ ⠴ ⠦ ⠧ ⠇ ⠏) i=0 pid rc=0
  # A line wider than the terminal wraps, and \r then only returns to its last row, so
  # each frame would leave a copy behind. Cut the message to fit.
  local width=$(( ${COLUMNS:-$(tput cols 2>/dev/null || echo 80)} - 3 ))
  (( ${#msg} > width )) && msg="${msg[1,width-1]}…"
  "$@" > "$out" &
  pid=$!
  while kill -0 $pid 2>/dev/null; do
    printf '\r\033[K%s %s' "${frames[i++ % ${#frames} + 1]}" "$msg" >&2
    sleep 0.1
  done
  wait $pid || rc=$?
  printf '\r\033[K' >&2
  /bin/cat "$out"; rm -f "$out"
  return $rc
}
mounted "$volume" || { echo "error: /Volumes/$volume is not a mounted volume" >&2; exit 1; }

library="${MUSIC_SRC:-$HOME/Music/Production}"
drive="/Volumes/$volume/Production"
marker="$drive/.last-sync"

# On a computer that uses the drive as its library (the Air), ~/Music/Production is a link
# to the drive. There's nothing to sync: it would compare the drive with itself.
if [[ -e "$library" && "${library:A}" == "${drive:A}" ]]; then
  echo "This computer's ${library/#$HOME/~} is the drive itself, so there's nothing to sync here." >&2
  echo "Sync from the Mini: plug the drive in there and run push or pull." >&2
  exit 1
fi

# .last-sync is excluded so the marker stays on the drive. Extended attributes (-E) are
# not copied: macOS's openrsync stores them as ._ files beside each file, and Finder tags
# and download flags don't matter here.
#
# Each computer keeps its own copy of what apps write for themselves, so a sync neither
# copies nor deletes it: Live's temporary projects, Arturia's plug-in state in tmp/
# folders, the backup of its tags that Arturia makes and removes again, and Finder's
# Icon\r files.
opts=(--delete --exclude=/.last-sync --exclude='/Ableton/Live Recordings/'
  --exclude='/Arturia/**/tmp/' --exclude=/Arturia/Backup/ --exclude=$'Icon\r')

# App state is synced, but it changes whenever an app opens, so it isn't work to review:
# Arturia's preset database (favorites and tags) and Live's browser index.
is_state() { [[ "$1" == (Arturia/Presets/db.db3*|Arturia/Presets/Shared/Tags/*|*Ableton\ Folder\ Info/*.xmp) ]]; }

# Fill changes with what copying $1 over $2 would do, one line per file: new, change or
# delete. Folders, Finder's .DS_Store files and stray ._ files aren't worth listing.
compare() {
  local line p
  changes=()
  while IFS= read -r line; do
    # rsync writes characters it can't print as \#ooo, in octal: macOS's folder icon
    # files are named Icon\r, for example. Turn them back into the real characters.
    while [[ "$line" =~ '\\#([0-7][0-7][0-7])' ]]; do
      line="${line[1,MBEGIN-1]}${(#):-8#$match[1]}${line[MEND+1,-1]}"
    done
    case "$line" in
      (*/._*|*.DS_Store) ;;
      ('*deleting '*) p="${line#\*deleting }"; p="${p#"${p%%[! ]*}"}"
                      [[ "$p" == */ ]] || changes+=("delete  $p") ;;
      ('>f'*) p="${line#* }"     # openrsync marks some new files as changed, so check
              [[ -e "$2/$p" ]] && changes+=("change  $p") || changes+=("new     $p") ;;
    esac
  done < <(spin "Comparing the Mini and the drive…" \
    rsync -aH "${opts[@]}" --dry-run --itemize-changes "$1/" "$2/")
}

# Print up to $1 paths (0 for all) from the rest of the arguments, each after a symbol.
list() {
  local max=$1 sym=$2; shift 2
  (( $# )) || return 0
  local shown=("$@")
  (( max && $# > max )) && shown=("${@:1:max}")
  # (V) shows control characters, such as the \r in Icon\r, as ^M.
  printf "    $sym %s\n" "${(V)shown[@]}"
  (( ${#shown} < $# )) && echo "    …and $(( $# - ${#shown} )) more (--dry-run lists them all)"
  return 0
}

# Status: sort every difference between the two sides by the side that made it. After a
# sync both sides match, so a file that differs now was changed since then on whichever
# side has it newer than .last-sync. A file on one side only is new there if it is newer,
# and otherwise was deleted on the other side. The ctime counts as well as the mtime,
# because copying or unzipping a file can keep an old mtime.
if [[ $direction == status ]]; then
  compare "$library" "$drive"
  echo "Status ${library/#$HOME/~} ↔ ${drive/#$HOME/~}"
  if (( ! ${#changes} )); then
    echo "  already in step: nothing to sync"
    exit 0
  fi
  max=$(( dry ? 0 : 15 ))
  typeset -A since_mini since_drive
  if [[ -e "$marker" ]]; then
    echo "  last synced $(date -r "$(stat -f %m "$marker")" '+%a %-d %b %Y, %H:%M')"
    # Files under $1 changed since the last sync.
    since() {
      spin "Checking the $2 for changes since the last sync…" \
        find "$1" -type f \( -newer "$marker" -o -cnewer "$marker" \) ! -name .DS_Store \
        ! -path "$marker" || true
    }
    for f in "${(@f)$(since "$library" Mini)}"; do [[ -n "$f" ]] && since_mini[${f#$library/}]=1; done
    for f in "${(@f)$(since "$drive" drive)}"; do [[ -n "$f" ]] && since_drive[${f#$drive/}]=1; done
  else
    echo "  no record of a last sync, so it can't tell which side changed what"
  fi

  mini_new=() mini_change=() mini_delete=() drive_new=() drive_change=() drive_delete=()
  both=() only_mini=() only_drive=() differ=() state=()
  for c in "${changes[@]}"; do
    p="${c:8}"
    if is_state "$p"; then
      state+=("$p")
      continue
    fi
    m=${since_mini[$p]:-0} d=${since_drive[$p]:-0}
    if [[ ! -e "$marker" ]]; then
      case "${c[1,3]}" in
        (new) only_mini+=("$p") ;;
        (del) only_drive+=("$p") ;;
        (cha) differ+=("$p") ;;
      esac
      continue
    fi
    case "${c[1,3]}" in
      (new) (( m )) && mini_new+=("$p") || drive_delete+=("$p") ;;
      (del) (( d )) && drive_new+=("$p") || mini_delete+=("$p") ;;
      (cha)
        if (( m && d )); then both+=("$p")
        elif (( m )); then mini_change+=("$p")
        elif (( d )); then drive_change+=("$p")
        else differ+=("$p")
        fi ;;
    esac
  done
  on_mini=$(( ${#mini_new} + ${#mini_change} + ${#mini_delete} ))
  on_drive=$(( ${#drive_new} + ${#drive_change} + ${#drive_delete} ))

  if [[ -e "$marker" ]]; then
    echo "  On the Mini: ${#mini_new} new, ${#mini_change} changed, ${#mini_delete} deleted"
    list $max + "${mini_new[@]}"
    list $max '~' "${mini_change[@]}"
    list $max − "${mini_delete[@]}"
    echo "  On the drive: ${#drive_new} new, ${#drive_change} changed, ${#drive_delete} deleted"
    list $max + "${drive_new[@]}"
    list $max '~' "${drive_change[@]}"
    list $max − "${drive_delete[@]}"
    if (( ${#both} )); then
      echo "  Changed on both since the last sync: ${#both} (a sync keeps only one copy)"
      list $max '!' "${both[@]}"
    fi
  fi
  if [[ ! -e "$marker" ]]; then
    echo "  Only on the Mini: ${#only_mini}"
    list $max + "${only_mini[@]}"
    echo "  Only on the drive: ${#only_drive}"
    list $max + "${only_drive[@]}"
  fi
  if (( ${#differ} )); then
    [[ -e "$marker" ]] && echo "  Different, but neither side changed them since the last sync: ${#differ}" ||
      echo "  Different on each side: ${#differ}"
    list $max '~' "${differ[@]}"
  fi
  if (( ${#state} )); then
    echo "  App state: ${#state} files (Arturia's preset database and tags, Live's browser index)"
    (( dry )) && list 0 '·' "${state[@]}"
  fi
  if (( ${#changes} == ${#state} )); then
    echo "  Only app state differs: either way is fine."
  fi

  (( dry )) && exit 0
  [[ -t 0 ]] || exit 0
  echo
  echo "  Push copies the Mini to the drive; pull copies the drive to the Mini."
  echo "  Either one makes the other side match, so it undoes that side's changes."
  reply=
  read -k 1 "reply?Sync now? [p]ush, pu[l]l or [N]othing: " || true
  echo
  case "$reply" in
    ([pP]) direction=push lose=$(( on_drive + ${#both} + ${#only_drive} )) where="on the drive" ;;
    ([lL]) direction=pull lose=$(( on_mini + ${#both} + ${#only_mini} )) where="on the Mini" ;;
    (*) echo "Stopped. Nothing changed."; exit 0 ;;
  esac
  if (( lose )); then
    read -q "reply?${(C)direction} undoes $lose changes $where. Continue? [y/N] " ||
      { echo; echo "Stopped. Nothing changed."; exit 1; }
    echo
  fi
  # The changes were just shown and confirmed: don't stop for them or ask again.
  force=1 yes=1
fi

if [[ $direction == push ]]; then src="$library" dest="$drive"; else src="$drive" dest="$library"; fi

# Copying from an empty or missing folder with --delete would empty the destination.
[[ -d "$src" && -n "$(ls -A "$src" | grep -v -E '^\.(last-sync|DS_Store)$')" ]] ||
  { echo "error: $src is missing or empty" >&2; exit 1; }

compare "$src" "$dest"

# Has the side about to be overwritten changed since the last sync? Only files the sync
# would replace or delete count, so .DS_Store files, the files left out of the sync and
# app state don't.
if [[ -e "$marker" ]] && (( ! force )); then
  changed=()
  for c in "${changes[@]}"; do
    p="${c:8}"
    [[ "$dest/$p" -nt "$marker" ]] && ! is_state "$p" && changed+=("$dest/$p")
  done
  if (( ${#changed} )); then
    other=$([[ $direction == push ]] && echo pull || echo push)
    echo "error: $dest has ${#changed} files changed since the last sync, for example:" >&2
    printf '    %s\n' "${(V)changed[@]:0:5}" >&2
    echo "  $other first to keep them, or rerun with --force to overwrite them" >&2
    exit 1
  fi
fi

count() { print -l -- "${changes[@]}" | grep -c "^$1 " || true; }

# One line per change: + new, ~ changed, − deleted.
show() {
  local c
  for c in "$@"; do
    case "$c" in
      (new*) print -r -- "    + ${(V)c#new     }" ;;
      (change*) print -r -- "    ~ ${(V)c#change  }" ;;
      (delete*) print -r -- "    − ${(V)c#delete  }" ;;
    esac
  done
}

if (( dry )); then
  (( ${#changes} )) && show "${changes[@]}" || echo "  nothing to change"
  exit 0
fi

where=$([[ $direction == push ]] && echo "on the drive" || echo "on the Mini")
echo "${(C)direction} ${src/#$HOME/~} → ${dest/#$HOME/~}"
if (( ! ${#changes} )); then
  echo "  already in step: nothing to change"
  touch "$marker"
  exit 0
fi
echo "  $(count new) new, $(count change) changed, $(count delete) deleted $where"
show "${changes[@]:0:15}"
(( ${#changes} > 15 )) && echo "    …and $(( ${#changes} - 15 )) more (--dry-run lists them all)"
if (( ! yes )); then
  [[ -t 0 ]] || { echo "error: no terminal to confirm; rerun with --yes" >&2; exit 1; }
  read -q "reply?Continue? [y/N] " || { echo; echo "Stopped. Nothing changed."; exit 1; }
  echo
fi

mkdir -p "$dest"
spin "${(C)direction}ing ${#changes} changes…" rsync -aH "${opts[@]}" "$src/" "$dest/"
touch "$marker"
echo "==> done"
