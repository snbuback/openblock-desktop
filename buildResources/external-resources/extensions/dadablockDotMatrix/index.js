const dadablockDotMatrix = formatMessage => ({
    name: formatMessage({
        id: 'dadablockDotMatrix.name',
        default: 'Dadablock Dot Matrix'
    }),
    extensionId: 'dadablockDotMatrix',
    version: '1.0.0',
    supportDevice: ['dadablock_microPythonEsp32'],
    author: 'Dadablock',
    iconURL: 'assets/icon.png',
    description: formatMessage({
        id: 'dadablockDotMatrix.description',
        default: 'Control a Dadablock 16x8 dot matrix module on IO ports 5-8.'
    }),
    featured: true,
    blocks: 'blocks.js',
    generator: 'generator.js',
    toolbox: 'toolbox.js',
    translations: 'translations.js',
    tags: ['display'],
    helpLink: 'https://wiki.openblock.cc'
});

module.exports = dadablockDotMatrix;
