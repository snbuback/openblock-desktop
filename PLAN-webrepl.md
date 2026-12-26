# Plan: WebREPL (WiFi) support for OpenBlock Desktop

Status: implemented (connection and upload verified on real hardware; realtime hardware verification pending)
Scope decided with user: **fork pins** · **full parity with serial** · **ESP32 / ESP32-S3 first** · **manual entry + remembered connection**
Baseline: OpenBlock Desktop v2.6.3

Implementation state:
- Forks on `snbuback/{openblock-link,openblock-vm,openblock-gui,openblock-blocks}` branch `webrepl-v2.6.3`
  (GUI/VM/block pins use exact commits for reproducibility).
- Mock protocol + session + REPL-idle tests pass in the link fork; readable and compressed
  generator tests pass in the blocks fork; desktop lint passes (pre-existing `TODO` warnings only).
- This repo is pinned to the forks; arm64 app and DMG built and smoke-tested
  (ports 20111/20112, WebREPL UI + route present in the bundle).
- Real hardware: connection and live console verified on ESP32 and ESP32-S3;
  `main.py` upload, soft reset, reconnect, and generated program execution verified on ESP32.
- Upload reliability: fixed the REPL-output/binary-protocol race by waiting for a friendly
  prompt and 1.5 seconds without output before file transfer.
- Code generation: fixed top-level MicroPython indentation in both readable and compressed generators.
- macOS Finder/Launch Services: added `NSLocalNetworkUsageDescription` and ad-hoc signing as
  `openblock.cc.openblock-desktop` before DMG creation. App and mounted DMG pass
  `codesign --verify --deep --strict`; Finder connection reaches `ESTABLISHED` without `NECP` drops.
- Remaining: realtime `execLive` hardware verification on ESP32 / ESP32-S3.

## Goal

Add the ability to connect to devices remotely over WiFi using the MicroPython
WebREPL protocol (https://github.com/micropython/webrepl), as an **additional
transport alongside serial**. Serial upload/realtime stays fully available and
unmodified. First target devices: ESP32 / ESP32-S3 running MicroPython
(micro:bit is out of scope — it has no WebREPL).

## Current architecture (v2.6.3)

```
openblock-gui (renderer; pinned GitHub branch openblock-desktop-v2.6.3)
   └─ openblock-vm/src/io/serialport.js          JSON-RPC client
        └─ ws://127.0.0.1:20111/openblock/serialport
             └─ openblock-link (in-process in Electron main; npm pin)
                  src/index.js                    ROUTERS: /openblock/serialport|ble|bt
                  src/session/serialport.js       SerialportSession
                  src/upload/arduino.js           arduino-cli compile → esptool/avrdude
                  src/upload/microbit.js          bundled Python3 + uflash
```

- RPC surface: `discover`, `connect`, `disconnect`, `updateBaudrate`, `read`,
  `write`, `upload`, `uploadFirmware`, `abortUpload`; server pushes
  `didDiscoverPeripheral`, `connectError`, `peripheralUnplug`, `onMessage`
  (base64), `uploadStdout`, `setUploadAbortEnabled`, `uploadError`,
  `uploadSuccess`.
- Link server listens on 20111 (link) + 20112 (resource).
- `ws@^7.1.1` is already an openblock-link dependency → WebREPL client needs
  **no new dependencies anywhere**.
- Renderer compiles `openblock-gui/src` via deep imports; `openblock-vm`
  resolves via `browser: ./src/index.js` → forks need source changes only,
  no prebuilt dists.
- `DeviceType.microPython` already exists in gui `src/lib/device.js`;
  MicroPython firmwares already ship in `firmwares/microPython/`.

## Strategy — fork pins

Three forks branched from the exact pinned revisions, then re-pinned in this
repo's `package.json`:

| Repo | Current pin | New pin |
|---|---|---|
| openblock-link | `^0.2.0-prerelease.20250608112023` (npm) | `github:<you>/openblock-link#webrepl-v2.6.3` |
| openblock-vm | `^0.2.0-prerelease.20250609145235` (pinned inside openblock-gui) | `github:<you>/openblock-vm#webrepl-v2.6.3` |
| openblock-gui | `github:openblockcc/openblock-gui#openblock-desktop-v2.6.3` | `github:<you>/openblock-gui#webrepl-v2.6.3` |

No dependency upgrades (AGENTS.md constraint: Electron 15 / webpack 4 /
electron-builder 26 pins stay). The GUI fork's `package.json` pins the vm fork
branch.

## 1. openblock-link fork — transport + uploader (core work)

### `src/lib/webrepl.js` (new) — Node port of upstream `webrepl_cli.py` on `ws`

- **Login**: read frames until `"Password: "` (text), then send
  `password + "\r"` as a **binary frame** (`0x82`, matching upstream default).
- **Frame demux (critical)**: text frames = REPL output → forward to GUI
  console via `onMessage` (base64, same as serial); binary frames = protocol
  responses → pending-response queue. While awaiting a binary response, skip
  text frames (upstream `read()` loop behavior).
- **File ops** with `WEBREPL_REQ_S = "<2sBBQLH64s"` (82-byte header):
  - **PUT** (`WEBREPL_PUT_FILE = 1`): send header **split as `rec[:10]` +
    `rec[10:]`** (server reads two frames), await 4-byte `"WB"+code` response,
    stream payload in ≤1024-byte binary frames, await final `"WB"+code`.
  - **GET_VER** (`WEBREPL_GET_VER = 3`): 3-byte version probe → connect
    sanity check.
- **REPL**: keystrokes as text frames (`0x81`); `\x03` = interrupt,
  `\x04` = soft reset.
- **Socket close/error** → unplug handling (parity with serial unplug timer).
- Password never logged.

### `src/session/webrepl.js` (new) — `WebreplSession extends Session`

Same JSON-RPC surface as `SerialportSession` so VM/GUI integration mirrors
serial 1:1:

- `connect {peripheralId: "host:port", peripheralConfig: {password}}` →
  ws connect → login → GET_VER; on socket close/error → `peripheralUnplug`.
- `read` / `write` / `disconnect` / `pingMe` / `abortUpload`.
- `updateBaudrate` → resolved no-op (no serial line).
- `discover` → completes immediately (WebREPL has no scan protocol).
- `upload` with new `config.type: 'microPython'`:
  `\x03` interrupt → PUT `main.py` (progress → `uploadStdout`) → `\x04`
  soft reset → stream boot output → `uploadSuccess {aborted}` /
  `uploadError`.

### `src/index.js`

Add `'/openblock/webrepl': require('./session/webrepl')` to `ROUTERS`.

**Untouched:** `/openblock/serialport` route, `SerialportSession`,
`upload/arduino.js`, `upload/microbit.js` — serial stays fully available.

## 2. openblock-vm fork — client side

- `src/util/scratch-link-websocket.js`: add `WEBREPL` case →
  `ws://127.0.0.1:20111/openblock/webrepl`.
- `src/io/webrepl.js` (new): mirrors `io/serialport.js` —
  discover/connect/read/write/upload/abortUpload + all push events
  (`didDiscoverPeripheral`, `peripheralUnplug`, `upload*`); host/port/password
  flow through `connectPeripheral`.
- `src/devices/microPythonEsp32/` (+ S3 variant): MicroPython device
  peripherals using the webrepl IO.
- `src/extension-support/extension-manager.js`: register in `builtinDevices`.

## 3. openblock-gui fork — UI

- Device entries `microPythonEsp32` / `microPythonEsp32S3`:
  `serialportRequired: false`, new `webreplRequired: true`,
  `programMode: ['upload', 'realtime']`.
- Connection modal: new "connect over WiFi" step — host, port (default
  **8266**), password fields; error states for auth failure / timeout /
  unreachable; connecting message.
- Hardware console + upload-progress modal reused unchanged (driven by
  `onMessage` / `uploadStdout` / `uploadSuccess`).
- **Manual + remembered**: persist last successful host/port (+ password
  behind a "remember" checkbox) in `localStorage` — no new deps. Document
  plaintext-over-WS caveat in UI copy (LAN only).
- i18n strings + translations.

## 4. openblock-desktop (this repo)

- `package.json`: `openblock-link` → fork, `openblock-gui` → fork branch;
  regen lockfile (`npm ci`).
- No other functional changes expected (packaging, Node 16/Electron 15,
  unsigned mac build unaffected).
- Optional doc note: device provisioning — ESP32 running MicroPython from
  `firmwares/microPython/` with `webrepl.start()` in `boot.py`; can be
  pre-configured when flashing over serial → "flash once over USB, then WiFi
  forever".

## Protocol reference (from upstream webrepl_cli.py)

```
WEBREPL_REQ_S     = "<2sBBQLH64s"     # 82-byte request header
WEBREPL_PUT_FILE  = 1
WEBREPL_GET_FILE  = 2
WEBREPL_GET_VER   = 3
WEBREPL_FRAME_TXT = 0x81
WEBREPL_FRAME_BIN = 0x82
default port      = 8266
login             : read text until "Password: ", send password + "\r"
put_file          : header split rec[:10] + rec[10:]; resp "WB"+code (4B);
                    payload in ≤1024B binary frames; final "WB"+code
get_ver           : 3-byte version response
```

## Test plan

- **Mock WebREPL server** (Node `ws` server implementing the protocol subset)
  in the link fork for fast protocol/framing tests.
- **Real hardware**: ESP32 + ESP32-S3 on bundled MicroPython firmware —
  connect; auth-fail path; console echo; upload `main.py` + soft reset +
  boot output in console; unplug detection (kill WiFi); abort mid-transfer;
  **serial end-to-end run (Arduino device) to prove no regression**.
- Each fork: own eslint (`eslint-config-scratch`).
- This repo: `npm run test:lint`; arm64 pipeline per AGENTS.md
  (`npm run compile` → `fetch:all` → `scripts/fix-tools-python-libintl.sh` →
  `npm run doBuild -- --mode=dist`), Node 16 (`nvm use 16.20.2`).

## Risks / gotchas

- Header **must** be sent split as `rec[:10]` + `rec[10:]` — server reads two
  frames (upstream quirk).
- Login password goes as a binary frame, not text.
- Text frames must be skipped while awaiting binary protocol responses.
- WS is unencrypted → password plaintext on the wire; LAN-only, never log it.
- WebREPL must be enabled on-device (`webrepl.start()` in `boot.py`).
- micro:bit has no WebREPL — out of scope.

## Sequence

1. openblock-link fork (protocol lib + session + route)
2. openblock-vm fork (socket type + IO + device peripherals)
3. openblock-gui fork (device entries + connection modal + i18n)
4. openblock-desktop pin bump + lockfile regen
5. Hardware verification
6. Packaging (arm64 dmg) + docs