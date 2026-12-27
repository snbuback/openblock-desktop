const dadablock = () => ({
    name: 'Dadablock',
    deviceId: 'dadablock_microPythonEsp32',
    description: 'Program the Dadablock classic ESP32 controller with MicroPython over WiFi using WebREPL.',
    iconURL: 'assets/esp32.png',
    connectionIconURL: 'assets/esp32-illustration.svg',
    connectionSmallIconURL: 'assets/esp32-small.svg',
    featured: true,
    deviceExtensionsCompatible: 'microPythonEsp32',
    tags: ['microPython']
});

module.exports = dadablock;
