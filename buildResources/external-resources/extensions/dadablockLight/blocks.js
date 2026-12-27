/* eslint-disable func-style */
/* eslint-disable max-len */
/* eslint-disable require-jsdoc */
function registerBlocks (Blockly) {
    const colour = '#F1C40F';
    const secondaryColour = '#D4AC0D';
    const ioPorts = [
        ['5', '5'],
        ['6', '6'],
        ['7', '7'],
        ['8', '8']
    ];

    Blockly.Blocks.dadablockLight_read = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.DADABLOCKLIGHT_READ,
                args0: [
                    {
                        type: 'field_dropdown',
                        name: 'PORT',
                        options: ioPorts
                    }
                ],
                colour: colour,
                secondaryColour: secondaryColour,
                extensions: ['output_number']
            });
        }
    };

    return Blockly;
}

exports = registerBlocks;
