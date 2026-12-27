/* eslint-disable func-style */
/* eslint-disable max-len */
/* eslint-disable require-jsdoc */
function registerGenerators (Blockly) {
    Blockly.Python.dadablockLegoServo_setSpeed = function (block) {
        const servoNumber = Blockly.Python.valueToCode(block, 'SERVO', Blockly.Python.ORDER_NONE);
        const speed = Blockly.Python.valueToCode(block, 'SPEED', Blockly.Python.ORDER_NONE);

        Blockly.Python.imports_.hiwonder = 'import Hiwonder';
        Blockly.Python.variables_.servo = 'servo = Hiwonder.Servo()';

        return `servo.set_speed(${servoNumber},${speed})\n`;
    };

    Blockly.Python.dadablockLegoServo_speedSlider = function (block) {
        const num = block.getFieldValue('NUM');
        Blockly.Python.imports_.hiwonder = 'import Hiwonder';
        return [`${num}`, Blockly.Python.ORDER_ATOMIC];
    };

    return Blockly;
}

exports = registerGenerators;
