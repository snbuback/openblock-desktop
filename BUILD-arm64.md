# Building OpenBlock Desktop for arm64 (Apple Silicon) macOS

This document describes how to build OpenBlock Desktop v2.6.3 so that it runs
**natively on arm64 (Apple Silicon) Macs**, following the official build steps
(https://wiki.openblock.cc/en/developer-guide/software-development/build-openblock-desktop).

Tested on: macOS 27 (arm64), October 2026.

## Background: what runs native vs. under Rosetta

| Component | Architecture | Notes |
|---|---|---|
| Electron 15.5.7 app (main/renderer/GPU) | **native arm64** | Electron ≥ 11 ships darwin-arm64 binaries |
| `@serialport/bindings-cpp` (serial ports) | **native arm64** (universal binary) | rebuilt for arm64 during `npm ci` / packaging |
| `openblock-link` backend (link + resource servers) | **native arm64** | runs in-process inside Electron (ports 20111/20112) |
| `tools/` bundle (`arduino-cli`, `esptool`, xtensa/riscv gcc, …) | x86_64 via **Rosetta** | upstream only publishes `openblock-tools-darwin-x64`; no arm64 variant exists |
| `tools/Python` (Python 3.11, used for micro:bit **MicroPython** flashing) | x86_64 via Rosetta | **broken out of the box** — needs the libintl fix below |

ESP32 / ESP32-S3 (Arduino C++) and MicroPython (micro:bit, and MicroPython
firmware flashing for ESP32/ESP8266/Pico boards) are all supported in this build.

## Prerequisites

1. **Xcode Command Line Tools** (for compiling native modules):

   ```sh
   xcode-select -p        # should print a path
   clang --version
   ```

2. **Rosetta 2** (required by the x86_64 `tools/` binaries):

   ```sh
   arch -x86_64 /usr/bin/true && echo "rosetta ok"
   ```

   If missing, install it with:

   ```sh
   softwareupdate --install-rosetta --agree-to-license
   ```

3. **Node.js 16** (the project's CI uses Node 16; newer Node breaks the old
   webpack 4 toolchain). Easiest via nvm, without changing your system default:

   ```sh
   export NVM_DIR="$HOME/.nvm"
   . "$NVM_DIR/nvm.sh"
   nvm install 16.20.2
   nvm use 16.20.2
   node --version   # v16.20.2
   ```

   All commands below assume this shell has Node 16 active
   (`nvm use 16.20.2`).

## Build steps

### 1. Install dependencies

```sh
npm ci
```

This also rebuilds the native modules for Electron/arm64. You should see:

```
• preparing       moduleName=@serialport/bindings-cpp arch=arm64
• finished        moduleName=@serialport/bindings-cpp arch=arm64
```

Verify Electron itself is arm64:

```sh
file node_modules/electron/dist/Electron.app/Contents/MacOS/Electron
# ...: Mach-O 64-bit executable arm64
```

### 2. Compile the webpack bundles

```sh
export NODE_ENV=production
export NODE_OPTIONS=--max_old_space_size=8192
npm run compile
```

### 3. Download the runtime resources

```sh
npm run fetch:all
```

This downloads (several GB — be patient):

- `drivers/` — USB/serial drivers (CH34x, FTDI, SiLabs, for macOS too)
- `external-resources/` — device extensions (espUltrasonic, mpu6050, …)
- `firmwares/` — Arduino hex files + **MicroPython firmware for ESP32 /
  ESP32-S3 / ESP8266 / Pico / MaixPy**
- `tools/` — `openblock-tools-darwin-x64-vX.Y.Z.7z` (x86_64 only!)
- `static/` — static assets (git clone of openblock-assets)

> **Note:** the 7z bundle contains two *empty placeholder directories*
> (`tools/Arduino/packages/esp32/tools/xtensa-esp32-elf-gcc` and
> `tools/Arduino/packages/esp32/tools/python3`). This is **not** a problem:
> the bundled esp32 platform 3.1.3 uses the `esp-x32` / `esp-rv32` toolchains
> instead, which are fully included.

### 4. Apply the libintl fix to `tools/Python`  ← **required on arm64 Macs**

**The problem:** the bundled x86_64 Python (`tools/Python/bin/python3.11`,
used to flash MicroPython to micro:bit via `uflash`/`microfs`) hard-references
`/usr/local/opt/gettext/lib/libintl.8.dylib` — a path that only exists on the
Intel build machine where the tools bundle was made. On any other Mac the
binary dies with:

```
dyld: Library not loaded: /usr/local/opt/gettext/lib/libintl.8.dylib
```

**The fix** (already scripted in this repo): bundle an x86_64
`libintl.8.dylib` (and its GNU `libiconv.2.dylib` dependency) *inside*
`tools/Python/lib/`, point the Python binary's load command at it via
`@loader_path`, and ad-hoc re-sign the modified binaries. Nothing is installed
system-wide; Python keeps running under Rosetta.

Run:

```sh
sh scripts/fix-tools-python-libintl.sh
```

The script:

- downloads the MacPorts x86_64 binaries of `gettext-runtime` and `libiconv`
  into a temp dir,
- copies `libintl.8.dylib` + `libiconv.2.dylib` into `tools/Python/lib/`,
- `install_name_tool -change`s:
  - `libintl` → `@loader_path/libiconv.2.dylib` (macOS's system libiconv
    lacks the GNU `_libiconv` symbol),
  - `python3.11` → `@loader_path/../lib/libintl.8.dylib`,
- ad-hoc codesigns the three modified binaries,
- verifies Python runs and `uflash`/`microfs`/`serial`/`esptool` import.

Expected output:

```
Python 3.11.8
tools/Python OK
```

> ⚠️ **`npm run fetch:tools` wipes this fix** (it re-extracts the 7z bundle).
> Always re-run `scripts/fix-tools-python-libintl.sh` afterwards. The script
> is idempotent — it skips if already patched.

### 5. Package the .app / .dmg

Do **not** use `npm run dist` here: it runs `clean` → `compile` → `fetch:all`
first, which would wipe the libintl fix. Build only (compile and fetch are
already done):

```sh
export CSC_IDENTITY_AUTO_DISCOVERY=false   # no Developer ID signing / notarization
export USE_HARD_LINKS=false
npm run doBuild -- --mode=dist
```

This invokes `scripts/electron-builder-wrapper.js`, which on macOS builds the
`dmg` target (MAS targets are skipped without a provisioning profile).
`scripts/afterPack.js` also rewrites the main launcher's `LC_UUID` before
signing. The new UUID is derived from the bundle ID and each slice's CPU
type/subtype, so it is unique to OpenBlock Desktop but stable across rebuilds
and product-name changes. This is required because Electron's stock launcher
UUID is shared by every app on the same Electron release, which can make
macOS apply another Electron app's Local Network allow/deny decision. Do not
remove this patch or move it after signing/DMG creation.

You should see `arch=arm64` throughout, e.g.:

```
• packaging       platform=darwin arch=arm64 electron=15.5.7 appOutDir=dist/mac-arm64
```

### 6. Verify the result

```sh
# Electron main binary is arm64
file dist/mac-arm64/OpenBlockDesktop.app/Contents/MacOS/OpenBlockDesktop
# → Mach-O 64-bit executable arm64

# Launcher UUID is app-specific, not Electron's shared stock UUID
otool -l dist/mac-arm64/OpenBlockDesktop.app/Contents/MacOS/OpenBlockDesktop | grep -A 3 LC_UUID
otool -l node_modules/electron/dist/Electron.app/Contents/MacOS/Electron | grep -A 3 LC_UUID
# → the two UUID values must differ; a second afterPack pass changes nothing

# Serialport native module is universal (contains arm64)
file dist/mac-arm64/OpenBlockDesktop.app/Contents/Resources/app.asar.unpacked/node_modules/@serialport/bindings-cpp/build/Release/bindings.node
# → universal binary with 2 architectures: [x86_64] [arm64]

# Packaged Python still works (Rosetta)
dist/mac-arm64/OpenBlockDesktop.app/Contents/tools/Python/python3 --version
# → Python 3.11.8

# The x64 toolchain binaries run under Rosetta
dist/mac-arm64/OpenBlockDesktop.app/Contents/tools/Arduino/arduino-cli version
dist/mac-arm64/OpenBlockDesktop.app/Contents/tools/Arduino/packages/esp32/tools/esptool_py/*/esptool version
```

### 7. Smoke-test the app

```sh
open dist/mac-arm64/OpenBlockDesktop.app
```

After ~10 s check that the hardware backend is listening:

```sh
lsof -nP -iTCP -sTCP:LISTEN | grep OpenBlock
# → *:20111 (link server)  *:20112 (resource server)
```

Then pick a device in the UI (e.g. ESP32 or micro:bit) to confirm serial
enumeration. Quit with Cmd+Q or:

```sh
osascript -e 'quit app "OpenBlockDesktop"'
```

## Output artifacts

| Artifact | Path |
|---|---|
| Mac app bundle | `dist/mac-arm64/OpenBlockDesktop.app` |
| DMG (same app, max compression — very large) | `dist/OpenBlock-Desktop_v2.6.3_mac_arm64.dmg` |

The `.app` is self-contained (Electron runtime, `tools/`, `firmwares/`,
`external-resources/`, `drivers/` are all inside the bundle). Copy it to
`/Applications` for other users of this Mac; each user gets their own workspace
in `~/Library/Application Support/OpenBlockDesktop`.

## Notes / caveats

- **Ad-hoc signed, not notarized:** electron-builder skips its signing step
  (`--c.mac.identity=null`), then `scripts/afterPack.js` assigns an
  app-specific launcher `LC_UUID` and signs the bundle as
  `openblock.cc.openblock-desktop` so Finder and Local Network Privacy work.
  The UUID is derived from the bundle ID and CPU type/subtype, avoiding the
  stock Electron UUID shared by other apps while remaining stable across
  updates. No Developer ID signature or notarization is applied. A locally
  built/copied app runs fine on this machine; if you ever distribute the DMG,
  recipients will need to bypass Gatekeeper (right-click → Open) or you must
  sign + notarize with a Developer ID.
- **No dependency upgrades** were made (per project decision): Electron
  15.5.7, electron-builder 26, webpack 4 — exactly the "recommended setup".
- **Node 16 is required** for `npm ci`/`compile`; newer Node (18+) will likely
  break the webpack 4 build (OpenSSL/MD4 hashing).
- **ESP32 compile path:** `arduino-cli` (x64/Rosetta) compiles sketches with
  the bundled `esp-x32` xtensa gcc toolchain (x64/Rosetta); upload goes
  through `esptool` (x64/Rosetta). All verified working.
- **MicroPython path:** micro:bit flashing runs the bundled Python 3.11
  (x64/Rosetta) with `uflash`/`microfs`; ESP32/ESP8266/Pico MicroPython
  firmwares in `firmwares/microPython/` are flashed with `esptool`.

## Troubleshooting

| Symptom | Cause / fix |
|---|---|
| `dyld: Library not loaded: /usr/local/opt/gettext/lib/libintl.8.dylib` when flashing micro:bit | tools bundle re-downloaded → re-run `scripts/fix-tools-python-libintl.sh` |
| `zsh: killed` / OpenSSL errors during `npm run compile` | wrong Node version — use Node 16.20.2 (`nvm use 16.20.2`) |
| `Bad CPU type in executable` when launching tools | Rosetta missing → `softwareupdate --install-rosetta --agree-to-license` |
| Serial devices not listed | macOS may need the drivers from the "Install driver" flow, or grant permissions; check with `ls /dev/tty.*` |
| Finder launch cannot connect to a LAN board (`EHOSTUNREACH` / `NECP`) | rebuild with the current `scripts/afterPack.js`; verify the app-specific launcher `LC_UUID`, the `openblock.cc.openblock-desktop` signature and `NSLocalNetworkUsageDescription`, then allow Local Network access if prompted |
| Packaging tries to sign / notarize and fails | ensure `CSC_IDENTITY_AUTO_DISCOVERY=false` is set (the wrapper sets `--c.mac.identity=null` in `dist` mode) |