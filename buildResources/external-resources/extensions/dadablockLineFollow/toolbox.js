/* eslint-disable func-style */
/* eslint-disable max-len */
/* eslint-disable require-jsdoc */
function registerToolboxs () {
    return `
<category name="%{BKY_DADABLOCKLINEFOLLOW_CATEGORY}" id="DADABLOCKLINEFOLLOW_CATEGORY" colour="#16A085" secondaryColour="#138D75">
    <block type="dadablockLineFollow_init" id="dadablockLineFollow_init">
        <field name="PORT">1</field>
    </block>
    <block type="dadablockLineFollow_oneStatus" id="dadablockLineFollow_oneStatus">
        <field name="NUM">1</field>
        <field name="LINE">1</field>
    </block>
    <block type="dadablockLineFollow_patternStatus" id="dadablockLineFollow_patternStatus">
        <value name="VALUE">
            <shadow type="dadablockLineFollow_pattern">
                <field name="MATRIX">0000</field>
            </shadow>
        </value>
    </block>
    <block type="dadablockLineFollow_readOffset" id="dadablockLineFollow_readOffset"></block>
    <sep gap="36"/>
    <block type="dadablockLineFollow_setThreshold" id="dadablockLineFollow_setThreshold">
        <value name="VALUE">
            <shadow type="math_whole_number">
                <field name="NUM">6</field>
            </shadow>
        </value>
    </block>
    <block type="dadablockLineFollow_getThreshold" id="dadablockLineFollow_getThreshold"></block>
    <block type="dadablockLineFollow_readAnalog" id="dadablockLineFollow_readAnalog">
        <field name="LINE">1</field>
    </block>
</category>`;
}

exports = registerToolboxs;
