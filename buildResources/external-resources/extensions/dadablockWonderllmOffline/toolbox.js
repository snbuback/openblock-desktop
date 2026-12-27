/* eslint-disable func-style */
/* eslint-disable max-len */
/* eslint-disable require-jsdoc */
function registerToolboxs () {
    return `
<category name="%{BKY_DADABLOCKWONDERLLMOFFLINE_CATEGORY}" id="DADABLOCKWONDERLLMOFFLINE_CATEGORY" colour="#4C97A8" secondaryColour="#37737F">
    <block type="dadablockWonderllmOffline_init" id="dadablockWonderllmOffline_init">
        <field name="PORT">1</field>
    </block>
    <block type="dadablockWonderllmOffline_change_mode" id="dadablockWonderllmOffline_change_mode">
        <field name="MODE">0</field>
    </block>
    <block type="dadablockWonderllmOffline_get_mode" id="dadablockWonderllmOffline_get_mode">
        <field name="MODE">0</field>
    </block>
    <block type="dadablockWonderllmOffline_face_detect" id="dadablockWonderllmOffline_face_detect"></block>
    <block type="dadablockWonderllmOffline_face_position" id="dadablockWonderllmOffline_face_position">
        <field name="POS">0</field>
    </block>
    <block type="dadablockWonderllmOffline_color_index" id="dadablockWonderllmOffline_color_index">
        <field name="COLOR">0</field>
    </block>
    <block type="dadablockWonderllmOffline_color_list" id="dadablockWonderllmOffline_color_list"></block>
    <block type="dadablockWonderllmOffline_color_detect" id="dadablockWonderllmOffline_color_detect">
        <field name="COLOR">0</field>
    </block>
    <block type="dadablockWonderllmOffline_color_position" id="dadablockWonderllmOffline_color_position">
        <field name="COLOR">0</field>
        <field name="POS">0</field>
    </block>
    <block type="dadablockWonderllmOffline_set_color_thresh" id="dadablockWonderllmOffline_set_color_thresh">
        <field name="COLOR">0</field>
        <value name="VALUE1"><shadow type="math_number"><field name="NUM">0</field></shadow></value>
        <value name="VALUE2"><shadow type="math_number"><field name="NUM">10</field></shadow></value>
        <value name="VALUE3"><shadow type="math_number"><field name="NUM">0</field></shadow></value>
        <value name="VALUE4"><shadow type="math_number"><field name="NUM">100</field></shadow></value>
        <value name="VALUE5"><shadow type="math_number"><field name="NUM">0</field></shadow></value>
        <value name="VALUE6"><shadow type="math_number"><field name="NUM">100</field></shadow></value>
    </block>
    <block type="dadablockWonderllmOffline_get_color_thresh" id="dadablockWonderllmOffline_get_color_thresh">
        <field name="COLOR">0</field>
        <field name="HSV">0</field>
    </block>
    <block type="dadablockWonderllmOffline_get_asr" id="dadablockWonderllmOffline_get_asr"></block>
    <block type="dadablockWonderllmOffline_speech_cmd" id="dadablockWonderllmOffline_speech_cmd">
        <field name="WORD">1</field>
    </block>
    <block type="dadablockWonderllmOffline_speech_cmd_number" id="dadablockWonderllmOffline_speech_cmd_number">
        <value name="NUM"><shadow type="math_number"><field name="NUM">1</field></shadow></value>
    </block>
    <block type="dadablockWonderllmOffline_speech_play" id="dadablockWonderllmOffline_speech_play">
        <field name="WORD">1</field>
    </block>
    <block type="dadablockWonderllmOffline_speech_play_number" id="dadablockWonderllmOffline_speech_play_number">
        <value name="NUM"><shadow type="math_number"><field name="NUM">1</field></shadow></value>
    </block>
</category>`;
}

exports = registerToolboxs;
