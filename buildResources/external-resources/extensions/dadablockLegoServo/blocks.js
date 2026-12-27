/* eslint-disable func-style */
/* eslint-disable max-len */
/* eslint-disable require-jsdoc */
function registerBlocks (Blockly) {
    const colour = '#9B59B6';
    const secondaryColour = '#8E44AD';

    Blockly.Blocks.dadablockLegoServo_setSpeed = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.DADABLOCKLEGOSERVO_SETSPEED,
                args0: [
                    {
                        type: 'input_value',
                        name: 'SERVO',
                        check: 'Number'
                    },
                    {
                        type: 'input_value',
                        name: 'SPEED',
                        check: 'Number'
                    }
                ],
                colour: colour,
                secondaryColour: secondaryColour,
                extensions: ['shape_statement']
            });
        }
    };

    Blockly.Blocks.dadablockLegoServo_speedSlider = {
        init: function () {
            this.jsonInit({
                message0: '%1',
                args0: [
                    {
                        type: 'field_slider',
                        name: 'NUM',
                        value: '50',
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
