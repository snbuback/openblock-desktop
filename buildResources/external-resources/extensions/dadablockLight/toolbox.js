/* eslint-disable func-style */
/* eslint-disable max-len */
/* eslint-disable require-jsdoc */
function registerToolboxs () {
    return `
<category name="%{BKY_DADABLOCKLIGHT_CATEGORY}" id="DADABLOCKLIGHT_CATEGORY" colour="#F1C40F" secondaryColour="#D4AC0D">
    <block type="dadablockLight_read" id="dadablockLight_read">
        <field name="PORT">5</field>
    </block>
</category>`;
}

exports = registerToolboxs;
