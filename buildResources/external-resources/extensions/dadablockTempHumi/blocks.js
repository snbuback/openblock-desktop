/* eslint-disable func-style */
/* eslint-disable max-len */
/* eslint-disable require-jsdoc */
function registerBlocks (Blockly) {
    const colour = '#16A085';
    const secondaryColour = '#138D75';
    const i2cPorts = [
        ['1', '1'],
        ['2', '2'],
        ['3', '3'],
        ['4', '4']
    ];

    Blockly.Blocks.dadablockTempHumi_read = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.DADABLOCKTEMPHUMI_READ,
                args0: [
                    {
                        type: 'field_dropdown',
                        name: 'TEMPHUMI',
                        options: () => [
                            [Blockly.Msg.DADABLOCKTEMPHUMI_TEMPERATURE, '0'],
                            [Blockly.Msg.DADABLOCKTEMPHUMI_HUMIDITY, '1']
                        ]
                    },
                    {
                        type: 'field_dropdown',
                        name: 'IICPORT',
                        options: i2cPorts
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
