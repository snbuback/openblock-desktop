/* eslint-disable func-style */
/* eslint-disable max-len */
/* eslint-disable require-jsdoc */
function registerBlocks (Blockly) {
    const colour = '#16A085';
    const secondaryColour = '#138D75';
    const iicPorts = [
        ['1', '1'],
        ['2', '2'],
        ['3', '3'],
        ['4', '4']
    ];
    const channels = [
        ['1', '1'],
        ['2', '2'],
        ['3', '3'],
        ['4', '4']
    ];
    const lineStates = () => [
        [Blockly.Msg.DADABLOCKLINEFOLLOW_OFF, '0'],
        [Blockly.Msg.DADABLOCKLINEFOLLOW_ON, '1']
    ];

    class DadablockLinePatternField extends Blockly.FieldMatrix {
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
    DadablockLinePatternField.fromJson = options => {
        const size = options.width * options.height;
        const field = new DadablockLinePatternField(
            '0'.repeat(size), options.width, options.height);
        field.setValue(options.matrix || '0'.repeat(size));
        return field;
    };
    Blockly.Field.register('field_dadablock_line_pattern', DadablockLinePatternField);

    Blockly.Blocks.dadablockLineFollow_init = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.DADABLOCKLINEFOLLOW_INIT,
                args0: [
                    {
                        type: 'field_dropdown',
                        name: 'PORT',
                        options: iicPorts
                    }
                ],
                colour: colour,
                secondaryColour: secondaryColour,
                extensions: ['shape_statement']
            });
        }
    };

    Blockly.Blocks.dadablockLineFollow_oneStatus = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.DADABLOCKLINEFOLLOW_ONESTATUS,
                args0: [
                    {
                        type: 'field_dropdown',
                        name: 'NUM',
                        options: channels
                    },
                    {
                        type: 'field_dropdown',
                        name: 'LINE',
                        options: lineStates
                    }
                ],
                colour: colour,
                secondaryColour: secondaryColour,
                extensions: ['output_boolean']
            });
        }
    };

    Blockly.Blocks.dadablockLineFollow_patternStatus = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.DADABLOCKLINEFOLLOW_PATTERNSTATUS,
                args0: [
                    {
                        type: 'input_value',
                        name: 'VALUE'
                    }
                ],
                colour: colour,
                secondaryColour: secondaryColour,
                extensions: ['output_boolean']
            });
        }
    };

    Blockly.Blocks.dadablockLineFollow_readOffset = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.DADABLOCKLINEFOLLOW_READOFFSET,
                colour: colour,
                secondaryColour: secondaryColour,
                extensions: ['output_number']
            });
        }
    };

    Blockly.Blocks.dadablockLineFollow_setThreshold = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.DADABLOCKLINEFOLLOW_SETTHRESHOLD,
                args0: [
                    {
                        type: 'input_value',
                        name: 'VALUE'
                    }
                ],
                colour: colour,
                secondaryColour: secondaryColour,
                extensions: ['shape_statement']
            });
        }
    };

    Blockly.Blocks.dadablockLineFollow_getThreshold = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.DADABLOCKLINEFOLLOW_GETTHRESHOLD,
                colour: colour,
                secondaryColour: secondaryColour,
                extensions: ['output_number']
            });
        }
    };

    Blockly.Blocks.dadablockLineFollow_readAnalog = {
        init: function () {
            this.jsonInit({
                message0: Blockly.Msg.DADABLOCKLINEFOLLOW_READANALOG,
                args0: [
                    {
                        type: 'field_dropdown',
                        name: 'LINE',
                        options: channels
                    }
                ],
                colour: colour,
                secondaryColour: secondaryColour,
                extensions: ['output_number']
            });
        }
    };

    Blockly.Blocks.dadablockLineFollow_pattern = {
        init: function () {
            this.jsonInit({
                message0: '%1',
                args0: [
                    {
                        type: 'field_dadablock_line_pattern',
                        name: 'MATRIX',
                        matrix: '0000',
                        width: 4,
                        height: 1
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
