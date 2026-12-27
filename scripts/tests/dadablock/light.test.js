module.exports = [
    {
        name: 'light reporter uses the K12 light API',
        extension: 'dadablockLight',
        block: 'dadablockLight_read',
        fields: {PORT: '6'},
        expect: [
            'import Hiwonder_DEV',
            'light_6 = Hiwonder_DEV.DEV_LIGHT(Hiwonder_DEV.Port(6))',
            'result = (light_6.read_value())'
        ],
        notExpect: ['Hiwonder_ADC', 'Hiwonder.Port', 'light_6.read()']
    }
];
