/* eslint-disable func-style */
/* eslint-disable max-len */
/* eslint-disable require-jsdoc */
function registerToolboxs () {
    return `
<category name="%{BKY_DADABLOCKFAN_CATEGORY}" id="DADABLOCKFAN_CATEGORY" colour="#E67E22" secondaryColour="#D35400">
    <block type="dadablockFan_setSpeed" id="dadablockFan_setSpeed">
        <field name="PORT">5</field>
        <value name="SPEED">
            <shadow type="dadablockFan_speedSlider">
                <field name="NUM">80</field>
            </shadow>
        </value>
    </block>
</category>`;
}

exports = registerToolboxs;
