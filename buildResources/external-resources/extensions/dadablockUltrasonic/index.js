const dadablockUltrasonic = formatMessage => ({
    name: formatMessage({
        id: 'dadablockUltrasonic.name',
        default: 'Dadablock Ultrasonic Sensor'
    }),
    extensionId: 'dadablockUltrasonic',
    version: '1.0.0',
    supportDevice: ['dadablock_microPythonEsp32'],
    author: 'Dadablock',
    iconURL: 'assets/icon.png',
    description: formatMessage({
        id: 'dadablockUltrasonic.description',
        default: 'Measure distance with a Dadablock I2C ultrasonic sensor on ports 1-4.'
    }),
    featured: true,
    blocks: 'blocks.js',
    generator: 'generator.js',
    toolbox: 'toolbox.js',
    translations: 'translations.js',
    tags: ['sensor'],
    helpLink: 'https://wiki.openblock.cc'
});

module.exports = dadablockUltrasonic;
