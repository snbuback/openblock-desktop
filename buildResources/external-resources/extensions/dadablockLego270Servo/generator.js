/* eslint-disable func-style */
/* eslint-disable max-len */
/* eslint-disable require-jsdoc */
function registerGenerators (Blockly) {
    Blockly.Python.dadablockLego270Servo_setAngle = function (block) {
        const servoNumber = Blockly.Python.valueToCode(block, 'SERVO', Blockly.Python.ORDER_NONE);
        const angle = Blockly.Python.valueToCode(block, 'ANGLE', Blockly.Python.ORDER_NONE);
        const time = Blockly.Python.valueToCode(block, 'TIME', Blockly.Python.ORDER_NONE);

        Blockly.Python.imports_.hiwonder = 'import Hiwonder';
        Blockly.Python.variables_.servo = 'servo = Hiwonder.Servo()';

        return `servo.set_angle(${servoNumber},${angle},${time},False,270)\n`;
    };

    Blockly.Python.dadablockLego270Servo_angleSlider = function (block) {
        const num = block.getFieldValue('NUM');
        Blockly.Python.imports_.hiwonder = 'import Hiwonder';
        return [`${num}`, Blockly.Python.ORDER_ATOMIC];
    };

    return Blockly;
}

exports = registerGenerators;
