module.exports = [
    {
        name: 'distance reporter uses the firmware I2C sonar API only',
        extension: 'dadablockUltrasonic',
        block: 'dadablockUltrasonic_distance',
        fields: {PORT: '2'},
        expect: [
            'import Hiwonder_DEV',
            'i2csonar_2 = Hiwonder_DEV.DEV_SONAR(Hiwonder_DEV.Port(2))',
            'result = (i2csonar_2.getDistance())'
        ],
        notExpect: [
            'Hiwonder.Sonar',
            'Hiwonder.Port',
            'i2csonar_2.read()',
            'setLED',
            'setLed',
            'PWMServo'
        ]
    }
];
