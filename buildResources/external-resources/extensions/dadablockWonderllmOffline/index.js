const dadablockWonderllmOffline = formatMessage => ({
    name: formatMessage({
        id: 'dadablockWonderllmOffline.name',
        default: 'WonderLLM Offline'
    }),
    extensionId: 'dadablockWonderllmOffline',
    version: '1.0.0',
    supportDevice: ['dadablock_microPythonEsp32'],
    author: 'OpenBlock',
    iconURL: 'assets/icon.png',
    description: formatMessage({
        id: 'dadablockWonderllmOffline.description',
        default: 'Offline voice, face, and color recognition with the WonderLLM module.'
    }),
    featured: true,
    blocks: 'blocks.js',
    generator: 'generator.js',
    toolbox: 'toolbox.js',
    translations: 'translations.js',
    tags: ['sensor'],
    helpLink: 'https://wiki.openblock.cc'
});

module.exports = dadablockWonderllmOffline;
