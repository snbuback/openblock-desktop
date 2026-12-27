/* eslint-disable func-style */
/* eslint-disable max-len */
/* eslint-disable require-jsdoc */
function registerBlocks (Blockly) {
    const colour = '#9B59B6';
    const secondaryColour = '#8E44AD';
    const ioPorts = [
        ['5', '5'],
        ['6', '6'],
        ['7', '7'],
        ['8', '8']
    ];

    class DadablockDotMatrixField extends Blockly.FieldMatrix {
        setValue (matrix) {
            // The compressed base constructor calls setValue before zeros_ exists.
            if (this.zeros_) {
                super.setValue(matrix);
            }
        }

        updateMatrix_ () {
            // SVG state is unavailable until the field is attached to a block.
            if (this.sourceBlock_) {
                super.updateMatrix_();
            }
        }
    }
    DadablockDotMatrixField.fromJson = options => {
        const size = options.width * options.height;
        const field = new DadablockDotMatrixField(
            '0'.repeat(size), options.width, options.height);
        field.setValue(options.matrix || '0'.repeat(size));
        return field;
    };
    Blockly.Field.register('field_dadablock_dot_matrix', DadablockDotMatrixField);

    Blockly.Blocks.dadablockDotMatrix_init = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.DADABLOCKDOTMATRIX_INIT,
                args0: [
                    {
                        type: 'field_dropdown',
                        name: 'PORT',
                        options: ioPorts
                    }
                ],
                colour: colour,
                secondaryColour: secondaryColour,
                extensions: ['shape_statement']
            });
        }
    };

    Blockly.Blocks.dadablockDotMatrix_setBrightness = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.DADABLOCKDOTMATRIX_SETBRIGHTNESS,
                args0: [
                    {
                        type: 'input_value',
                        name: 'BRIGHT'
                    }
                ],
                colour: colour,
                secondaryColour: secondaryColour,
                extensions: ['shape_statement']
            });
        }
    };

    Blockly.Blocks.dadablockDotMatrix_showNumber = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.DADABLOCKDOTMATRIX_SHOWNUMBER,
                args0: [
                    {
                        type: 'input_value',
                        name: 'DATA'
                    }
                ],
                colour: colour,
                secondaryColour: secondaryColour,
                extensions: ['shape_statement']
            });
        }
    };

    Blockly.Blocks.dadablockDotMatrix_showString = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.DADABLOCKDOTMATRIX_SHOWSTRING,
                args0: [
                    {
                        type: 'input_value',
                        name: 'XPOS'
                    },
                    {
                        type: 'input_value',
                        name: 'YPOS'
                    },
                    {
                        type: 'input_value',
                        name: 'STR'
                    }
                ],
                colour: colour,
                secondaryColour: secondaryColour,
                extensions: ['shape_statement']
            });
        }
    };

    Blockly.Blocks.dadablockDotMatrix_scrollString = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.DADABLOCKDOTMATRIX_SCROLLSTRING,
                args0: [
                    {
                        type: 'input_value',
                        name: 'XPOS'
                    },
                    {
                        type: 'input_value',
                        name: 'YPOS'
                    },
                    {
                        type: 'input_value',
                        name: 'STR'
                    }
                ],
                colour: colour,
                secondaryColour: secondaryColour,
                extensions: ['shape_statement']
            });
        }
    };

    Blockly.Blocks.dadablockDotMatrix_setPixel = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.DADABLOCKDOTMATRIX_SETPIXEL,
                args0: [
                    {
                        type: 'input_value',
                        name: 'XPOS'
                    },
                    {
                        type: 'input_value',
                        name: 'YPOS'
                    },
                    {
                        type: 'field_dropdown',
                        name: 'LEDSTATUS',
                        options: () => [
                            [Blockly.Msg.DADABLOCKDOTMATRIX_ON, '1'],
                            [Blockly.Msg.DADABLOCKDOTMATRIX_OFF, '0']
                        ]
                    }
                ],
                colour: colour,
                secondaryColour: secondaryColour,
                extensions: ['shape_statement']
            });
        }
    };

    Blockly.Blocks.dadablockDotMatrix_drawMatrix = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.DADABLOCKDOTMATRIX_DRAWMATRIX,
                args0: [
                    {
                        type: 'input_value',
                        name: 'MATRIX'
                    }
                ],
                colour: colour,
                secondaryColour: secondaryColour,
                extensions: ['shape_statement']
            });
        }
    };

    Blockly.Blocks.dadablockDotMatrix_brightnessSlider = {
        init: function () {
            this.jsonInit({
                message0: '%1',
                args0: [
                    {
                        type: 'field_slider',
                        name: 'NUM',
                        value: '8',
                        precision: 1,
                        min: '1',
                        max: '8'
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

    Blockly.Blocks.dadablockDotMatrix_matrix = {
        init: function () {
            this.jsonInit({
                message0: '%1',
                args0: [
                    {
                        type: 'field_dadablock_dot_matrix',
                        name: 'MATRIX',
                        matrix: '0'.repeat(128),
                        width: 16,
                        height: 8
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
