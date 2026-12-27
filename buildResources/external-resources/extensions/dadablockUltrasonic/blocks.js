/* eslint-disable func-style */
/* eslint-disable max-len */
/* eslint-disable require-jsdoc */
function registerBlocks (Blockly) {
    const colour = '#8E44AD';
    const secondaryColour = '#7D3C98';
    const i2cPorts = [
        ['1', '1'],
        ['2', '2'],
        ['3', '3'],
        ['4', '4']
    ];

    Blockly.Blocks.dadablockUltrasonic_distance = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.DADABLOCKULTRASONIC_DISTANCE,
                args0: [
                    {
                        type: 'field_dropdown',
                        name: 'PORT',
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
