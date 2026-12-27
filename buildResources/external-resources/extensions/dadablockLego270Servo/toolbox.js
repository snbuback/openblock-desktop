/* eslint-disable func-style */
/* eslint-disable max-len */
/* eslint-disable require-jsdoc */
function registerToolboxs () {
    return `
<category name="%{BKY_DADABLOCKLEGO270SERVO_CATEGORY}" id="DADABLOCKLEGO270SERVO_CATEGORY" colour="#3498DB" secondaryColour="#2980B9">
    <block type="dadablockLego270Servo_setAngle" id="dadablockLego270Servo_setAngle">
        <value name="SERVO">
            <shadow type="math_whole_number">
                <field name="NUM">1</field>
            </shadow>
        </value>
        <value name="ANGLE">
            <shadow type="dadablockLego270Servo_angleSlider">
                <field name="NUM">135</field>
            </shadow>
        </value>
        <value name="TIME">
            <shadow type="math_whole_number">
                <field name="NUM">100</field>
            </shadow>
        </value>
    </block>
</category>`;
}

exports = registerToolboxs;
