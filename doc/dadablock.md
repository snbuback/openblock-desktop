# Dadablock (classic ESP32 MicroPython)

Dadablock is a separate board entry cloned from **ESP32 (MicroPython)**, not
from ESP32-S3. Its device ID is `dadablock_microPythonEsp32`; it inherits the
classic ESP32 WebREPL connection and upload behavior.

## Firmware prerequisite

The board must already contain the Hiwonder `Hiwonder` and `Hiwonder_DEV`
MicroPython modules. The Dadablock extensions do not upload replacement
libraries. Generated programs explicitly import every module they use.

The extensions use the Hiwonder logical ports:

- **1–4:** I2C devices (WonderLLM, ultrasonic, temperature/humidity, line
  follower).
- **5–8:** IO devices (dot matrix, fan, light sensor).

Ultrasonic blocks use `Hiwonder_DEV.DEV_SONAR.getDistance()`. The 360° and
270° servo blocks use `Hiwonder.Servo.set_speed()` and
`Hiwonder.Servo.set_angle(..., False, 270)` respectively; they do not use the
unavailable `PWMServo` API.

## Install the custom resources

`npm run fetch:exts` downloads the standard resources and then overlays the
tracked Dadablock files automatically. To update an existing resource directory
without downloading again, run:

```sh
npm run resources:overlay
```

The source files live in `buildResources/external-resources/`; the generated
runtime copy is in the ignored `external-resources/` directory.

Select **Dadablock**, open the extension library in upload mode, and enable the
required components. The ten extensions contain 55 blocks in total. These new
extensions generate code for upload; they do not add realtime implementations.

## Tests

```sh
npm run test:dadablock
```

The syntax checks require `python3` on your PATH. The test suite checks the device descriptor and resource assembly, verifies
that every toolbox block and custom shadow has a generator and a test case,
executes every block's initialization, checks dropdown labels and matrix-field
construction, executes all generators, checks expected imports and firmware API
calls, and parses every generated program with Python's `ast.parse`. It covers
all 55 primary blocks plus the custom slider, matrix, and line-pattern shadows.
`npm test` runs these tests after ESLint.
