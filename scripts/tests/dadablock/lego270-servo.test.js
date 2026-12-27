const FORBIDDEN_APIS = ['PWMServo', 'setPositionWithTime'];

module.exports = [
    {
        name: 'command initializes the shared servo and sets the default angle and time',
        extension: 'dadablockLego270Servo',
        block: 'dadablockLego270Servo_setAngle',
        fields: {},
        values: {SERVO: '1', ANGLE: '135', TIME: '100'},
        expect: [
            'import Hiwonder',
            'servo = Hiwonder.Servo()',
            'servo.set_angle(1,135,100,False,270)'
        ],
        notExpect: FORBIDDEN_APIS
    },
    {
        name: 'command accepts the lower angle boundary',
        extension: 'dadablockLego270Servo',
        block: 'dadablockLego270Servo_setAngle',
        fields: {},
        values: {SERVO: '1', ANGLE: '0', TIME: '100'},
        expect: [
            'import Hiwonder',
            'servo = Hiwonder.Servo()',
            'servo.set_angle(1,0,100,False,270)'
        ],
        notExpect: FORBIDDEN_APIS
    },
    {
        name: 'command accepts servo six and the upper angle boundary',
        extension: 'dadablockLego270Servo',
        block: 'dadablockLego270Servo_setAngle',
        fields: {},
        values: {SERVO: '6', ANGLE: '270', TIME: '250'},
        expect: [
            'import Hiwonder',
            'servo = Hiwonder.Servo()',
            'servo.set_angle(6,270,250,False,270)'
        ],
        notExpect: FORBIDDEN_APIS
    },
    {
        name: 'command preserves raw Python expressions for every numeric input',
        extension: 'dadablockLego270Servo',
        block: 'dadablockLego270Servo_setAngle',
        fields: {},
        values: {SERVO: '2 + 1', ANGLE: '100 + 35', TIME: '50 * 2'},
        expect: [
            'import Hiwonder',
            'servo = Hiwonder.Servo()',
            'servo.set_angle(2 + 1,100 + 35,50 * 2,False,270)'
        ],
        notExpect: FORBIDDEN_APIS
    },
    {
        name: 'command preserves a zero duration',
        extension: 'dadablockLego270Servo',
        block: 'dadablockLego270Servo_setAngle',
        fields: {},
        values: {SERVO: '3', ANGLE: '135', TIME: '0'},
        expect: [
            'import Hiwonder',
            'servo = Hiwonder.Servo()',
            'servo.set_angle(3,135,0,False,270)'
        ],
        notExpect: FORBIDDEN_APIS
    },
    {
        name: 'angle slider emits the lower boundary as a numeric literal',
        extension: 'dadablockLego270Servo',
        block: 'dadablockLego270Servo_angleSlider',
        fields: {NUM: 0},
        values: {},
        expect: ['import Hiwonder', 'result = (0)'],
        notExpect: FORBIDDEN_APIS
    },
    {
        name: 'angle slider emits the default as a numeric literal',
        extension: 'dadablockLego270Servo',
        block: 'dadablockLego270Servo_angleSlider',
        fields: {NUM: 135},
        values: {},
        expect: ['import Hiwonder', 'result = (135)'],
        notExpect: FORBIDDEN_APIS
    },
    {
        name: 'angle slider emits the upper boundary as a numeric literal',
        extension: 'dadablockLego270Servo',
        block: 'dadablockLego270Servo_angleSlider',
        fields: {NUM: 270},
        values: {},
        expect: ['import Hiwonder', 'result = (270)'],
        notExpect: FORBIDDEN_APIS
    }
];
