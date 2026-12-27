/* eslint-disable func-style */
/* eslint-disable max-len */
/* eslint-disable require-jsdoc */
function registerGenerators (Blockly) {
    Blockly.Python.dadablockUltrasonic_distance = function (block) {
        const port = block.getFieldValue('PORT');
        const name = `i2csonar_${port}`;

        Blockly.Python.imports_.hiwonderDev = 'import Hiwonder_DEV';
        Blockly.Python.variables_[name] =
            `${name} = Hiwonder_DEV.DEV_SONAR(Hiwonder_DEV.Port(${port}))`;

        return [`${name}.getDistance()`, Blockly.Python.ORDER_ATOMIC];
    };

    return Blockly;
}

exports = registerGenerators;
