const dadablockFan = formatMessage => ({
    name: formatMessage({
        id: 'dadablockFan.name',
        default: 'Dadablock Fan'
    }),
    extensionId: 'dadablockFan',
    version: '1.0.0',
    supportDevice: ['dadablock_microPythonEsp32'],
    author: 'Dadablock',
    iconURL: 'assets/icon.png',
    description: formatMessage({
        id: 'dadablockFan.description',
        default: 'Control a Dadablock black fan module on IO ports 5-8.'
    }),
    featured: true,
    blocks: 'blocks.js',
    generator: 'generator.js',
    toolbox: 'toolbox.js',
    translations: 'translations.js',
    tags: ['actuator'],
    helpLink: 'https://wiki.openblock.cc'
});

module.exports = dadablockFan;
