/* eslint-disable func-style */
/* eslint-disable max-len */
/* eslint-disable require-jsdoc */
function registerToolboxs () {
    return `
<category name="%{BKY_DADABLOCKTEMPHUMI_CATEGORY}" id="DADABLOCKTEMPHUMI_CATEGORY" colour="#16A085" secondaryColour="#138D75">
    <block type="dadablockTempHumi_read" id="dadablockTempHumi_read">
        <field name="TEMPHUMI">0</field>
        <field name="IICPORT">1</field>
    </block>
</category>`;
}

exports = registerToolboxs;
