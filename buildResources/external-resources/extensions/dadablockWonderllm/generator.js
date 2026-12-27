/* eslint-disable func-style */
/* eslint-disable max-len */
/* eslint-disable require-jsdoc */
/* eslint-disable quote-props */
function registerGenerators (Blockly) {
    const Python = Blockly.Python;
    const objectName = 'Wonder_LLM';
    const mcpOrder = ['1', '2', '3', '4', '5', '6'];
    const mcpConfigs = {
        '1': {
            name: 'mcp_dict_setGoStraight',
            config: {
                'tool_name': 'self.robot.GoStraight',
                'command': 'Control the robot to move forward and backward, main parameters: 1. Speed: percentage; 2. Duration: in milliseconds; 3. Moving distance: Unit: centimeters; When moving forward, the speed and distance are positive, while when moving backward, they are negative; Distance and duration have a binary relationship, with one parameter given and the other set to 0',
                'params': [['straight', 'string'], ['speed', 'int', '20', '-100', '100'], ['duration', 'int', '0', '0', '60000'], ['distance', 'int', '0', '-1000', '1000']],
                'block': 'true',
                'return': 'false'
            }
        },
        '2': {
            name: 'mcp_dict_setRotated',
            config: {
                'tool_name': 'self.robot.setRotated',
                'command': 'Control the left and right rotation of the robot, main parameters: 1. Speed: percentage; 2. Duration: in milliseconds; 3. Angle: unit degree; When turning left, the speed and angle are positive, while when turning right, they are negative; The angle and duration have a binary relationship, with one parameter given and the other set to 0',
                'params': [['rotated', 'string'], ['speed', 'int', '20', '-100', '100'], ['duration', 'int', '0', '0', '60000'], ['angle', 'int', '0', '-1800', '1800']],
                'block': 'true',
                'return': 'false'
            }
        },
        '3': {
            name: 'mcp_dict_setModuleFan',
            config: {
                'tool_name': 'self.robot.setModuleFan',
                'command': 'Control the small fan module of the robot, with parameters including: 1 speed, Control the speed of the small fan, with positive values indicating clockwise rotation and negative values indicating counterclockwise rotation',
                'params': [['setModuleFan', 'string'], ['speed', 'int', '-100', '100']],
                'block': 'false',
                'return': 'false'
            }
        },
        '4': {
            name: 'mcp_dict_setModuleRGB',
            config: {
                'tool_name': 'self.robot.setModuleRGB',
                'command': 'Control the robot\'s color light module, with parameters including: 1. When colorful is True, control it to dazzling mode. Other parameters do not take effect. 2 R：0~255,  Control the brightness or change value of the red color, 3 G：0~255， Control the green brightness or change value, 4 B：0~255， Control blue brightness or change value',
                'params': [['setModuleRGB', 'string'], ['colorful', 'bool'], ['R', 'int', '0', '255'], ['G', 'int', '0', '255'], ['B', 'int', '0', '255']],
                'block': 'false',
                'return': 'false'
            }
        },
        '5': {
            name: 'mcp_dict_setMatrixLED',
            config: {
                'tool_name': 'self.robot.setMatrixLED',
                'command': 'Control the LED dot matrix module of the robot, with parameters including: 1. light as brightness, default 3 levels, 2. text as the displayed string',
                'params': [['setMatrixLED', 'string'], ['light', 'int', '1', '8'], ['text', 'string']],
                'block': 'false',
                'return': 'false'
            }
        },
        '6': {
            name: 'mcp_dict_getSensorStatus',
            config: {
                'tool_name': 'self.robot.getSensorStatus',
                'command': 'Obtain sensor status: Ultrasonic detection distance, unit: centimeters; Battery voltage value, unit: millivolts; If battery voltage is required, send \'battery\'. If ultrasonic detection distance is needed, send \'ultrasonic\'.',
                'params': [['getSensorStatus', 'string']],
                'block': 'true',
                'return': 'true'
            }
        }
    };
    const pythonReserved = [
        'False', 'None', 'True', 'and', 'as', 'assert', 'async', 'await',
        'break', 'class', 'continue', 'def', 'del', 'elif', 'else', 'except',
        'finally', 'for', 'from', 'global', 'if', 'import', 'in', 'is',
        'lambda', 'nonlocal', 'not', 'or', 'pass', 'raise', 'return', 'try',
        'while', 'with', 'yield'
    ];

    const ensureImports = () => {
        Python.imports_.dadablockWonderllm_hiwonder = 'import Hiwonder_DEV';
    };
    const ensureTime = () => {
        ensureImports();
        Python.imports_.dadablockWonderllm_time = 'import time';
    };
    const valueToCode = (block, name, fallback) =>
        Python.valueToCode(block, name, Python.ORDER_NONE) || fallback;
    const quote = value => JSON.stringify(String(value));
    const addMcpConfig = key => {
        const selectedKey = mcpConfigs[key] ? key : '1';
        const selected = mcpConfigs[selectedKey];
        Python.variables_[selected.name] = `${selected.name} = ${JSON.stringify(selected.config)}`;
        return selected.name;
    };
    const literalText = expression => {
        const text = String(expression).trim();
        if (text.length >= 2 &&
            ((text.charAt(0) === '"' && text.charAt(text.length - 1) === '"') ||
            (text.charAt(0) === '\'' && text.charAt(text.length - 1) === '\''))) {
            return text.slice(1, -1);
        }
        return '';
    };
    const identifierFrom = expression => {
        const literal = literalText(expression);
        if (!literal) {
            return '';
        }
        const parts = literal.split('.');
        let identifier = parts[parts.length - 1].replace(/[^A-Za-z0-9_]/g, '_');
        if (!identifier) {
            return '';
        }
        if (!/^[A-Za-z_]/.test(identifier)) {
            identifier = `mcp_${identifier}`;
        }
        if (pythonReserved.indexOf(identifier) !== -1) {
            identifier = `mcp_${identifier}`;
        }
        return identifier;
    };
    const mcpVariableName = (toolName, commandName) =>
        identifierFrom(toolName) || identifierFrom(commandName) || 'mcp_custom_tool';
    const mergeMcpParams = (commandName, params) => {
        const expression = String(params || '[]').trim();
        const firstParameter = `[${commandName}, "string"]`;
        if (expression.charAt(0) === '[' && expression.charAt(expression.length - 1) === ']') {
            const remaining = expression.slice(1, -1).trim();
            return `[${firstParameter}${remaining ? `, ${remaining}` : ''}]`;
        }
        return `[${firstParameter}] + (${expression || '[]'})`;
    };

    Python.dadablockWonderllm_init = function (block) {
        ensureImports();
        const port = block.getFieldValue('PORT') || '1';
        Python.variables_[objectName] = `${objectName} = Hiwonder_DEV.DEV_LLM(Hiwonder_DEV.Port(${port}))`;
        return '';
    };

    Python.dadablockWonderllm_init_mcp_setting = function () {
        ensureTime();
        const code = mcpOrder.map(key => {
            const name = addMcpConfig(key);
            return `${objectName}.send_message(${name})\ntime.sleep(0.05)`;
        }).join('\n');
        return `${code}\n`;
    };

    Python.dadablockWonderllm_aitv_mcps = function (block) {
        ensureImports();
        const command = block.getFieldValue('CMD') || '1';
        return [addMcpConfig(command), Python.ORDER_ATOMIC];
    };

    Python.dadablockWonderllm_aitv_control = function (block) {
        ensureImports();
        const control = block.getFieldValue('CONTROL') || '1';
        const methods = {'1': 'start', '0': 'stop', '2': 'sleep'};
        const method = methods[control] || methods['1'];
        return `${objectName}.${method}()\n`;
    };

    Python.dadablockWonderllm_select_voice_model = function (block) {
        ensureImports();
        const model = block.getFieldValue('MODEL') || 'volcengine';
        return `${objectName}.set_tts_model(${quote(model)})\n`;
    };

    Python.dadablockWonderllm_init_speech_setting = function (block) {
        ensureTime();
        const appid = valueToCode(block, 'APPID', '""');
        const token = valueToCode(block, 'TOKEN', '""');
        return `${objectName}.send_message({"command": "app_id", "params": ${appid}})\n` +
            'time.sleep(0.05)\n' +
            `${objectName}.send_message({"command": "access_token", "params": ${token}})\n` +
            'time.sleep(0.05)\n';
    };

    Python.dadablockWonderllm_set_speech_person = function (block) {
        ensureImports();
        const person = block.getFieldValue('PERSON') || '湾湾小何';
        return `${objectName}.set_voice(${quote(person)})\n`;
    };

    Python.dadablockWonderllm_set_speech_person_ali = function (block) {
        ensureImports();
        const person = block.getFieldValue('PERSON') || '龙婉';
        return `${objectName}.set_voice(${quote(person)})\n`;
    };

    Python.dadablockWonderllm_speech_text = function (block) {
        ensureImports();
        const text = valueToCode(block, 'TEXT', '""');
        return `${objectName}.tts(${text})\n`;
    };

    Python.dadablockWonderllm_abort_llm = function () {
        ensureImports();
        return `${objectName}.abort()\n`;
    };

    Python.dadablockWonderllm_vision_text = function (block) {
        ensureImports();
        const text = valueToCode(block, 'TEXT', '""');
        return `${objectName}.vision(${text})\n`;
    };

    Python.dadablockWonderllm_aitv_send_msg = function (block) {
        ensureTime();
        const message = valueToCode(block, 'VALUE', '{}');
        return `${objectName}.send_message(${message})\ntime.sleep(0.05)\n`;
    };

    Python.dadablockWonderllm_aitv_send_action = function (block) {
        ensureTime();
        const action = block.getFieldValue('ACTION') || '0';
        const commands = {
            '0': `${objectName}.send_action_finish(${quote('true')})`,
            '1': `${objectName}.send_message(${objectName}.en_message_text_out_dict)`,
            '2': `${objectName}.send_message(${objectName}.di_message_text_out_dict)`
        };
        return `${commands[action] || commands['0']}\ntime.sleep(0.05)\n`;
    };

    Python.dadablockWonderllm_aitv_send_status = function (block) {
        ensureImports();
        const status = valueToCode(block, 'VALUE', '""');
        return `${objectName}.send_status(${status})\n`;
    };

    Python.dadablockWonderllm_get_aitv_message = function () {
        ensureImports();
        return [`${objectName}.get_message()`, Python.ORDER_ATOMIC];
    };

    Python.dadablockWonderllm_get_aitv_status = function () {
        ensureImports();
        return [`${objectName}.status`, Python.ORDER_ATOMIC];
    };

    Python.dadablockWonderllm_aitv_cmds = function (block) {
        ensureImports();
        const command = block.getFieldValue('CMD') || 'straight';
        return [quote(command), Python.ORDER_ATOMIC];
    };

    Python.dadablockWonderllm_aitv_args = function (block) {
        ensureImports();
        const argument = block.getFieldValue('CMD') || 'speed';
        return [quote(argument), Python.ORDER_ATOMIC];
    };

    Python.dadablockWonderllm_mcp_setting = function (block) {
        ensureImports();
        const toolName = valueToCode(block, 'NAME', '""');
        const command = valueToCode(block, 'COMMAND', '""');
        const commandName = valueToCode(block, 'CMDNAME', '""');
        const params = valueToCode(block, 'PARAMS', '[]');
        const blockFlag = block.getFieldValue('BLOCK') || 'true';
        const returnFlag = block.getFieldValue('RETURN') || 'false';
        const variableName = mcpVariableName(toolName, commandName);
        const paramsCode = mergeMcpParams(commandName, params);
        Python.variables_[variableName] = `${variableName} = {"tool_name": ${toolName}, "command": ${command}, "params": ${paramsCode}, "block": ${quote(blockFlag)}, "return": ${quote(returnFlag)}}`;
        return [variableName, Python.ORDER_ATOMIC];
    };

    Python.dadablockWonderllm_mcp_params = function (block) {
        ensureImports();
        const params = block.getFieldValue('TEXT') || '[]';
        return [params, Python.ORDER_ATOMIC];
    };

    return Blockly;
}

exports = registerGenerators;
