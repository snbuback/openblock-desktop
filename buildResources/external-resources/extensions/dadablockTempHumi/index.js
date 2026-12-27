const dadablockTempHumi = formatMessage => ({
    name: formatMessage({
        id: 'dadablockTempHumi.name',
        default: 'Dadablock Temperature and Humidity'
    }),
    extensionId: 'dadablockTempHumi',
    version: '1.0.0',
    supportDevice: ['dadablock_microPythonEsp32'],
    author: 'Dadablock',
    iconURL: 'assets/icon.png',
    description: formatMessage({
        id: 'dadablockTempHumi.description',
        default: 'Read temperature or humidity from a Dadablock I2C sensor on ports 1-4.'
    }),
    featured: true,
    blocks: 'blocks.js',
    generator: 'generator.js',
    toolbox: 'toolbox.js',
    translations: 'translations.js',
    tags: ['sensor'],
    helpLink: 'https://wiki.openblock.cc'
});

module.exports = dadablockTempHumi;
