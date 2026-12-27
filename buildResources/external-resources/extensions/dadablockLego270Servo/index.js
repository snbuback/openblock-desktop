const dadablockLego270Servo = formatMessage => ({
    name: formatMessage({
        id: 'dadablockLego270Servo.name',
        default: 'Dadablock 270° LEGO Servo'
    }),
    extensionId: 'dadablockLego270Servo',
    version: '1.0.0',
    supportDevice: ['dadablock_microPythonEsp32'],
    author: 'Dadablock',
    iconURL: 'assets/icon.png',
    description: formatMessage({
        id: 'dadablockLego270Servo.description',
        default: 'Control a 270° LEGO servo with the Dadablock Hiwonder firmware.'
    }),
    featured: true,
    blocks: 'blocks.js',
    generator: 'generator.js',
    toolbox: 'toolbox.js',
    translations: 'translations.js',
    tags: ['actuator'],
    helpLink: 'https://wiki.openblock.cc'
});

module.exports = dadablockLego270Servo;
