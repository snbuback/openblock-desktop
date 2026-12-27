const FORBIDDEN_APIS = ['PWMServo', 'setPositionWithTime'];

module.exports = [
    {
        name: 'command initializes the shared servo and sets the default positive speed',
        extension: 'dadablockLegoServo',
        block: 'dadablockLegoServo_setSpeed',
        fields: {},
        values: {SERVO: '1', SPEED: '50'},
        expect: [
            'import Hiwonder',
            'servo = Hiwonder.Servo()',
            'servo.set_speed(1,50)'
        ],
        notExpect: FORBIDDEN_APIS
    },
    {
        name: 'command accepts servo six and the negative speed boundary',
        extension: 'dadablockLegoServo',
        block: 'dadablockLegoServo_setSpeed',
        fields: {},
        values: {SERVO: '6', SPEED: '-100'},
        expect: [
            'import Hiwonder',
            'servo = Hiwonder.Servo()',
            'servo.set_speed(6,-100)'
        ],
        notExpect: FORBIDDEN_APIS
    },
    {
        name: 'command accepts the positive speed boundary',
        extension: 'dadablockLegoServo',
        block: 'dadablockLegoServo_setSpeed',
        fields: {},
        values: {SERVO: '1', SPEED: '100'},
        expect: [
            'import Hiwonder',
            'servo = Hiwonder.Servo()',
            'servo.set_speed(1,100)'
        ],
        notExpect: FORBIDDEN_APIS
    },
    {
        name: 'command preserves raw Python expressions for every numeric input',
        extension: 'dadablockLegoServo',
        block: 'dadablockLegoServo_setSpeed',
        fields: {},
        values: {SERVO: '1 + 1', SPEED: '0 - 100'},
        expect: [
            'import Hiwonder',
            'servo = Hiwonder.Servo()',
            'servo.set_speed(1 + 1,0 - 100)'
        ],
        notExpect: FORBIDDEN_APIS
    },
    {
        name: 'speed slider emits the negative boundary as a numeric literal',
        extension: 'dadablockLegoServo',
        block: 'dadablockLegoServo_speedSlider',
        fields: {NUM: -100},
        values: {},
        expect: ['import Hiwonder', 'result = (-100)'],
        notExpect: FORBIDDEN_APIS
    },
    {
        name: 'speed slider emits zero as a numeric literal',
        extension: 'dadablockLegoServo',
        block: 'dadablockLegoServo_speedSlider',
        fields: {NUM: 0},
        values: {},
        expect: ['import Hiwonder', 'result = (0)'],
        notExpect: FORBIDDEN_APIS
    },
    {
        name: 'speed slider emits the default as a numeric literal',
        extension: 'dadablockLegoServo',
        block: 'dadablockLegoServo_speedSlider',
        fields: {NUM: 50},
        values: {},
        expect: ['import Hiwonder', 'result = (50)'],
        notExpect: FORBIDDEN_APIS
    },
    {
        name: 'speed slider emits the positive boundary as a numeric literal',
        extension: 'dadablockLegoServo',
        block: 'dadablockLegoServo_speedSlider',
        fields: {NUM: 100},
        values: {},
        expect: ['import Hiwonder', 'result = (100)'],
        notExpect: FORBIDDEN_APIS
    }
];
