const dadablockLight = formatMessage => ({
    name: formatMessage({
        id: 'dadablockLight.name',
        default: 'Dadablock Light Sensor'
    }),
    extensionId: 'dadablockLight',
    version: '1.0.0',
    supportDevice: ['dadablock_microPythonEsp32'],
    author: 'Dadablock',
    iconURL: 'assets/icon.png',
    description: formatMessage({
        id: 'dadablockLight.description',
        default: 'Read a Dadablock light sensor on IO ports 5-8.'
    }),
    featured: true,
    blocks: 'blocks.js',
    generator: 'generator.js',
    toolbox: 'toolbox.js',
    translations: 'translations.js',
    tags: ['sensor'],
    helpLink: 'https://wiki.openblock.cc'
});

module.exports = dadablockLight;
