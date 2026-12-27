const extension = 'dadablockWonderllm';

module.exports = [
    {
        name: 'initialize on logical I2C port 3',
        extension: extension,
        block: 'dadablockWonderllm_init',
        fields: {PORT: '3'},
        values: {},
        expect: [
            'import Hiwonder_DEV',
            'Wonder_LLM = Hiwonder_DEV.DEV_LLM(Hiwonder_DEV.Port(3))',
            'def run():\n  pass'
        ],
        notExpect: ['import time']
    },
    {
        name: 'initialize all six default MCP dictionaries',
        extension: extension,
        block: 'dadablockWonderllm_init_mcp_setting',
        fields: {},
        values: {},
        expect: [
            'import Hiwonder_DEV',
            'import time',
            'mcp_dict_setGoStraight = {"tool_name":"self.robot.GoStraight"',
            'mcp_dict_setRotated = {"tool_name":"self.robot.setRotated"',
            'mcp_dict_setModuleFan = {"tool_name":"self.robot.setModuleFan"',
            'mcp_dict_setModuleRGB = {"tool_name":"self.robot.setModuleRGB"',
            'mcp_dict_setMatrixLED = {"tool_name":"self.robot.setMatrixLED"',
            'mcp_dict_getSensorStatus = {"tool_name":"self.robot.getSensorStatus"',
            'Wonder_LLM.send_message(mcp_dict_setGoStraight)',
            'Wonder_LLM.send_message(mcp_dict_setRotated)',
            'Wonder_LLM.send_message(mcp_dict_setModuleFan)',
            'Wonder_LLM.send_message(mcp_dict_setModuleRGB)',
            'Wonder_LLM.send_message(mcp_dict_setMatrixLED)',
            'Wonder_LLM.send_message(mcp_dict_getSensorStatus)',
            'time.sleep(0.05)'
        ],
        notExpect: ['\n    time.sleep', '\n    Wonder_LLM.send_message']
    },
    {
        name: 'select straight MCP configuration',
        extension: extension,
        block: 'dadablockWonderllm_aitv_mcps',
        fields: {CMD: '1'},
        values: {},
        expect: [
            'import Hiwonder_DEV',
            '"params":[["straight","string"],["speed","int","20","-100","100"]',
            '["distance","int","0","-1000","1000"]],"block":"true"',
            'result = (mcp_dict_setGoStraight)'
        ]
    },
    {
        name: 'select rotated MCP configuration',
        extension: extension,
        block: 'dadablockWonderllm_aitv_mcps',
        fields: {CMD: '2'},
        values: {},
        expect: ['mcp_dict_setRotated = ', 'result = (mcp_dict_setRotated)']
    },
    {
        name: 'select fan MCP configuration',
        extension: extension,
        block: 'dadablockWonderllm_aitv_mcps',
        fields: {CMD: '3'},
        values: {},
        expect: ['mcp_dict_setModuleFan = ', 'result = (mcp_dict_setModuleFan)']
    },
    {
        name: 'RGB MCP description preserves apostrophe safely',
        extension: extension,
        block: 'dadablockWonderllm_aitv_mcps',
        fields: {CMD: '4'},
        values: {},
        expect: [
            'mcp_dict_setModuleRGB = ',
            '"command":"Control the robot\'s color light module',
            'result = (mcp_dict_setModuleRGB)'
        ]
    },
    {
        name: 'select matrix MCP configuration',
        extension: extension,
        block: 'dadablockWonderllm_aitv_mcps',
        fields: {CMD: '5'},
        values: {},
        expect: ['mcp_dict_setMatrixLED = ', 'result = (mcp_dict_setMatrixLED)']
    },
    {
        name: 'select sensor MCP configuration',
        extension: extension,
        block: 'dadablockWonderllm_aitv_mcps',
        fields: {CMD: '6'},
        values: {},
        expect: [
            'mcp_dict_getSensorStatus = ',
            '"block":"true","return":"true"',
            'result = (mcp_dict_getSensorStatus)'
        ]
    },
    {
        name: 'start online WonderLLM',
        extension: extension,
        block: 'dadablockWonderllm_aitv_control',
        fields: {CONTROL: '1'},
        values: {},
        expect: ['import Hiwonder_DEV', 'Wonder_LLM.start()\n'],
        notExpect: ['import time']
    },
    {
        name: 'stop online WonderLLM',
        extension: extension,
        block: 'dadablockWonderllm_aitv_control',
        fields: {CONTROL: '0'},
        values: {},
        expect: ['Wonder_LLM.stop()\n']
    },
    {
        name: 'standby online WonderLLM',
        extension: extension,
        block: 'dadablockWonderllm_aitv_control',
        fields: {CONTROL: '2'},
        values: {},
        expect: ['Wonder_LLM.sleep()\n'],
        notExpect: ['time.sleep', 'import time']
    },
    {
        name: 'select Alibaba speech model',
        extension: extension,
        block: 'dadablockWonderllm_select_voice_model',
        fields: {MODEL: 'aliyun'},
        values: {},
        expect: ['import Hiwonder_DEV', 'Wonder_LLM.set_tts_model("aliyun")\n']
    },
    {
        name: 'initialize speech credentials without double quoting',
        extension: extension,
        block: 'dadablockWonderllm_init_speech_setting',
        fields: {},
        values: {APPID: '"app-123"', TOKEN: '"token-456"'},
        expect: [
            'import Hiwonder_DEV',
            'import time',
            'Wonder_LLM.send_message({"command": "app_id", "params": "app-123"})',
            'Wonder_LLM.send_message({"command": "access_token", "params": "token-456"})',
            'time.sleep(0.05)'
        ],
        notExpect: ['""app-123""', '""token-456""']
    },
    {
        name: 'pass Chinese Doubao voice directly',
        extension: extension,
        block: 'dadablockWonderllm_set_speech_person',
        fields: {PERSON: '湾湾小何'},
        values: {},
        expect: ['import Hiwonder_DEV', 'Wonder_LLM.set_voice("湾湾小何")\n'],
        notExpect: ['ConvertPinyin', 'wanwanxiaohe']
    },
    {
        name: 'pass Stella voice directly without firmware ID substitution',
        extension: extension,
        block: 'dadablockWonderllm_set_speech_person_ali',
        fields: {PERSON: 'Stella'},
        values: {},
        expect: ['Wonder_LLM.set_voice("Stella")\n'],
        notExpect: ['ConvertPinyin', 'loongstella_v2']
    },
    {
        name: 'pass Bella voice directly without firmware ID substitution',
        extension: extension,
        block: 'dadablockWonderllm_set_speech_person_ali',
        fields: {PERSON: 'Bella'},
        values: {},
        expect: ['Wonder_LLM.set_voice("Bella")\n'],
        notExpect: ['ConvertPinyin', 'loongbella_v2']
    },
    {
        name: 'pass Chinese Alibaba voice directly',
        extension: extension,
        block: 'dadablockWonderllm_set_speech_person_ali',
        fields: {PERSON: '龙婉'},
        values: {},
        expect: ['Wonder_LLM.set_voice("龙婉")\n'],
        notExpect: ['ConvertPinyin', 'longwan_v2']
    },
    {
        name: 'speech text preserves a quoted Python expression',
        extension: extension,
        block: 'dadablockWonderllm_speech_text',
        fields: {},
        values: {TEXT: '"Hello \\"world\\""'},
        expect: ['import Hiwonder_DEV', 'Wonder_LLM.tts("Hello \\"world\\"")\n'],
        notExpect: ['tts(""Hello']
    },
    {
        name: 'abort online dialogue',
        extension: extension,
        block: 'dadablockWonderllm_abort_llm',
        fields: {},
        values: {},
        expect: ['import Hiwonder_DEV', 'Wonder_LLM.abort()\n']
    },
    {
        name: 'vision prompt fixes WonderCode double quoting',
        extension: extension,
        block: 'dadablockWonderllm_vision_text',
        fields: {},
        values: {TEXT: '"Look at \\"the robot\\""'},
        expect: ['import Hiwonder_DEV', 'Wonder_LLM.vision("Look at \\"the robot\\"")\n'],
        notExpect: ['Wonder_LLM.vision(""Look', 'ConvertPinyin']
    },
    {
        name: 'vision prompt preserves escaped newline',
        extension: extension,
        block: 'dadablockWonderllm_vision_text',
        fields: {},
        values: {TEXT: '"line 1\\nline 2"'},
        expect: ['Wonder_LLM.vision("line 1\\nline 2")\n'],
        notExpect: ['vision(""line 1']
    },
    {
        name: 'send raw message dictionary and delay',
        extension: extension,
        block: 'dadablockWonderllm_aitv_send_msg',
        fields: {},
        values: {VALUE: '{"command": "status", "params": []}'},
        expect: [
            'import Hiwonder_DEV',
            'import time',
            'Wonder_LLM.send_message({"command": "status", "params": []})\n',
            'time.sleep(0.05)\n'
        ],
        notExpect: ['\n    time.sleep', '\n    Wonder_LLM.send_message']
    },
    {
        name: 'send action finish',
        extension: extension,
        block: 'dadablockWonderllm_aitv_send_action',
        fields: {ACTION: '0'},
        values: {},
        expect: ['import time', 'Wonder_LLM.send_action_finish("true")\n', 'time.sleep(0.05)\n']
    },
    {
        name: 'enable message text output dictionary',
        extension: extension,
        block: 'dadablockWonderllm_aitv_send_action',
        fields: {ACTION: '1'},
        values: {},
        expect: ['Wonder_LLM.send_message(Wonder_LLM.en_message_text_out_dict)\n', 'time.sleep(0.05)']
    },
    {
        name: 'disable message text output dictionary',
        extension: extension,
        block: 'dadablockWonderllm_aitv_send_action',
        fields: {ACTION: '2'},
        values: {},
        expect: ['Wonder_LLM.send_message(Wonder_LLM.di_message_text_out_dict)\n', 'time.sleep(0.05)']
    },
    {
        name: 'send status expression',
        extension: extension,
        block: 'dadablockWonderllm_aitv_send_status',
        fields: {},
        values: {VALUE: '"ready"'},
        expect: ['import Hiwonder_DEV', 'Wonder_LLM.send_status("ready")\n'],
        notExpect: ['import time']
    },
    {
        name: 'get returned message',
        extension: extension,
        block: 'dadablockWonderllm_get_aitv_message',
        fields: {},
        values: {},
        expect: ['import Hiwonder_DEV', 'result = (Wonder_LLM.get_message())']
    },
    {
        name: 'get inner status',
        extension: extension,
        block: 'dadablockWonderllm_get_aitv_status',
        fields: {},
        values: {},
        expect: ['import Hiwonder_DEV', 'result = (Wonder_LLM.status)']
    },
    {
        name: 'report command name as a quoted string',
        extension: extension,
        block: 'dadablockWonderllm_aitv_cmds',
        fields: {CMD: 'playback_end'},
        values: {},
        expect: ['import Hiwonder_DEV', 'result = ("playback_end")']
    },
    {
        name: 'report argument name as a quoted string',
        extension: extension,
        block: 'dadablockWonderllm_aitv_args',
        fields: {CMD: 'distance'},
        values: {},
        expect: ['import Hiwonder_DEV', 'result = ("distance")']
    },
    {
        name: 'build valid custom MCP dictionary from raw expressions',
        extension: extension,
        block: 'dadablockWonderllm_mcp_setting',
        fields: {BLOCK: 'true', RETURN: 'false'},
        values: {
            NAME: '"self.robot.setMove"',
            COMMAND: '"Move forward or backward"',
            CMDNAME: '"setMove"',
            PARAMS: '[["direction", "int", "0", "0", "2"], ["time", "int", "2", "0", "10"]]'
        },
        expect: [
            'import Hiwonder_DEV',
            'setMove = {"tool_name": "self.robot.setMove", "command": "Move forward or backward"',
            '"params": [["setMove", "string"], ["direction", "int", "0", "0", "2"], ["time", "int", "2", "0", "10"]]',
            '"block": "true", "return": "false"',
            'result = (setMove)'
        ],
        notExpect: ['"tool_name": ""', '"command": ""', 'ConvertPinyin']
    },
    {
        name: 'custom MCP dictionary preserves quotes and apostrophes',
        extension: extension,
        block: 'dadablockWonderllm_mcp_setting',
        fields: {BLOCK: 'false', RETURN: 'true'},
        values: {
            NAME: '"self.robot.sayHello"',
            COMMAND: '"Say \\"hello\\" and don\'t stop"',
            CMDNAME: '"sayHello"',
            PARAMS: '[["text", "string"]]'
        },
        expect: [
            'sayHello = {"tool_name": "self.robot.sayHello"',
            '"command": "Say \\"hello\\" and don\'t stop"',
            '"params": [["sayHello", "string"], ["text", "string"]]',
            '"block": "false", "return": "true"'
        ],
        notExpect: ['"command": ""', '""Say']
    },
    {
        name: 'custom MCP dictionary accepts an empty parameter list',
        extension: extension,
        block: 'dadablockWonderllm_mcp_setting',
        fields: {BLOCK: 'true', RETURN: 'false'},
        values: {
            NAME: '"self.robot.ping"',
            COMMAND: '"Ping"',
            CMDNAME: '"ping"',
            PARAMS: '[]'
        },
        expect: ['"params": [["ping", "string"]]', 'result = (ping)'],
        notExpect: ['["ping", "string"],]']
    },
    {
        name: 'custom MCP dictionary accepts a parameter expression',
        extension: extension,
        block: 'dadablockWonderllm_mcp_setting',
        fields: {BLOCK: 'true', RETURN: 'false'},
        values: {
            NAME: '"self.robot.setMove"',
            COMMAND: '"Move"',
            CMDNAME: '"setMove"',
            PARAMS: 'parameter_defs'
        },
        expect: ['"params": [["setMove", "string"]] + (parameter_defs)', 'result = (setMove)']
    },
    {
        name: 'custom MCP variable avoids Python keywords',
        extension: extension,
        block: 'dadablockWonderllm_mcp_setting',
        fields: {BLOCK: 'true', RETURN: 'false'},
        values: {
            NAME: '"self.robot.class"',
            COMMAND: '"Keyword test"',
            CMDNAME: '"class"',
            PARAMS: '[]'
        },
        expect: ['mcp_class = {"tool_name": "self.robot.class"', 'result = (mcp_class)']
    },
    {
        name: 'raw MCP parameter shadow returns an unquoted Python list',
        extension: extension,
        block: 'dadablockWonderllm_mcp_params',
        fields: {TEXT: '[["speed", "int", "20", "-100", "100"]]'},
        values: {},
        expect: [
            'import Hiwonder_DEV',
            'result = ([["speed", "int", "20", "-100", "100"]])'
        ],
        notExpect: ['result = ("[[', 'ConvertPinyin']
    }
];
