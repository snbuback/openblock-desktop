/* eslint-disable func-style */
/* eslint-disable max-len */
/* eslint-disable require-jsdoc */
function registerBlocks (Blockly) {
    const colour = '#E67E22';
    const secondaryColour = '#D35400';
    const ioPorts = [
        ['5', '5'],
        ['6', '6'],
        ['7', '7'],
        ['8', '8']
    ];

    Blockly.Blocks.dadablockFan_setSpeed = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.DADABLOCKFAN_SETSPEED,
                args0: [
                    {
                        type: 'field_dropdown',
                        name: 'PORT',
                        options: ioPorts
                    },
                    {
                        type: 'input_value',
                        name: 'SPEED'
                    }
                ],
                colour: colour,
                secondaryColour: secondaryColour,
                extensions: ['shape_statement']
            });
        }
    };

    Blockly.Blocks.dadablockFan_speedSlider = {
        init: function () {
            this.jsonInit({
                message0: '%1',
                args0: [
                    {
                        type: 'field_slider',
                        name: 'NUM',
                        value: '80',
                        precision: 1,
                        min: '-100',
                        max: '100'
                    }
                ],
                output: 'Number',
                outputShape: Blockly.OUTPUT_SHAPE_ROUND,
                colour: Blockly.Colours.textField,
                colourSecondary: Blockly.Colours.textField,
                colourTertiary: Blockly.Colours.textField
            });
        }
    };

    return Blockly;
}

exports = registerBlocks;
