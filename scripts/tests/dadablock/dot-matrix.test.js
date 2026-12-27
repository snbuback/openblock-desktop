const EXTENSION = 'dadablockDotMatrix';
const PREFIX = 'dadablockDotMatrix';
const IMPORT = 'import Hiwonder_DEV';

const hexTuple = bytes => `(${bytes.map(value => `0x${value.toString(16)}`).join(',')})`;
const zeroRow = '0000000000000000';
const rowWithPixel = column => {
    const row = Array(16).fill('0');
    row[column] = '1';
    return row.join('');
};

const matrixCase = (name, rows, expectedBytes) => ({
    name: `matrix conversion: ${name}`,
    extension: EXTENSION,
    block: `${PREFIX}_matrix`,
    fields: {MATRIX: rows.join('')},
    values: {},
    expect: [
        IMPORT,
        `result = (${hexTuple(expectedBytes)})`
    ],
    notExpect: ['import time', 'tm.drawBitMap', 'DEV_LEDMatrix']
});

const sliderCase = num => ({
    name: `brightness slider emits numeric value ${num}`,
    extension: EXTENSION,
    block: `${PREFIX}_brightnessSlider`,
    fields: {NUM: num},
    values: {},
    expect: [IMPORT, `result = (${num})`],
    notExpect: ['import time', 'setBrightness', 'DEV_LEDMatrix']
});

const diagonalRows = Array.from({length: 8}, (unused, row) => rowWithPixel(row));
const reverseDiagonalRows = Array.from({length: 8}, (unused, row) => rowWithPixel(15 - row));
const secondRowFirstColumnRows = [
    zeroRow,
    rowWithPixel(0),
    zeroRow,
    zeroRow,
    zeroRow,
    zeroRow,
    zeroRow,
    zeroRow
];
const bottomRightRows = Array(7).fill(zeroRow)
    .concat(rowWithPixel(15));
const drawBytes = [0, 255, 1, 128, 2, 4, 8, 16, 32, 64, 3, 5, 6, 7, 9, 10];
const drawTuple = hexTuple(drawBytes);

module.exports = [
    {
        name: 'init creates one tm device on the selected IO port',
        extension: EXTENSION,
        block: `${PREFIX}_init`,
        fields: {PORT: '8'},
        values: {},
        expect: [
            IMPORT,
            'tm = Hiwonder_DEV.DEV_LEDMatrix(Hiwonder_DEV.Port(8))'
        ],
        notExpect: ['import time', 'tm.setBrightness', 'tm.showNum', 'tm.drawStr']
    },
    {
        name: 'brightness uses the shared tm device and BRIGHT value input',
        extension: EXTENSION,
        block: `${PREFIX}_setBrightness`,
        fields: {},
        values: {BRIGHT: '6'},
        expect: [IMPORT, 'tm.setBrightness(6)'],
        notExpect: [
            'import time',
            'tm = Hiwonder_DEV.DEV_LEDMatrix',
            'Hiwonder_DEV.Port',
            '    tm.setBrightness'
        ]
    },
    {
        name: 'show number calls showNum with the DATA value input',
        extension: EXTENSION,
        block: `${PREFIX}_showNumber`,
        fields: {},
        values: {DATA: '42'},
        expect: [IMPORT, 'tm.showNum(42)'],
        notExpect: [
            'import time',
            'tm = Hiwonder_DEV.DEV_LEDMatrix',
            'Hiwonder_DEV.Port',
            '    tm.showNum'
        ]
    },
    {
        name: 'show string calls drawStr without scrolling',
        extension: EXTENSION,
        block: `${PREFIX}_showString`,
        fields: {},
        values: {XPOS: '2', YPOS: '3', STR: '"Hi"'},
        expect: [IMPORT, 'tm.drawStr(2,3,"Hi")'],
        notExpect: [
            'import time',
            'tm = Hiwonder_DEV.DEV_LEDMatrix',
            'True',
            '    tm.drawStr'
        ]
    },
    {
        name: 'scrolling show string passes True to drawStr',
        extension: EXTENSION,
        block: `${PREFIX}_scrollString`,
        fields: {},
        values: {XPOS: '1', YPOS: '2', STR: '"OpenBlock"'},
        expect: [IMPORT, 'tm.drawStr(1,2,"OpenBlock",True)'],
        notExpect: [
            'import time',
            'tm = Hiwonder_DEV.DEV_LEDMatrix',
            '    tm.drawStr'
        ]
    },
    {
        name: 'pixel on calls setLedOnOff with status one',
        extension: EXTENSION,
        block: `${PREFIX}_setPixel`,
        fields: {LEDSTATUS: '1'},
        values: {XPOS: '4', YPOS: '5'},
        expect: [IMPORT, 'tm.setLedOnOff(4,5,1)'],
        notExpect: [
            'import time',
            'tm = Hiwonder_DEV.DEV_LEDMatrix',
            '    tm.setLedOnOff'
        ]
    },
    {
        name: 'pixel off calls setLedOnOff with status zero',
        extension: EXTENSION,
        block: `${PREFIX}_setPixel`,
        fields: {LEDSTATUS: '0'},
        values: {XPOS: '7', YPOS: '6'},
        expect: [IMPORT, 'tm.setLedOnOff(7,6,0)'],
        notExpect: [
            'import time',
            'tm = Hiwonder_DEV.DEV_LEDMatrix',
            '    tm.setLedOnOff'
        ]
    },
    {
        name: 'draw matrix uses valueToCode and has no port initialization',
        extension: EXTENSION,
        block: `${PREFIX}_drawMatrix`,
        fields: {},
        values: {MATRIX: drawTuple},
        expect: [IMPORT, `tm.drawBitMap(${drawTuple})`],
        notExpect: [
            'import time',
            'tm = Hiwonder_DEV.DEV_LEDMatrix',
            'Hiwonder_DEV.Port',
            '    tm.drawBitMap'
        ]
    },
    sliderCase(1),
    sliderCase('8'),
    matrixCase('all clear', Array(8).fill(zeroRow), Array(16).fill(0)),
    matrixCase('all lit', Array(8).fill('1111111111111111'), Array(16).fill(255)),
    matrixCase(
        'diagonal maps each row to bit 1 << row',
        diagonalRows,
        [1, 2, 4, 8, 16, 32, 64, 128, 0, 0, 0, 0, 0, 0, 0, 0]
    ),
    matrixCase(
        'reverse diagonal preserves all sixteen column positions',
        reverseDiagonalRows,
        [0, 0, 0, 0, 0, 0, 0, 0, 128, 64, 32, 16, 8, 4, 2, 1]
    ),
    matrixCase(
        'row one column zero strides by sixteen and sets bit one',
        secondRowFirstColumnRows,
        [2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
    ),
    matrixCase(
        'bottom right pixel sets bit seven of column fifteen',
        bottomRightRows,
        [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 128]
    ),
    matrixCase(
        'alternating columns across every row',
        Array(8).fill('1010101010101010'),
        [255, 0, 255, 0, 255, 0, 255, 0, 255, 0, 255, 0, 255, 0, 255, 0]
    )
];
