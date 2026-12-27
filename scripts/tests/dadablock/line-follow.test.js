const EXTENSION = 'dadablockLineFollow';
const PREFIX = 'dadablockLineFollow';
const IMPORT = 'import Hiwonder_DEV';

const channelCases = [];
[
    ['1', 1],
    ['2', 2],
    ['3', 4],
    ['4', 8]
].forEach(([channel, mask]) => {
    [0, 1].forEach(status => {
        const comparison = status === 0 ? '== 0' : '> 0';
        channelCases.push({
            name: `channel ${channel} uses mask ${mask} for status ${status}`,
            extension: EXTENSION,
            block: `${PREFIX}_oneStatus`,
            fields: {NUM: channel, LINE: String(status)},
            values: {},
            expect: [
                IMPORT,
                `result = ((linefollow4.get_result_data() & ${mask}) ${comparison})`
            ],
            notExpect: [
                'import time',
                'linefollow4 = Hiwonder_DEV',
                'read_AnalogQuantity'
            ]
        });
    });
});

const analogCase = channel => ({
    name: `analog reporter passes channel ${channel} directly`,
    extension: EXTENSION,
    block: `${PREFIX}_readAnalog`,
    fields: {LINE: channel},
    values: {},
    expect: [IMPORT, `result = (linefollow4.read_AnalogQuantity(${channel}))`],
    notExpect: ['import time', 'linefollow4 = Hiwonder_DEV', 'get_result_data']
});

const patternCases = [
    ['0000', '00'],
    ['0001', '08'],
    ['0010', '04'],
    ['0011', '0c'],
    ['0100', '02'],
    ['0101', '0a'],
    ['0110', '06'],
    ['0111', '0e'],
    ['1000', '01'],
    ['1001', '09'],
    ['1010', '05'],
    ['1011', '0d'],
    ['1100', '03'],
    ['1101', '0b'],
    ['1110', '07'],
    ['1111', '0f']
].map(([bits, mask]) => ({
    name: `pattern ${bits} reverses to mask 0x${mask}`,
    extension: EXTENSION,
    block: `${PREFIX}_pattern`,
    fields: {MATRIX: bits},
    values: {},
    expect: [IMPORT, `result = (0x${mask})`],
    notExpect: ['import time', 'get_result_data', 'linefollow4 = Hiwonder_DEV']
}));

module.exports = [
    {
        name: 'init creates one linefollow4 device on the selected I2C port',
        extension: EXTENSION,
        block: `${PREFIX}_init`,
        fields: {PORT: '4'},
        values: {},
        expect: [
            IMPORT,
            'linefollow4 = Hiwonder_DEV.DEV_LINE_FOLLOW_4(Hiwonder_DEV.Port(4))'
        ],
        notExpect: ['import time', 'get_result_data', 'read_offset', 'DEV_LEDMatrix']
    },
    ...channelCases,
    {
        name: 'full pattern status compares get_result_data to the VALUE expression',
        extension: EXTENSION,
        block: `${PREFIX}_patternStatus`,
        fields: {},
        values: {VALUE: '0x0c'},
        expect: [IMPORT, 'result = (linefollow4.get_result_data() == 0x0c)'],
        notExpect: ['import time', 'linefollow4 = Hiwonder_DEV', 'read_AnalogQuantity']
    },
    {
        name: 'offset reporter calls read_offset',
        extension: EXTENSION,
        block: `${PREFIX}_readOffset`,
        fields: {},
        values: {},
        expect: [IMPORT, 'result = (linefollow4.read_offset())'],
        notExpect: ['import time', 'linefollow4 = Hiwonder_DEV', 'get_result_data']
    },
    {
        name: 'set threshold calls set_ThresholdRatioReg with the VALUE input',
        extension: EXTENSION,
        block: `${PREFIX}_setThreshold`,
        fields: {},
        values: {VALUE: '9'},
        expect: [IMPORT, 'linefollow4.set_ThresholdRatioReg(9)'],
        notExpect: [
            'import time',
            'linefollow4 = Hiwonder_DEV',
            '    linefollow4.set_ThresholdRatioReg'
        ]
    },
    {
        name: 'threshold reporter calls read_ThresholdRatioReg',
        extension: EXTENSION,
        block: `${PREFIX}_getThreshold`,
        fields: {},
        values: {},
        expect: [IMPORT, 'result = (linefollow4.read_ThresholdRatioReg())'],
        notExpect: ['import time', 'linefollow4 = Hiwonder_DEV', 'set_ThresholdRatioReg']
    },
    analogCase('1'),
    analogCase('4'),
    ...patternCases
];
