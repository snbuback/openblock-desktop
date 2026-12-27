const dadablockWonderllm = formatMessage => ({
    name: formatMessage({
        id: 'dadablockWonderllm.name',
        default: 'WonderLLM'
    }),
    extensionId: 'dadablockWonderllm',
    version: '1.0.0',
    supportDevice: ['dadablock_microPythonEsp32'],
    author: 'OpenBlock',
    iconURL: 'assets/icon.png',
    description: formatMessage({
        id: 'dadablockWonderllm.description',
        default: 'Online voice, vision, and MCP tools with the WonderLLM module.'
    }),
    featured: true,
    blocks: 'blocks.js',
    generator: 'generator.js',
    toolbox: 'toolbox.js',
    translations: 'translations.js',
    tags: ['sensor'],
    helpLink: 'https://wiki.openblock.cc'
});

module.exports = dadablockWonderllm;
