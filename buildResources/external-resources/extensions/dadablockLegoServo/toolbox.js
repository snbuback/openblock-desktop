/* eslint-disable func-style */
/* eslint-disable max-len */
/* eslint-disable require-jsdoc */
function registerToolboxs () {
    return `
<category name="%{BKY_DADABLOCKLEGOSERVO_CATEGORY}" id="DADABLOCKLEGOSERVO_CATEGORY" colour="#9B59B6" secondaryColour="#8E44AD">
    <block type="dadablockLegoServo_setSpeed" id="dadablockLegoServo_setSpeed">
        <value name="SERVO">
            <shadow type="math_whole_number">
                <field name="NUM">1</field>
            </shadow>
        </value>
        <value name="SPEED">
            <shadow type="dadablockLegoServo_speedSlider">
                <field name="NUM">50</field>
            </shadow>
        </value>
    </block>
</category>`;
}

exports = registerToolboxs;
