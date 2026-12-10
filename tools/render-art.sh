#!/usr/bin/env bash
# Convierte icon.svg y banner.svg en PNG usando Edge o Chrome sin ventana.
set -e
cd "$(dirname "$0")/.."
node tools/make-art.mjs
BROWSER="${BROWSER:-/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe}"
TMP="$(mktemp -d)"
shot() { # $1 svg  $2 w  $3 h  $4 salida
  printf '<html><body style="margin:0;background:transparent"><img src="%s" width="%s" height="%s" style="display:block"></body></html>' \
    "file:///$(pwd -W)/$1" "$2" "$3" > "$TMP/p.html"
  "$BROWSER" --headless=new --disable-gpu --hide-scrollbars --default-background-color=00000000 \
    --force-device-scale-factor=1 --window-size="$2,$3" --screenshot="$(cygpath -w "$(pwd)/$4")" "file:///$(cygpath -m "$TMP/p.html")" 2>/dev/null
}
shot icons/icon.svg 512 512 icons/icon-512.png
shot icons/icon.svg 192 192 icons/icon-192.png
shot icons/icon.svg 180 180 icons/icon-180.png
shot img/banner.svg 1280 640 img/banner.png
rm -rf "$TMP"
ls -la icons img
