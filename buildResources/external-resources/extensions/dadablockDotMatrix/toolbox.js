/* eslint-disable func-style */
/* eslint-disable max-len */
/* eslint-disable require-jsdoc */
function registerToolboxs () {
    const emptyMatrix = '0'.repeat(128);

    return `
<category name="%{BKY_DADABLOCKDOTMATRIX_CATEGORY}" id="DADABLOCKDOTMATRIX_CATEGORY" colour="#9B59B6" secondaryColour="#8E44AD">
    <block type="dadablockDotMatrix_init" id="dadablockDotMatrix_init">
        <field name="PORT">5</field>
    </block>
    <block type="dadablockDotMatrix_setBrightness" id="dadablockDotMatrix_setBrightness">
        <value name="BRIGHT">
            <shadow type="dadablockDotMatrix_brightnessSlider">
                <field name="NUM">8</field>
            </shadow>
        </value>
    </block>
    <block type="dadablockDotMatrix_showNumber" id="dadablockDotMatrix_showNumber">
        <value name="DATA">
            <shadow type="math_number">
                <field name="NUM">0</field>
            </shadow>
        </value>
    </block>
    <block type="dadablockDotMatrix_showString" id="dadablockDotMatrix_showString">
        <value name="XPOS">
            <shadow type="math_whole_number">
                <field name="NUM">0</field>
            </shadow>
        </value>
        <value name="YPOS">
            <shadow type="math_whole_number">
                <field name="NUM">0</field>
            </shadow>
        </value>
        <value name="STR">
            <shadow type="text">
                <field name="TEXT">Hi</field>
            </shadow>
        </value>
    </block>
    <block type="dadablockDotMatrix_scrollString" id="dadablockDotMatrix_scrollString">
        <value name="XPOS">
            <shadow type="math_whole_number">
                <field name="NUM">0</field>
            </shadow>
        </value>
        <value name="YPOS">
            <shadow type="math_whole_number">
                <field name="NUM">0</field>
            </shadow>
        </value>
        <value name="STR">
            <shadow type="text">
                <field name="TEXT">Hi</field>
            </shadow>
        </value>
    </block>
    <block type="dadablockDotMatrix_setPixel" id="dadablockDotMatrix_setPixel">
        <value name="XPOS">
            <shadow type="math_whole_number">
                <field name="NUM">0</field>
            </shadow>
        </value>
        <value name="YPOS">
            <shadow type="math_whole_number">
                <field name="NUM">0</field>
            </shadow>
        </value>
        <field name="LEDSTATUS">1</field>
    </block>
    <block type="dadablockDotMatrix_drawMatrix" id="dadablockDotMatrix_drawMatrix">
        <value name="MATRIX">
            <shadow type="dadablockDotMatrix_matrix">
                <field name="MATRIX">${emptyMatrix}</field>
            </shadow>
        </value>
    </block>
</category>`;
}

exports = registerToolboxs;
