const dadablockLegoServo = formatMessage => ({
    name: formatMessage({
        id: 'dadablockLegoServo.name',
        default: 'Dadablock 360° LEGO Servo'
    }),
    extensionId: 'dadablockLegoServo',
    version: '1.0.0',
    supportDevice: ['dadablock_microPythonEsp32'],
    author: 'Dadablock',
    iconURL: 'assets/icon.png',
    description: formatMessage({
        id: 'dadablockLegoServo.description',
        default: 'Control a 360° LEGO servo motor with the Dadablock Hiwonder firmware.'
    }),
    featured: true,
    blocks: 'blocks.js',
    generator: 'generator.js',
    toolbox: 'toolbox.js',
    translations: 'translations.js',
    tags: ['actuator'],
    helpLink: 'https://wiki.openblock.cc'
});

module.exports = dadablockLegoServo;
