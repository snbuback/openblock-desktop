/* eslint-disable func-style */
/* eslint-disable max-len */
/* eslint-disable require-jsdoc */
function registerGenerators (Blockly) {
    const Python = Blockly.Python;
    const objectName = 'Wonder_LLM_OFFLINE';

    const ensureImports = () => {
        Python.imports_.dadablockWonderllmOffline_hiwonder = 'import Hiwonder_DEV';
    };
    const valueToCode = (block, name, fallback) =>
        Python.valueToCode(block, name, Python.ORDER_NONE) || fallback;

    Python.dadablockWonderllmOffline_init = function (block) {
        ensureImports();
        const port = block.getFieldValue('PORT') || '1';
        Python.variables_[objectName] = `${objectName} = Hiwonder_DEV.DEV_WonderLLM_OFFLINE(Hiwonder_DEV.Port(${port}))`;
        return '';
    };

    Python.dadablockWonderllmOffline_change_mode = function (block) {
        ensureImports();
        const mode = block.getFieldValue('MODE') || '0';
        return `${objectName}.setRecognitionMode(${mode})\n`;
    };

    Python.dadablockWonderllmOffline_get_mode = function (block) {
        ensureImports();
        const mode = block.getFieldValue('MODE') || '0';
        return [`${objectName}.getRecognitionMode() == ${mode}`, Python.ORDER_ATOMIC];
    };

    Python.dadablockWonderllmOffline_face_detect = function () {
        ensureImports();
        return [`${objectName}.faceDetect()`, Python.ORDER_ATOMIC];
    };

    Python.dadablockWonderllmOffline_face_position = function (block) {
        ensureImports();
        const position = block.getFieldValue('POS') || '0';
        return [`${objectName}.face_position()[${position}]`, Python.ORDER_ATOMIC];
    };

    Python.dadablockWonderllmOffline_color_index = function (block) {
        ensureImports();
        const color = block.getFieldValue('COLOR') || '0';
        return [color, Python.ORDER_ATOMIC];
    };

    Python.dadablockWonderllmOffline_color_list = function () {
        ensureImports();
        return [`${objectName}.colorDetect_list()`, Python.ORDER_ATOMIC];
    };

    Python.dadablockWonderllmOffline_color_detect = function (block) {
        ensureImports();
        const color = block.getFieldValue('COLOR') || '0';
        return [`${objectName}.colorDetect() == (${color} + 1)`, Python.ORDER_ATOMIC];
    };

    Python.dadablockWonderllmOffline_color_position = function (block) {
        ensureImports();
        const color = block.getFieldValue('COLOR') || '0';
        const position = block.getFieldValue('POS') || '0';
        return [`${objectName}.color_position(${color})[${position}]`, Python.ORDER_ATOMIC];
    };

    Python.dadablockWonderllmOffline_set_color_thresh = function (block) {
        ensureImports();
        const color = block.getFieldValue('COLOR') || '0';
        const values = [
            valueToCode(block, 'VALUE1', '0'),
            valueToCode(block, 'VALUE2', '10'),
            valueToCode(block, 'VALUE3', '0'),
            valueToCode(block, 'VALUE4', '100'),
            valueToCode(block, 'VALUE5', '0'),
            valueToCode(block, 'VALUE6', '100')
        ];
        return `${objectName}.setColorThresh(${color}, [${values.join(', ')}])\n`;
    };

    Python.dadablockWonderllmOffline_get_color_thresh = function (block) {
        ensureImports();
        const color = block.getFieldValue('COLOR') || '0';
        const hsv = block.getFieldValue('HSV') || '0';
        return [`${objectName}.getColorThresh(${color})[${hsv}]`, Python.ORDER_ATOMIC];
    };

    Python.dadablockWonderllmOffline_get_asr = function () {
        ensureImports();
        return [`${objectName}.getRecognitionResult()`, Python.ORDER_ATOMIC];
    };

    Python.dadablockWonderllmOffline_speech_cmd = function (block) {
        ensureImports();
        const word = block.getFieldValue('WORD') || '1';
        return `${objectName}.speak(0, ${word})\n`;
    };

    Python.dadablockWonderllmOffline_speech_cmd_number = function (block) {
        ensureImports();
        const number = valueToCode(block, 'NUM', '1');
        return `${objectName}.speak(0, ${number})\n`;
    };

    Python.dadablockWonderllmOffline_speech_play = function (block) {
        ensureImports();
        const word = block.getFieldValue('WORD') || '1';
        return `${objectName}.speak(0xFF, ${word})\n`;
    };

    Python.dadablockWonderllmOffline_speech_play_number = function (block) {
        ensureImports();
        const number = valueToCode(block, 'NUM', '1');
        return `${objectName}.speak(0xFF, ${number})\n`;
    };

    return Blockly;
}

exports = registerGenerators;
