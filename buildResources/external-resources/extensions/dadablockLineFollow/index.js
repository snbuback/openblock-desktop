const dadablockLineFollow = formatMessage => ({
    name: formatMessage({
        id: 'dadablockLineFollow.name',
        default: 'Dadablock 4-Channel Line Follower'
    }),
    extensionId: 'dadablockLineFollow',
    version: '1.0.0',
    supportDevice: ['dadablock_microPythonEsp32'],
    author: 'Dadablock',
    iconURL: 'assets/icon.png',
    description: formatMessage({
        id: 'dadablockLineFollow.description',
        default: 'Read a Dadablock four-channel line follower on I2C ports 1-4.'
    }),
    featured: true,
    blocks: 'blocks.js',
    generator: 'generator.js',
    toolbox: 'toolbox.js',
    translations: 'translations.js',
    tags: ['sensor'],
    helpLink: 'https://wiki.openblock.cc'
});

module.exports = dadablockLineFollow;
