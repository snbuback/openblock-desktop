/* eslint-disable func-style */
/* eslint-disable max-len */
/* eslint-disable require-jsdoc */
function registerGenerators (Blockly) {
    const emptyBytes = Array(16).fill('0x0');
    const emptyMatrix = `(${emptyBytes.join(',')})`;

    Blockly.Python.dadablockDotMatrix_init = function (block) {
        const port = block.getFieldValue('PORT') || '5';

        Blockly.Python.imports_.hiwonderDev = 'import Hiwonder_DEV';
        Blockly.Python.variables_.tm =
            `tm = Hiwonder_DEV.DEV_LEDMatrix(Hiwonder_DEV.Port(${port}))`;

        return '';
    };

    Blockly.Python.dadablockDotMatrix_setBrightness = function (block) {
        const brightness = Blockly.Python.valueToCode(
            block, 'BRIGHT', Blockly.Python.ORDER_NONE) || '8';

        Blockly.Python.imports_.hiwonderDev = 'import Hiwonder_DEV';
        return `tm.setBrightness(${brightness})\n`;
    };

    Blockly.Python.dadablockDotMatrix_showNumber = function (block) {
        const data = Blockly.Python.valueToCode(
            block, 'DATA', Blockly.Python.ORDER_NONE) || '0';

        Blockly.Python.imports_.hiwonderDev = 'import Hiwonder_DEV';
        return `tm.showNum(${data})\n`;
    };

    Blockly.Python.dadablockDotMatrix_showString = function (block) {
        const x = Blockly.Python.valueToCode(
            block, 'XPOS', Blockly.Python.ORDER_NONE) || '0';
        const y = Blockly.Python.valueToCode(
            block, 'YPOS', Blockly.Python.ORDER_NONE) || '0';
        const text = Blockly.Python.valueToCode(
            block, 'STR', Blockly.Python.ORDER_NONE) || '"Hi"';

        Blockly.Python.imports_.hiwonderDev = 'import Hiwonder_DEV';
        return `tm.drawStr(${x},${y},${text})\n`;
    };

    Blockly.Python.dadablockDotMatrix_scrollString = function (block) {
        const x = Blockly.Python.valueToCode(
            block, 'XPOS', Blockly.Python.ORDER_NONE) || '0';
        const y = Blockly.Python.valueToCode(
            block, 'YPOS', Blockly.Python.ORDER_NONE) || '0';
        const text = Blockly.Python.valueToCode(
            block, 'STR', Blockly.Python.ORDER_NONE) || '"Hi"';

        Blockly.Python.imports_.hiwonderDev = 'import Hiwonder_DEV';
        return `tm.drawStr(${x},${y},${text},True)\n`;
    };

    Blockly.Python.dadablockDotMatrix_setPixel = function (block) {
        const x = Blockly.Python.valueToCode(
            block, 'XPOS', Blockly.Python.ORDER_NONE) || '0';
        const y = Blockly.Python.valueToCode(
            block, 'YPOS', Blockly.Python.ORDER_NONE) || '0';
        const status = block.getFieldValue('LEDSTATUS') || '1';

        Blockly.Python.imports_.hiwonderDev = 'import Hiwonder_DEV';
        return `tm.setLedOnOff(${x},${y},${status})\n`;
    };

    Blockly.Python.dadablockDotMatrix_drawMatrix = function (block) {
        const matrix = Blockly.Python.valueToCode(
            block, 'MATRIX', Blockly.Python.ORDER_NONE) || emptyMatrix;

        Blockly.Python.imports_.hiwonderDev = 'import Hiwonder_DEV';
        return `tm.drawBitMap(${matrix})\n`;
    };

    Blockly.Python.dadablockDotMatrix_brightnessSlider = function (block) {
        const num = block.getFieldValue('NUM');

        Blockly.Python.imports_.hiwonderDev = 'import Hiwonder_DEV';
        return [`${num}`, Blockly.Python.ORDER_ATOMIC];
    };

    Blockly.Python.dadablockDotMatrix_matrix = function (block) {
        const matrix = String(block.getFieldValue('MATRIX') || '')
            .padEnd(128, '0')
            .slice(0, 128);
        const bytes = [];

        Blockly.Python.imports_.hiwonderDev = 'import Hiwonder_DEV';

        for (let column = 0; column < 16; column++) {
            let value = 0;
            let index = column;
            for (let row = 0; row < 8; row++) {
                if (matrix[index] === '1') {
                    value += (1 << row);
                }
                index += 16;
            }
            bytes.push(`0x${value.toString(16)}`);
        }

        return [`(${bytes.join(',')})`, Blockly.Python.ORDER_ATOMIC];
    };

    return Blockly;
}

exports = registerGenerators;
