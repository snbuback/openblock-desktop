/* eslint-disable func-style */
/* eslint-disable max-len */
/* eslint-disable require-jsdoc */
function registerBlocks (Blockly) {
    const colour = '#4C97A8';
    const secondaryColour = '#37737F';

    const ports = [['1', '1'], ['2', '2'], ['3', '3'], ['4', '4']];
    const modes = [
        ['voice interaction', '0'],
        ['color recognition', '1'],
        ['face recognition', '2']
    ];
    const positions = [
        ['X center', '0'],
        ['Y center', '1'],
        ['width', '2'],
        ['height', '3']
    ];
    const colorNames = [
        ['red', '0'],
        ['yellow', '1'],
        ['green', '2'],
        ['blue', '3'],
        ['purple', '4']
    ];
    const colorIds = [['1', '0'], ['2', '1'], ['3', '2'], ['4', '3'], ['5', '4']];
    const hsvValues = [
        ['hue(H) minimum value', '0'],
        ['hue(H) maximum value', '1'],
        ['saturation(S) minimum value', '2'],
        ['saturation(S) maximum value', '3'],
        ['brightness(V) minimum value', '4'],
        ['brightness(V) maximum value', '5']
    ];
    const speechCommandWords = [
        ['Going straight', '1'],
        ['Going backward', '2'],
        ['Turning left', '3'],
        ['Turning right', '4'],
        ['Lean forward', '5'],
        ['Lean back', '6'],
        ['Lean left', '7'],
        ['Lean right', '8'],
        ['Copy that', '9'],
        ['Copy that', '0xd'],
        ['Copy that', '0xe'],
        ['Turn on the light', '0x12'],
        ['Turn off the light', '0x13'],
        ['The door is open', '0x14'],
        ['The door is closed', '0x15'],
        ['Turn on the water pump', '0x16'],
        ['Turn off the water pump', '0x17'],
        ['Copy that', '0x18'],
        ['Copy that', '0x19'],
        ['Hi', '0x1A'],
        ["Hello, i'm Hiwonder, and i can talk and dance.", '0x1B'],
        ['Watch closely', '0x1C'],
        ['Copy that', '0x62']
    ];
    const speechPlayWords = [
        ['Recyclable waste', '1'],
        ['Kitchen waster', '2'],
        ['Hazardous Waste', '3'],
        ['Other waster', '4'],
        ['Abstacle ahead', '5'],
        ['Parking completed', '6'],
        ['Restart departure', '7'],
        ['Left turn detected', '8'],
        ['Right turn detected', '9'],
        ['Parking detected', '0xA'],
        ['Red light detected', '0xB'],
        ['Green light detected', '0xC'],
        ['U_turn detected', '0xD'],
        ['Turn detected', '0xE'],
        ['Hello welcome', '0xF'],
        ['Object detected ahead, grabbing', '0x10'],
        ['Object detected ahead, out of reach, cannot grab', '0x11'],
        ['Grabbing ended', '0x12'],
        ['显示开心表情', '0xB5'],
        ['显示难过表情', '0xB6'],
        ['显示无奈表情', '0xB7'],
        ['显示期待表情', '0xB8'],
        ['劈叉', '0xB9'],
        ['向左移动', '0xBA'],
        ['向右移动', '0xBB']
    ];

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

    command('dadablockWonderllmOffline_init', 'DADABLOCKWONDERLLMOFFLINE_INIT', [
        dropdown('PORT', ports)
    ]);
    command('dadablockWonderllmOffline_change_mode', 'DADABLOCKWONDERLLMOFFLINE_CHANGE_MODE', [
        dropdown('MODE', modes)
    ]);
    reporter('dadablockWonderllmOffline_get_mode', 'DADABLOCKWONDERLLMOFFLINE_GET_MODE', [
        dropdown('MODE', modes)
    ], 'output_boolean');
    reporter('dadablockWonderllmOffline_face_detect', 'DADABLOCKWONDERLLMOFFLINE_FACE_DETECT', [], 'output_boolean');
    reporter('dadablockWonderllmOffline_face_position', 'DADABLOCKWONDERLLMOFFLINE_FACE_POSITION', [
        dropdown('POS', positions)
    ], 'output_number');
    reporter('dadablockWonderllmOffline_color_index', 'DADABLOCKWONDERLLMOFFLINE_COLOR_INDEX', [
        dropdown('COLOR', colorNames)
    ], 'output_number');
    reporter('dadablockWonderllmOffline_color_list', 'DADABLOCKWONDERLLMOFFLINE_COLOR_LIST', [], 'output_string');
    reporter('dadablockWonderllmOffline_color_detect', 'DADABLOCKWONDERLLMOFFLINE_COLOR_DETECT', [
        dropdown('COLOR', colorIds)
    ], 'output_boolean');
    reporter('dadablockWonderllmOffline_color_position', 'DADABLOCKWONDERLLMOFFLINE_COLOR_POSITION', [
        dropdown('COLOR', colorIds),
        dropdown('POS', positions)
    ], 'output_number');
    command('dadablockWonderllmOffline_set_color_thresh', 'DADABLOCKWONDERLLMOFFLINE_SET_COLOR_THRESH', [
        dropdown('COLOR', colorIds),
        input('VALUE1'),
        input('VALUE2'),
        input('VALUE3'),
        input('VALUE4'),
        input('VALUE5'),
        input('VALUE6')
    ]);
    reporter('dadablockWonderllmOffline_get_color_thresh', 'DADABLOCKWONDERLLMOFFLINE_GET_COLOR_THRESH', [
        dropdown('COLOR', colorIds),
        dropdown('HSV', hsvValues)
    ], 'output_number');
    reporter('dadablockWonderllmOffline_get_asr', 'DADABLOCKWONDERLLMOFFLINE_GET_ASR', [], 'output_number');
    command('dadablockWonderllmOffline_speech_cmd', 'DADABLOCKWONDERLLMOFFLINE_SPEECH_CMD', [
        dropdown('WORD', speechCommandWords)
    ]);
    command('dadablockWonderllmOffline_speech_cmd_number', 'DADABLOCKWONDERLLMOFFLINE_SPEECH_CMD_NUMBER', [
        input('NUM')
    ]);
    command('dadablockWonderllmOffline_speech_play', 'DADABLOCKWONDERLLMOFFLINE_SPEECH_PLAY', [
        dropdown('WORD', speechPlayWords)
    ]);
    command('dadablockWonderllmOffline_speech_play_number', 'DADABLOCKWONDERLLMOFFLINE_SPEECH_PLAY_NUMBER', [
        input('NUM')
    ]);

    return Blockly;
}

exports = registerBlocks;
