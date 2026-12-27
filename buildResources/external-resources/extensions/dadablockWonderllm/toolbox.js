/* eslint-disable func-style */
/* eslint-disable max-len */
/* eslint-disable require-jsdoc */
function registerToolboxs () {
    return `
<category name="%{BKY_DADABLOCKWONDERLLM_CATEGORY}" id="DADABLOCKWONDERLLM_CATEGORY" colour="#8064A2" secondaryColour="#5F4A78">
    <block type="dadablockWonderllm_init" id="dadablockWonderllm_init">
        <field name="PORT">1</field>
    </block>
    <block type="dadablockWonderllm_init_mcp_setting" id="dadablockWonderllm_init_mcp_setting"></block>
    <block type="dadablockWonderllm_aitv_mcps" id="dadablockWonderllm_aitv_mcps">
        <field name="CMD">1</field>
    </block>
    <block type="dadablockWonderllm_aitv_control" id="dadablockWonderllm_aitv_control">
        <field name="CONTROL">1</field>
    </block>
    <block type="dadablockWonderllm_select_voice_model" id="dadablockWonderllm_select_voice_model">
        <field name="MODEL">volcengine</field>
    </block>
    <block type="dadablockWonderllm_init_speech_setting" id="dadablockWonderllm_init_speech_setting">
        <value name="APPID"><shadow type="text"><field name="TEXT"> </field></shadow></value>
        <value name="TOKEN"><shadow type="text"><field name="TEXT"> </field></shadow></value>
    </block>
    <block type="dadablockWonderllm_set_speech_person" id="dadablockWonderllm_set_speech_person">
        <field name="PERSON">湾湾小何</field>
    </block>
    <block type="dadablockWonderllm_set_speech_person_ali" id="dadablockWonderllm_set_speech_person_ali">
        <field name="PERSON">龙婉</field>
    </block>
    <block type="dadablockWonderllm_speech_text" id="dadablockWonderllm_speech_text">
        <value name="TEXT"><shadow type="text"><field name="TEXT"> </field></shadow></value>
    </block>
    <block type="dadablockWonderllm_abort_llm" id="dadablockWonderllm_abort_llm"></block>
    <block type="dadablockWonderllm_vision_text" id="dadablockWonderllm_vision_text">
        <value name="TEXT"><shadow type="text"><field name="TEXT"> </field></shadow></value>
    </block>
    <block type="dadablockWonderllm_aitv_send_msg" id="dadablockWonderllm_aitv_send_msg">
        <value name="VALUE"><shadow type="text"><field name="TEXT"> </field></shadow></value>
    </block>
    <block type="dadablockWonderllm_aitv_send_action" id="dadablockWonderllm_aitv_send_action">
        <field name="ACTION">0</field>
    </block>
    <block type="dadablockWonderllm_aitv_send_status" id="dadablockWonderllm_aitv_send_status">
        <value name="VALUE"><shadow type="text"><field name="TEXT"> </field></shadow></value>
    </block>
    <block type="dadablockWonderllm_get_aitv_message" id="dadablockWonderllm_get_aitv_message"></block>
    <block type="dadablockWonderllm_get_aitv_status" id="dadablockWonderllm_get_aitv_status"></block>
    <block type="dadablockWonderllm_aitv_cmds" id="dadablockWonderllm_aitv_cmds">
        <field name="CMD">straight</field>
    </block>
    <block type="dadablockWonderllm_aitv_args" id="dadablockWonderllm_aitv_args">
        <field name="CMD">speed</field>
    </block>
    <block type="dadablockWonderllm_mcp_setting" id="dadablockWonderllm_mcp_setting">
        <value name="NAME"><shadow type="text"><field name="TEXT">self.robot.setMove</field></shadow></value>
        <value name="COMMAND"><shadow type="text"><field name="TEXT">Move the robot</field></shadow></value>
        <value name="CMDNAME"><shadow type="text"><field name="TEXT">setMove</field></shadow></value>
        <value name="PARAMS">
            <shadow type="dadablockWonderllm_mcp_params">
                <field name="TEXT">[["direction", "int", "0", "0", "2"], ["time", "int", "2", "0", "10"]]</field>
            </shadow>
        </value>
        <field name="BLOCK">true</field>
        <field name="RETURN">false</field>
    </block>
</category>`;
}

exports = registerToolboxs;
