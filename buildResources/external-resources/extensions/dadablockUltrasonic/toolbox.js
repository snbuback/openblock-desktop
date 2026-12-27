/* eslint-disable func-style */
/* eslint-disable max-len */
/* eslint-disable require-jsdoc */
function registerToolboxs () {
    return `
<category name="%{BKY_DADABLOCKULTRASONIC_CATEGORY}" id="DADABLOCKULTRASONIC_CATEGORY" colour="#8E44AD" secondaryColour="#7D3C98">
    <block type="dadablockUltrasonic_distance" id="dadablockUltrasonic_distance">
        <field name="PORT">1</field>
    </block>
</category>`;
}

exports = registerToolboxs;
