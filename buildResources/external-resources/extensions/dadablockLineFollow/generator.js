/* eslint-disable func-style */
/* eslint-disable max-len */
/* eslint-disable require-jsdoc */
function registerGenerators (Blockly) {
    Blockly.Python.dadablockLineFollow_init = function (block) {
        const port = block.getFieldValue('PORT') || '1';

        Blockly.Python.imports_.hiwonderDev = 'import Hiwonder_DEV';
        Blockly.Python.variables_.linefollow4 =
            'linefollow4 = Hiwonder_DEV.DEV_LINE_FOLLOW_4' +
            `(Hiwonder_DEV.Port(${port}))`;

        return '';
    };

    Blockly.Python.dadablockLineFollow_oneStatus = function (block) {
        const num = block.getFieldValue('NUM') || '1';
        const status = block.getFieldValue('LINE') || '1';
        const masks = {
            1: 1,
            2: 2,
            3: 4,
            4: 8
        };
        const mask = masks[num] || 1;
        let code = `(linefollow4.get_result_data() & ${mask})`;

        Blockly.Python.imports_.hiwonderDev = 'import Hiwonder_DEV';

        if (String(status) === '0') {
            code += ' == 0';
        } else {
            code += ' > 0';
        }
        return [code, Blockly.Python.ORDER_ATOMIC];
    };

    Blockly.Python.dadablockLineFollow_patternStatus = function (block) {
        const pattern = Blockly.Python.valueToCode(
            block, 'VALUE', Blockly.Python.ORDER_NONE) || '0x00';

        Blockly.Python.imports_.hiwonderDev = 'import Hiwonder_DEV';
        return [
            `linefollow4.get_result_data() == ${pattern}`,
            Blockly.Python.ORDER_ATOMIC
        ];
    };

    Blockly.Python.dadablockLineFollow_readOffset = function () {
        Blockly.Python.imports_.hiwonderDev = 'import Hiwonder_DEV';
        return ['linefollow4.read_offset()', Blockly.Python.ORDER_ATOMIC];
    };

    Blockly.Python.dadablockLineFollow_setThreshold = function (block) {
        const value = Blockly.Python.valueToCode(
            block, 'VALUE', Blockly.Python.ORDER_NONE) || '6';

        Blockly.Python.imports_.hiwonderDev = 'import Hiwonder_DEV';
        return `linefollow4.set_ThresholdRatioReg(${value})\n`;
    };

    Blockly.Python.dadablockLineFollow_getThreshold = function () {
        Blockly.Python.imports_.hiwonderDev = 'import Hiwonder_DEV';
        return ['linefollow4.read_ThresholdRatioReg()', Blockly.Python.ORDER_ATOMIC];
    };

    Blockly.Python.dadablockLineFollow_readAnalog = function (block) {
        const channel = block.getFieldValue('LINE') || '1';

        Blockly.Python.imports_.hiwonderDev = 'import Hiwonder_DEV';
        return [
            `linefollow4.read_AnalogQuantity(${channel})`,
            Blockly.Python.ORDER_ATOMIC
        ];
    };

    Blockly.Python.dadablockLineFollow_pattern = function (block) {
        const bits = String(block.getFieldValue('MATRIX') || '0000')
            .padEnd(4, '0')
            .slice(0, 4);
        const reversed = bits.split('')
            .reverse()
            .join('');
        const mask = parseInt(reversed, 2)
            .toString(16)
            .padStart(2, '0');

        Blockly.Python.imports_.hiwonderDev = 'import Hiwonder_DEV';
        return [`0x${mask}`, Blockly.Python.ORDER_ATOMIC];
    };

    return Blockly;
}

exports = registerGenerators;
