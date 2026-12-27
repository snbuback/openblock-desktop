/* eslint-disable func-style */
/* eslint-disable max-len */
/* eslint-disable require-jsdoc */
function registerGenerators (Blockly) {
    Blockly.Python.dadablockFan_setSpeed = function (block) {
        const port = block.getFieldValue('PORT');
        const name = `fan_${port}`;
        const speed = Blockly.Python.valueToCode(block, 'SPEED', Blockly.Python.ORDER_NONE);

        Blockly.Python.imports_.hiwonderDev = 'import Hiwonder_DEV';
        Blockly.Python.variables_[name] =
            `${name} = Hiwonder_DEV.DEV_FAN(Hiwonder_DEV.Port(${port}))`;

        return `${name}.set_speed(${speed})\n`;
    };

    Blockly.Python.dadablockFan_speedSlider = function (block) {
        const num = block.getFieldValue('NUM');
        Blockly.Python.imports_.hiwonderDev = 'import Hiwonder_DEV';
        return [`${num}`, Blockly.Python.ORDER_ATOMIC];
    };

    return Blockly;
}

exports = registerGenerators;
