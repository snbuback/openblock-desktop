/* eslint-disable func-style */
/* eslint-disable max-len */
/* eslint-disable require-jsdoc */
function registerGenerators (Blockly) {
    Blockly.Python.dadablockTempHumi_read = function (block) {
        const port = block.getFieldValue('IICPORT');
        const selection = String(block.getFieldValue('TEMPHUMI'));
        const index = selection === '1' ? 1 : 0;

        Blockly.Python.imports_.hiwonderDev = 'import Hiwonder_DEV';
        Blockly.Python.variables_.tmphumi =
            `tmphumi = Hiwonder_DEV.DEV_TH(Hiwonder_DEV.Port(${port}))`;

        return [`tmphumi.read_Temp_Humi()[${index}]`, Blockly.Python.ORDER_ATOMIC];
    };

    return Blockly;
}

exports = registerGenerators;
