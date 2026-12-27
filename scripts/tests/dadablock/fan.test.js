module.exports = [
    {
        name: 'set speed uses the K12 fan API and value input',
        extension: 'dadablockFan',
        block: 'dadablockFan_setSpeed',
        fields: {PORT: '5'},
        values: {SPEED: '-40'},
        expect: [
            'import Hiwonder_DEV',
            'fan_5 = Hiwonder_DEV.DEV_FAN(Hiwonder_DEV.Port(5))',
            'fan_5.set_speed(-40)'
        ],
        notExpect: ['Hiwonder_Fan', 'Hiwonder.Port', 'PWMServo']
    },
    {
        name: 'speed slider emits a signed numeric expression',
        extension: 'dadablockFan',
        block: 'dadablockFan_speedSlider',
        fields: {NUM: -100},
        expect: [
            'import Hiwonder_DEV',
            'result = (-100)'
        ],
        notExpect: ['DEV_FAN', 'set_speed', 'PWMServo']
    }
];
