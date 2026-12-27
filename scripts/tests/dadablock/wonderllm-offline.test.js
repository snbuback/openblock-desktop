const extension = 'dadablockWonderllmOffline';

module.exports = [
    {
        name: 'initialize on logical I2C port 4',
        extension: extension,
        block: 'dadablockWonderllmOffline_init',
        fields: {PORT: '4'},
        values: {},
        expect: [
            'import Hiwonder_DEV',
            'Wonder_LLM_OFFLINE = Hiwonder_DEV.DEV_WonderLLM_OFFLINE(Hiwonder_DEV.Port(4))',
            'def run():\n  pass'
        ],
        notExpect: ['import time']
    },
    {
        name: 'change recognition mode',
        extension: extension,
        block: 'dadablockWonderllmOffline_change_mode',
        fields: {MODE: '2'},
        values: {},
        expect: ['import Hiwonder_DEV', 'Wonder_LLM_OFFLINE.setRecognitionMode(2)\n'],
        notExpect: ['\n    Wonder_LLM_OFFLINE.setRecognitionMode']
    },
    {
        name: 'report current recognition mode',
        extension: extension,
        block: 'dadablockWonderllmOffline_get_mode',
        fields: {MODE: '1'},
        values: {},
        expect: ['import Hiwonder_DEV', 'result = (Wonder_LLM_OFFLINE.getRecognitionMode() == 1)']
    },
    {
        name: 'detect a face',
        extension: extension,
        block: 'dadablockWonderllmOffline_face_detect',
        fields: {},
        values: {},
        expect: ['import Hiwonder_DEV', 'result = (Wonder_LLM_OFFLINE.faceDetect())']
    },
    {
        name: 'read face box height',
        extension: extension,
        block: 'dadablockWonderllmOffline_face_position',
        fields: {POS: '3'},
        values: {},
        expect: ['import Hiwonder_DEV', 'result = (Wonder_LLM_OFFLINE.face_position()[3])']
    },
    {
        name: 'report color parameter index',
        extension: extension,
        block: 'dadablockWonderllmOffline_color_index',
        fields: {COLOR: '4'},
        values: {},
        expect: ['import Hiwonder_DEV', 'result = (4)']
    },
    {
        name: 'read color result list',
        extension: extension,
        block: 'dadablockWonderllmOffline_color_list',
        fields: {},
        values: {},
        expect: ['import Hiwonder_DEV', 'result = (Wonder_LLM_OFFLINE.colorDetect_list())']
    },
    {
        name: 'compare largest color ID with one-based menu ID',
        extension: extension,
        block: 'dadablockWonderllmOffline_color_detect',
        fields: {COLOR: '2'},
        values: {},
        expect: ['import Hiwonder_DEV', 'result = (Wonder_LLM_OFFLINE.colorDetect() == (2 + 1))']
    },
    {
        name: 'read color box position',
        extension: extension,
        block: 'dadablockWonderllmOffline_color_position',
        fields: {COLOR: '4', POS: '1'},
        values: {},
        expect: ['import Hiwonder_DEV', 'result = (Wonder_LLM_OFFLINE.color_position(4)[1])']
    },
    {
        name: 'set all six color thresholds from value inputs',
        extension: extension,
        block: 'dadablockWonderllmOffline_set_color_thresh',
        fields: {COLOR: '3'},
        values: {VALUE1: '1', VALUE2: '11', VALUE3: '22', VALUE4: '101', VALUE5: '33', VALUE6: '99'},
        expect: [
            'import Hiwonder_DEV',
            'Wonder_LLM_OFFLINE.setColorThresh(3, [1, 11, 22, 101, 33, 99])\n'
        ],
        notExpect: ['\n    Wonder_LLM_OFFLINE.setColorThresh']
    },
    {
        name: 'set color thresholds uses metadata defaults',
        extension: extension,
        block: 'dadablockWonderllmOffline_set_color_thresh',
        fields: {COLOR: '0'},
        values: {},
        expect: ['Wonder_LLM_OFFLINE.setColorThresh(0, [0, 10, 0, 100, 0, 100])']
    },
    {
        name: 'get one HSV threshold',
        extension: extension,
        block: 'dadablockWonderllmOffline_get_color_thresh',
        fields: {COLOR: '0', HSV: '5'},
        values: {},
        expect: ['import Hiwonder_DEV', 'result = (Wonder_LLM_OFFLINE.getColorThresh(0)[5])']
    },
    {
        name: 'get speech recognition result',
        extension: extension,
        block: 'dadablockWonderllmOffline_get_asr',
        fields: {},
        values: {},
        expect: ['import Hiwonder_DEV', 'result = (Wonder_LLM_OFFLINE.getRecognitionResult())']
    },
    {
        name: 'play hexadecimal command word',
        extension: extension,
        block: 'dadablockWonderllmOffline_speech_cmd',
        fields: {WORD: '0x1A'},
        values: {},
        expect: ['import Hiwonder_DEV', 'Wonder_LLM_OFFLINE.speak(0, 0x1A)\n']
    },
    {
        name: 'play command word number expression',
        extension: extension,
        block: 'dadablockWonderllmOffline_speech_cmd_number',
        fields: {},
        values: {NUM: '1 + 2'},
        expect: ['import Hiwonder_DEV', 'Wonder_LLM_OFFLINE.speak(0, 1 + 2)\n']
    },
    {
        name: 'play hexadecimal announced word',
        extension: extension,
        block: 'dadablockWonderllmOffline_speech_play',
        fields: {WORD: '0xB5'},
        values: {},
        expect: ['import Hiwonder_DEV', 'Wonder_LLM_OFFLINE.speak(0xFF, 0xB5)\n']
    },
    {
        name: 'play final announced menu value',
        extension: extension,
        block: 'dadablockWonderllmOffline_speech_play',
        fields: {WORD: '0xBB'},
        values: {},
        expect: ['Wonder_LLM_OFFLINE.speak(0xFF, 0xBB)\n']
    },
    {
        name: 'play announced word number',
        extension: extension,
        block: 'dadablockWonderllmOffline_speech_play_number',
        fields: {},
        values: {NUM: '7'},
        expect: ['import Hiwonder_DEV', 'Wonder_LLM_OFFLINE.speak(0xFF, 7)\n']
    }
];
