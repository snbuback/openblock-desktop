/* eslint-disable func-style */
/* eslint-disable max-len */
/* eslint-disable require-jsdoc */
function registerBlocks (Blockly) {
    const colour = '#3498DB';
    const secondaryColour = '#2980B9';

    Blockly.Blocks.dadablockLego270Servo_setAngle = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.DADABLOCKLEGO270SERVO_SETANGLE,
                args0: [
                    {
                        type: 'input_value',
                        name: 'SERVO',
                        check: 'Number'
                    },
                    {
                        type: 'input_value',
                        name: 'ANGLE',
                        check: 'Number'
                    },
                    {
                        type: 'input_value',
                        name: 'TIME',
                        check: 'Number'
                    }
                ],
                colour: colour,
                secondaryColour: secondaryColour,
                extensions: ['shape_statement']
            });
        }
    };

    Blockly.Blocks.dadablockLego270Servo_angleSlider = {
        init: function () {
            this.jsonInit({
                message0: '%1',
                args0: [
                    {
                        type: 'field_slider',
                        name: 'NUM',
                        value: '135',
                        precision: 1,
                        min: '0',
                        max: '270'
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
