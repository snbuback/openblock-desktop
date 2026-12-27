/* eslint-disable func-style */
/* eslint-disable max-len */
/* eslint-disable require-jsdoc */
function registerBlocks (Blockly) {
    const colour = '#8064A2';
    const secondaryColour = '#5F4A78';

    const ports = [['1', '1'], ['2', '2'], ['3', '3'], ['4', '4']];
    const mcpCommands = [
        ['Robot moving control', '1'],
        ['Robot turning control', '2'],
        ['Fan speed control', '3'],
        ['RGB LED control', '4'],
        ['Dot matrix display control', '5'],
        ['Sensor data', '6']
    ];
    const controls = [['Open', '1'], ['Close', '0'], ['Standby', '2']];
    const models = [['Doubao', 'volcengine'], ['Alibaba', 'aliyun']];
    const doubaoVoices = [
        ['Taiwan Xiaohe', '湾湾小何'],
        ['Neighbor Girl', '邻家女孩'],
        ['Profound Uncle', '渊博小叔'],
        ['Sunshine Youth', '阳光青年'],
        ['Bay Area Uncle', '湾区大叔'],
        ['Cute Sichuan Girl', '呆萌川妹'],
        ['Guangzhou Dege', '广州德哥'],
        ['Beijing Xiaoye', '北京小爷'],
        ['Haoyu Brother', '浩宇小哥'],
        ['Guangxi Yuanzhou', '广西远舟'],
        ['Meituo Jier', '妹陀洁儿'],
        ['Yuzhou Zixuan', '豫州子轩'],
        ['Cold Queen', '高冷御姐'],
        ['Proud CEO', '傲娇霸总'],
        ['Charming Girlfriend', '魅力女友'],
        ['Late Night Podcast', '深夜播客'],
        ['Gentle Girlfriend', '柔美女友'],
        ['Cute Schoolgirl', '撒娇学妹'],
        ['Straightforward Sisi', '爽快思思'],
        ['Beijing Talker', '京腔侃爷'],
        ['Zixin Boy', '少年梓辛'],
        ['Warm Ahu', '温暖阿虎'],
        ['Cute Girl', '萌丫头']
    ];
    const aliyunVoices = [
        ['Longwan', '龙婉'],
        ['Longcheng', '龙橙'],
        ['Longhua', '龙华'],
        ['Longxiaochun', '龙小淳'],
        ['Longxiaoxia', '龙小夏'],
        ['Longxiaocheng', '龙小诚'],
        ['Longxiaobai', '龙小白'],
        ['Longlaotie', '龙老铁'],
        ['Longshu', '龙书'],
        ['Longshuo', '龙硕'],
        ['Longjing', '龙婧'],
        ['Longmiao', '龙妙'],
        ['Longyue', '龙悦'],
        ['Longyuan', '龙媛'],
        ['Longfei', '龙飞'],
        ['Stella', 'Stella'],
        ['Bella', 'Bella'],
        ['Korean Female', '韩语女'],
        ['Japanese Female', '日语女']
    ];
    const actions = [
        ['Action end information', '0'],
        ['Enable dialogue message output', '1'],
        ['Disable dialogue message output', '2']
    ];
    const commandNames = [
        ['Robot moving', 'straight'],
        ['Robot turning', 'rotated'],
        ['Set fan speed', 'setModuleFan'],
        ['Set RGB LED', 'setModuleRGB'],
        ['Set dot screen', 'setMatrixLED'],
        ['Sensor data', 'getSensorStatus'],
        ['Ultrasonic detect', 'ultrasonic'],
        ['Battery voltage', 'battery'],
        ['Message text', 'message_text'],
        ['Camera detect', 'vision'],
        ['Play end', 'playback_end']
    ];
    const argumentNames = [
        ['speed', 'speed'],
        ['duration', 'duration'],
        ['colorful mode', 'colorful'],
        ['red channel', 'R'],
        ['green channel', 'G'],
        ['blue channel', 'B'],
        ['brightness', 'light'],
        ['text', 'text'],
        ['angle', 'angle'],
        ['distance', 'distance']
    ];
    const booleanOptions = [['Yes', 'true'], ['No', 'false']];

    const dropdown = (name, options) => ({
        type: 'field_dropdown',
        name: name,
        options: options
    });
    const input = name => ({type: 'input_value', name: name});
    const addBlock = (type, message, args, extension) => {
        Blockly.Blocks[type] = {
            init: function () {
                this.jsonInit({
                    message0: Blockly.Msg[message],
                    args0: args,
                    colour: colour,
                    secondaryColour: secondaryColour,
                    extensions: [extension]
                });
            }
        };
    };
    const command = (type, message, args) => addBlock(type, message, args || [], 'shape_statement');
    const reporter = (type, message, args, output) => addBlock(type, message, args || [], output);

    command('dadablockWonderllm_init', 'DADABLOCKWONDERLLM_INIT', [
        dropdown('PORT', ports)
    ]);
    command('dadablockWonderllm_init_mcp_setting', 'DADABLOCKWONDERLLM_INIT_MCP_SETTING', []);
    reporter('dadablockWonderllm_aitv_mcps', 'DADABLOCKWONDERLLM_AITV_MCPS', [
        dropdown('CMD', mcpCommands)
    ], 'output_string');
    command('dadablockWonderllm_aitv_control', 'DADABLOCKWONDERLLM_AITV_CONTROL', [
        dropdown('CONTROL', controls)
    ]);
    command('dadablockWonderllm_select_voice_model', 'DADABLOCKWONDERLLM_SELECT_VOICE_MODEL', [
        dropdown('MODEL', models)
    ]);
    command('dadablockWonderllm_init_speech_setting', 'DADABLOCKWONDERLLM_INIT_SPEECH_SETTING', [
        input('APPID'),
        input('TOKEN')
    ]);
    command('dadablockWonderllm_set_speech_person', 'DADABLOCKWONDERLLM_SET_SPEECH_PERSON', [
        dropdown('PERSON', doubaoVoices)
    ]);
    command('dadablockWonderllm_set_speech_person_ali', 'DADABLOCKWONDERLLM_SET_SPEECH_PERSON_ALI', [
        dropdown('PERSON', aliyunVoices)
    ]);
    command('dadablockWonderllm_speech_text', 'DADABLOCKWONDERLLM_SPEECH_TEXT', [
        input('TEXT')
    ]);
    command('dadablockWonderllm_abort_llm', 'DADABLOCKWONDERLLM_ABORT_LLM', []);
    command('dadablockWonderllm_vision_text', 'DADABLOCKWONDERLLM_VISION_TEXT', [
        input('TEXT')
    ]);
    command('dadablockWonderllm_aitv_send_msg', 'DADABLOCKWONDERLLM_AITV_SEND_MSG', [
        input('VALUE')
    ]);
    command('dadablockWonderllm_aitv_send_action', 'DADABLOCKWONDERLLM_AITV_SEND_ACTION', [
        dropdown('ACTION', actions)
    ]);
    command('dadablockWonderllm_aitv_send_status', 'DADABLOCKWONDERLLM_AITV_SEND_STATUS', [
        input('VALUE')
    ]);
    reporter('dadablockWonderllm_get_aitv_message', 'DADABLOCKWONDERLLM_GET_AITV_MESSAGE', [], 'output_string');
    reporter('dadablockWonderllm_get_aitv_status', 'DADABLOCKWONDERLLM_GET_AITV_STATUS', [], 'output_string');
    reporter('dadablockWonderllm_aitv_cmds', 'DADABLOCKWONDERLLM_AITV_CMDS', [
        dropdown('CMD', commandNames)
    ], 'output_string');
    reporter('dadablockWonderllm_aitv_args', 'DADABLOCKWONDERLLM_AITV_ARGS', [
        dropdown('CMD', argumentNames)
    ], 'output_string');
    reporter('dadablockWonderllm_mcp_setting', 'DADABLOCKWONDERLLM_MCP_SETTING', [
        input('NAME'),
        input('COMMAND'),
        input('CMDNAME'),
        input('PARAMS'),
        dropdown('BLOCK', booleanOptions),
        dropdown('RETURN', booleanOptions)
    ], 'output_string');

    Blockly.Blocks.dadablockWonderllm_mcp_params = {
        init: function () {
            this.jsonInit({
                message0: '%1',
                args0: [{type: 'field_input', name: 'TEXT'}],
                output: 'String',
                outputShape: Blockly.OUTPUT_SHAPE_ROUND,
                colour: Blockly.Colours.textField,
                colourSecondary: Blockly.Colours.textField,
                colourTertiary: Blockly.Colours.textField
            });
        }
    };

    return Blockly;
}

exports = registerBlocks;
