#!/usr/bin/env bash
# Convierte icon.svg y banner.svg en PNG usando Edge o Chrome sin ventana.
# Uso: bash tools/render-art.sh            (icono y banner)
#      bash tools/render-art.sh banner     (solo el banner)
cd "$(dirname "$0")/.."
node tools/make-art.mjs || exit 1
BROWSER="${BROWSER:-/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe}"
TMP="$(mktemp -d)"
n=0
shot() { # $1 svg  $2 w  $3 h  $4 salida
  n=$((n + 1))
  local page="$TMP/p$n.html"
  printf '<html><body style="margin:0;background:transparent"><img src="%s" width="%s" height="%s" style="display:block"></body></html>' \
    "file:///$(pwd -W)/$1" "$2" "$3" > "$page"
  "$BROWSER" --headless=new --disable-gpu --hide-scrollbars --default-background-color=00000000 \
    --user-data-dir="$(cygpath -w "$TMP/profile$n")" --virtual-time-budget=2000 \
    --force-device-scale-factor=1 --window-size="$2,$3" --screenshot="$(cygpath -w "$(pwd)/$4")" \
    "file:///$(cygpath -m "$page")" 2>/dev/null
}
if [ "$1" != "banner" ]; then
  shot icons/icon.svg 512 512 icons/icon-512.png
  shot icons/icon.svg 192 192 icons/icon-192.png
  shot icons/icon.svg 180 180 icons/icon-180.png
fi
shot img/banner.svg 1280 640 img/banner.png
sleep 2
rm -rf "$TMP" 2>/dev/null || true  # Edge a veces deja archivos abiertos un momento
ls -la icons img
