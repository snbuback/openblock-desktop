/* eslint-disable func-style */
/* eslint-disable require-jsdoc */
/* eslint-disable max-len */
function getInterfaceTranslations () {
    return {
        en: {
            'dadablockWonderllm.name': 'WonderLLM',
            'dadablockWonderllm.description': 'Online voice, vision, and MCP tools with the WonderLLM module.'
        }
    };
}

function registerBlocksMessages (Blockly) {
    const messages = {
        DADABLOCKWONDERLLM_CATEGORY: 'WonderLLM',
        DADABLOCKWONDERLLM_INIT: 'Initialize at I2C port %1',
        DADABLOCKWONDERLLM_INIT_MCP_SETTING: 'Configure default MCP tools',
        DADABLOCKWONDERLLM_AITV_MCPS: '%1 MCP configuration',
        DADABLOCKWONDERLLM_AITV_CONTROL: 'Set WonderLLM control to %1',
        DADABLOCKWONDERLLM_SELECT_VOICE_MODEL: 'Select large language model %1',
        DADABLOCKWONDERLLM_INIT_SPEECH_SETTING: 'Initialize speech app_id %1 access_token %2',
        DADABLOCKWONDERLLM_SET_SPEECH_PERSON: 'Configure Doubao voice tone %1',
        DADABLOCKWONDERLLM_SET_SPEECH_PERSON_ALI: 'Configure Alibaba voice tone %1',
        DADABLOCKWONDERLLM_SPEECH_TEXT: 'Play text %1',
        DADABLOCKWONDERLLM_ABORT_LLM: 'Abort large model dialogue',
        DADABLOCKWONDERLLM_VISION_TEXT: 'Detect current camera scene with prompt %1',
        DADABLOCKWONDERLLM_AITV_SEND_MSG: 'Send message %1',
        DADABLOCKWONDERLLM_AITV_SEND_ACTION: 'Send action %1 message',
        DADABLOCKWONDERLLM_AITV_SEND_STATUS: 'Send status %1 message',
        DADABLOCKWONDERLLM_GET_AITV_MESSAGE: 'Get returned data',
        DADABLOCKWONDERLLM_GET_AITV_STATUS: 'Get inner data status',
        DADABLOCKWONDERLLM_AITV_CMDS: 'Command %1',
        DADABLOCKWONDERLLM_AITV_ARGS: 'Parameter %1',
        DADABLOCKWONDERLLM_MCP_SETTING: 'Set MCP tool name %1 description %2 command name %3 parameters %4 block %5 return data %6'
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
