#!/bin/sh
# Fix for Apple Silicon (arm64) machines:
#
# The prebuilt tools bundle (openblock-tools-darwin-x64) ships an x86_64 Python
# (tools/Python) that hard-references /usr/local/opt/gettext/lib/libintl.8.dylib
# — a Homebrew-on-Intel path that does not exist on this machine, so the binary
# fails to load ("Library not loaded") and micro:bit MicroPython flashing dies.
#
# This script bundles an x86_64 libintl.8.dylib (+ its GNU libiconv dependency)
# inside tools/Python/lib/ and re-points the loader path of python3.11 to it,
# then re-signs both binaries ad-hoc. Python keeps running under Rosetta.
#
# Re-run this after `npm run fetch:tools` (the download wipes the fix).
# Only needed on macOS; harmless elsewhere if tools/Python is absent.

set -e

TOOLS_PY="$(dirname "$0")/../tools/Python"
GETTEXT_RT="https://packages.macports.org/gettext-runtime/gettext-runtime-1.0_0.darwin_24.x86_64.tbz2"
LIBICONV="https://packages.macports.org/libiconv/libiconv-1.18_0.darwin_24.x86_64.tbz2"

[ -x "$TOOLS_PY/bin/python3.11" ] || { echo "tools/Python not found; nothing to do"; exit 0; }

# Already patched?
if otool -L "$TOOLS_PY/bin/python3.11" | grep -q '@loader_path/../lib/libintl.8.dylib'; then
    echo "tools/Python already patched"
    exit 0
fi

WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT

echo "Downloading x86_64 libintl (MacPorts binaries)..."
curl -fsSL -o "$WORK/gettext-rt.tbz2" "$GETTEXT_RT"
curl -fsSL -o "$WORK/libiconv.tbz2" "$LIBICONV"
(cd "$WORK" && tar -xjf gettext-rt.tbz2 ./opt/local/lib/libintl.8.dylib)
(cd "$WORK" && tar -xjf libiconv.tbz2 ./opt/local/lib/libiconv.2.dylib)

echo "Installing into tools/Python/lib/ ..."
mkdir -p "$TOOLS_PY/lib"
cp "$WORK/opt/local/lib/libintl.8.dylib" "$WORK/opt/local/lib/libiconv.2.dylib" "$TOOLS_PY/lib/"

# libintl depends on GNU libiconv (symbol _libiconv) -> bundle it next to it
install_name_tool -change /usr/lib/libiconv.2.dylib @loader_path/libiconv.2.dylib "$TOOLS_PY/lib/libintl.8.dylib"
codesign -f -s - "$TOOLS_PY/lib/libintl.8.dylib" "$TOOLS_PY/lib/libiconv.2.dylib"

# python3.11 -> bundled libintl
install_name_tool -change /usr/local/opt/gettext/lib/libintl.8.dylib @loader_path/../lib/libintl.8.dylib "$TOOLS_PY/bin/python3.11"
codesign -f -s - "$TOOLS_PY/bin/python3.11"

echo "Verifying..."
"$TOOLS_PY/python3" --version
"$TOOLS_PY/python3" -c 'import uflash, microfs, serial, esptool; print("tools/Python OK")'