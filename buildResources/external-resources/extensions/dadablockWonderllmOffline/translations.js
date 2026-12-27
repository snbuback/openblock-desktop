/* eslint-disable func-style */
/* eslint-disable require-jsdoc */
/* eslint-disable max-len */
function getInterfaceTranslations () {
    return {
        en: {
            'dadablockWonderllmOffline.name': 'WonderLLM Offline',
            'dadablockWonderllmOffline.description': 'Offline voice, face, and color recognition with the WonderLLM module.'
        }
    };
}

function registerBlocksMessages (Blockly) {
    const messages = {
        DADABLOCKWONDERLLMOFFLINE_CATEGORY: 'WonderLLM Offline',
        DADABLOCKWONDERLLMOFFLINE_INIT: 'Initialize at I2C port %1',
        DADABLOCKWONDERLLMOFFLINE_CHANGE_MODE: 'Change mode to %1',
        DADABLOCKWONDERLLMOFFLINE_GET_MODE: 'Current mode is %1',
        DADABLOCKWONDERLLMOFFLINE_FACE_DETECT: 'Has a human face been detected?',
        DADABLOCKWONDERLLMOFFLINE_FACE_POSITION: 'Face recognition box %1',
        DADABLOCKWONDERLLMOFFLINE_COLOR_INDEX: '%1 color parameter index',
        DADABLOCKWONDERLLMOFFLINE_COLOR_LIST: 'Get color recognition result list',
        DADABLOCKWONDERLLMOFFLINE_COLOR_DETECT: 'Largest recognized area is color ID %1',
        DADABLOCKWONDERLLMOFFLINE_COLOR_POSITION: 'Color ID %1 box parameter %2',
        DADABLOCKWONDERLLMOFFLINE_SET_COLOR_THRESH: 'Set color ID %1 threshold H min %2 H max %3 S min %4 S max %5 V min %6 V max %7',
        DADABLOCKWONDERLLMOFFLINE_GET_COLOR_THRESH: 'Get color ID %1 %2 threshold',
        DADABLOCKWONDERLLMOFFLINE_GET_ASR: 'Get speech recognition result',
        DADABLOCKWONDERLLMOFFLINE_SPEECH_CMD: 'Play command word %1',
        DADABLOCKWONDERLLMOFFLINE_SPEECH_CMD_NUMBER: 'Play command word number %1',
        DADABLOCKWONDERLLMOFFLINE_SPEECH_PLAY: 'Play announced word %1',
        DADABLOCKWONDERLLMOFFLINE_SPEECH_PLAY_NUMBER: 'Play announced word number %1'
    };
    const locales = Blockly.ScratchMsgs.locales;
    if (!locales.en) {
        locales.en = {};
    }
    Object.keys(locales).forEach(locale => {
        Object.assign(locales[locale], messages);
    });
    return Blockly;
}

if (typeof module !== 'undefined') {
    module.exports = {getInterfaceTranslations: getInterfaceTranslations};
}
exports = registerBlocksMessages;
