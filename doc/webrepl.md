# WebREPL (WiFi) connection

OpenBlock Desktop can program ESP32 and ESP32-S3 boards running MicroPython
over WiFi using MicroPython's WebREPL protocol. Serial uploads for the
existing Arduino and micro:bit devices are unchanged.

## Provision the board once over USB

1. Flash a MicroPython firmware from `firmwares/microPython/`
   (`ESP32_GENERIC-*.bin` or `ESP32_GENERIC_S3-*.bin`) with your usual
   flashing tool.
2. Open the board's REPL over USB and run `import webrepl_setup` to set a
   password, or create `webrepl_cfg.py` with `PASS = 'your-password'`.
3. Make the board join your WiFi network and start WebREPL at boot. A
   minimal `boot.py` looks like this:

   ```python
   import network
   import time
   import webrepl

   wlan = network.WLAN(network.STA_IF)
   wlan.active(True)
   if not wlan.isconnected():
       wlan.connect('your-ssid', 'your-wifi-password')
       for _ in range(50):
           if wlan.isconnected():
               break
           time.sleep_ms(200)
   webrepl.start(password='your-webrepl-password')
   ```

4. Note the IP address printed by `wlan.ifconfig()[0]` (or shown by your
   router). WebREPL listens on TCP port **8266** by default.

After this, the board can be programmed without a USB cable. Serial is still
the recovery path if WiFi settings change or the board stops booting.

## Connect from OpenBlock Desktop

1. Add the **ESP32 (MicroPython)** or **ESP32-S3 (MicroPython)** device.
2. In the connection dialog enter the board's IP address or host name, the
   WebREPL port (default `8266`) and the WebREPL password.
3. Optionally tick **Remember the password on this computer**. The address
   and port are remembered after a successful connection; the password is
   only stored in `localStorage` when this box is checked.

Upload writes the generated program to `main.py` and soft-resets the board.
Realtime mode executes blocks through the board's raw REPL.

## Security

WebREPL uses unencrypted WebSockets. The password and all console traffic are
sent in plain text on the network, so only use this on a trusted local
network. Do not expose port 8266 to the internet.
