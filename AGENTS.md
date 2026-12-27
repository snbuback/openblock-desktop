# AGENTS.md

Notes for AI agents working in this repo (OpenBlock Desktop v2.6.3). Full arm64 build walkthrough: `BUILD-arm64.md`.

## Toolchain

- **Use Node 16** (e.g. `nvm use 16.20.2`). CI pins 16.x; the webpack 4 toolchain does not work on modern Node. Do not use the machine's default Node.
- Compile/package with `NODE_ENV=production` and `NODE_OPTIONS=--max_old_space_size=4096` (CI uses 4096–8192).

## Commands

- `npm ci` — install; postinstall rebuilds `@serialport/bindings-cpp` for the current Electron/arch.
- `npm run compile` — production webpack build into `dist/` (this dir holds both webpack output and the packaged app).
- `npm start` — dev run.
- `npm run fetch:all` — downloads GBs of runtime resources (drivers, external-resources, firmwares, tools 7z bundle, static git clone). Required on a clean checkout; skip it when the resources are already present.
- `npm run doBuild -- --mode=dist` — package `.app` + `.dmg` from the already-compiled `dist/` and already-fetched `tools/`.
- `npm run doBuild -- --mode=dir` — rebuild only the unpacked `.app` from the already-compiled `dist/` and already-fetched resources.
- `npm test` — eslint over `src`/`scripts`, Mach-O UUID/afterPack tests, and the Dadablock resource/generator tests. `npm run test:after-pack` checks thin/universal UUID patching; `npm run test:dadablock` runs the generator and Python `ast.parse` checks and requires `python3` on PATH.

## Required application rebuild

- **User requirement: always rebuild the packaged application after implementing changes.** Do not stop at `npm run compile`, tests, or a dev run. The expected application is `/Users/snbuback/Projects/openblock-desktop/dist/mac-arm64/OpenBlockDesktop.app`.
- When resources are already present, rebuild the `.app` on macOS arm64 with:

  ```sh
  export PATH=/Users/snbuback/.nvm/versions/node/v16.20.2/bin:$PATH
  export NODE_ENV=production
  export NODE_OPTIONS=--max_old_space_size=4096
  export CSC_IDENTITY_AUTO_DISCOVERY=false
  npm run compile
  npm run doBuild -- --mode=dir
  ```

- Use `--mode=dist` instead when a `.dmg` is also required. Do not use `npm run dist`; see the clean/fetch warning below.
- After changing `buildResources/external-resources/`, run `npm run resources:overlay` before packaging so `external-resources/` contains the changes. `npm run fetch:exts` also applies the overlay after downloading.
- Verify the rebuilt app, not only `dist/` webpack output. For Dadablock changes, confirm that `Contents/external-resources/devices/dadablock/` and all ten `Contents/external-resources/extensions/dadablock*/` directories exist in the packaged app, then run `codesign --verify --deep --strict dist/mac-arm64/OpenBlockDesktop.app`. Also run `otool -l dist/mac-arm64/OpenBlockDesktop.app/Contents/MacOS/OpenBlockDesktop | grep -A 3 LC_UUID` and confirm the launcher UUID is app-specific, not Electron's shared stock UUID.

## Critical gotchas (macOS arm64)

- **Do not use `npm run dist`** — it runs `clean` + `fetch:all`, which wipes `tools/` and the Python libintl fix. Instead: `npm run compile` → `npm run fetch:all` → `sh scripts/fix-tools-python-libintl.sh` → `npm run doBuild -- --mode=dist`.
- **Re-run `scripts/fix-tools-python-libintl.sh` after any `fetch:tools`/`fetch:all`**: the bundled x64 `tools/Python` (micro:bit MicroPython flashing) hard-references `/usr/local/opt/gettext/lib/libintl.8.dylib` from the build machine and crashes on load without the fix. Script is idempotent.
- `tools/` is **x86_64-only** (upstream publishes no arm64 bundle): arduino-cli, esptool, xtensa/riscv gcc and Python all run under Rosetta. Electron + serialport native module are arm64-native. Rosetta is a hard prerequisite.
- `tools/Arduino/packages/esp32/tools/xtensa-esp32-elf-gcc/` and `.../tools/python3/` extract as **empty placeholder dirs — this is normal** (also inside the upstream 7z). ESP32 platform 3.1.3 uses `esp-x32`/`esp-rv32` toolchains instead. Don't try to "fix" them.
- macOS packaging uses no Developer ID identity: `scripts/electron-builder-wrapper.js` passes `--c.mac.identity=null` in dist mode and skips `mas` targets. `scripts/afterPack.js` removes AppleDouble metadata, assigns an app-specific launcher `LC_UUID` derived from the bundle ID and CPU type/subtype, then ad-hoc signs with `openblock.cc.openblock-desktop` before DMG creation so Local Network Privacy works from Finder. The UUID patch is required: Electron's stock launcher UUID is shared by every app on the same Electron release and can inherit another app's allow/deny decision. Set `CSC_IDENTITY_AUTO_DISCOVERY=false`; real `CSC_LINK`/`CSC_NAME` certificates are not overridden and electron-builder signs the patched binary afterward.
- **Keep `afterPack: scripts/afterPack.js` and `NSLocalNetworkUsageDescription` in `electron-builder.yaml`.** Finder/Launch Services launches are subject to macOS Local Network Privacy; CLI launches can inherit the terminal's working network context and hide this problem. A missing usage declaration, shared launcher UUID, or invalid bundle signature causes `EHOSTUNREACH` and kernel `reason: NECP` drops. The UUID patch and signing hook must run **before** DMG creation, not afterward. Do not remove the UUID patch or replace it with a post-DMG signing step.

## Architecture

- Electron 15 app. Main process: `src/main/` (entry `OpenblockDesktopLink.js` starts backend + updater); renderer: `src/renderer/` + webpack configs `webpack.main.js`/`webpack.renderer.js`/`webpack.makeConfig.js` driven by `electron-webpack.json5`.
- **The GUI lives in `node_modules/openblock-gui`**, pinned to the GitHub branch `openblock-desktop-v2.6.3` — not in this repo. Device list (ESP32/ESP32-S3/micro:bit…), blocks and most UI: `node_modules/openblock-gui/src/lib/libraries/devices/index.jsx`.
- Hardware backend `openblock-link` runs **in-process** in the main process (no separate daemon) and listens on **20111** (link server) + **20112** (resource server). Serial I/O via `serialport@10` / `@serialport/bindings-cpp`.
- Upload flows: ESP32/ESP32-S3 = block→C++→`arduino-cli compile` (bundled xtensa gcc)→`esptool`; micro:bit MicroPython = bundled Python 3.11 + `uflash`/`microfs`; MicroPython firmwares for ESP32/S3/8266/Pico ship in `firmwares/microPython/`.
- Packaging config: `electron-builder.yaml`; target selection and signing logic in `scripts/electron-builder-wrapper.js` (`--mode=dev|dir|dist|publish`); CI is `.github/workflows/build-and-release.yml` (tag-triggered, Node 16, `npm run dist`).

## Verify a mac build

### Build from a clean checkout

```sh
nvm use 16.20.2
export NODE_ENV=production
export NODE_OPTIONS=--max_old_space_size=4096
export CSC_IDENTITY_AUTO_DISCOVERY=false

npm ci
npm run compile
npm run fetch:all   # clean checkout only; skip when resources already exist
sh scripts/fix-tools-python-libintl.sh
npm run doBuild -- --mode=dist
```

`electron-builder.yaml` must keep `afterPack: scripts/afterPack.js` and `NSLocalNetworkUsageDescription`. The hook removes `._*` AppleDouble files and ad-hoc signs **before** DMG creation; do not replace it with a post-DMG signing step. Real `CSC_LINK`/`CSC_NAME` certificates are respected.

### Verify the app and DMG signatures

```sh
app=dist/mac-arm64/OpenBlockDesktop.app
codesign -dv --verbose=4 "$app"                 # Identifier=openblock.cc.openblock-desktop
codesign --verify --deep --strict "$app"
/usr/libexec/PlistBuddy -c 'Print :NSLocalNetworkUsageDescription' "$app/Contents/Info.plist"
find "$app" -type f -name '._*'                 # expected: no output
file "$app/Contents/MacOS/OpenBlockDesktop"     # expected: arm64
"$app/Contents/tools/Python/python3" --version  # expected: Python 3.11.8 (Rosetta)
"$app/Contents/tools/Arduino/arduino-cli" version
```

Also mount the DMG and verify the packaged copy; signing only the directory does not catch resources lost during DMG creation:

```sh
mount_dir="$(mktemp -d "${TMPDIR:-/tmp}/openblock-dmg.XXXXXX")"
hdiutil attach -readonly -nobrowse -mountpoint "$mount_dir" dist/OpenBlock-Desktop_v2.6.3_mac_arm64.dmg
codesign --verify --deep --strict "$mount_dir/OpenBlockDesktop.app"
hdiutil detach "$mount_dir"
```

### Test a Finder launch

```sh
app=dist/mac-arm64/OpenBlockDesktop.app
open "$app"
lsof -nP -iTCP -sTCP:LISTEN | grep OpenBlock    # expected: 20111, 20112
```

Connect to a board from the GUI. A CLI-only test is not sufficient. If the connection fails, inspect the kernel policy result:

```sh
log show --last 5m --info --predicate 'process == "kernel" AND eventMessage CONTAINS[c] "OpenBlockDesktop" AND (eventMessage CONTAINS "8266" OR eventMessage CONTAINS[c] "NECP")'
osascript -e 'quit app "OpenBlockDesktop"'
```

Expected: `tcp connected ... ESTABLISHED` and no `reason: NECP`. `EHOSTUNREACH` plus `reason: NECP` means the bundle identity/signature or Local Network grant is wrong; do not treat it as a board/Wi-Fi failure.

## Constraints

- **Do not upgrade dependencies** (especially Electron 15 / webpack 4 / electron-builder 26) without explicit user instruction — pins are old by design; the current setup is the "recommended" one and upgrades are known-risky.
- arm64-native where possible; x64-under-Rosetta is acceptable (that is how `tools/` ships).