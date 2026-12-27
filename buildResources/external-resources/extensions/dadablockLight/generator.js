/* eslint-disable func-style */
/* eslint-disable max-len */
/* eslint-disable require-jsdoc */
function registerGenerators (Blockly) {
    Blockly.Python.dadablockLight_read = function (block) {
        const port = block.getFieldValue('PORT');
        const name = `light_${port}`;

        Blockly.Python.imports_.hiwonderDev = 'import Hiwonder_DEV';
        Blockly.Python.variables_[name] =
            `${name} = Hiwonder_DEV.DEV_LIGHT(Hiwonder_DEV.Port(${port}))`;

        return [`${name}.read_value()`, Blockly.Python.ORDER_ATOMIC];
    };

    return Blockly;
}

exports = registerGenerators;
