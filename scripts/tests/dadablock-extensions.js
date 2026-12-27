/* eslint-disable global-require */
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const formatMessage = require('format-message');
const OpenBlockDevice = require('openblock-resource/src/device');
const OpenBlockExtension = require('openblock-resource/src/extension');
const {run} = require('./dadablock/harness');

const EXPECTED_BLOCKS = {
    dadablockWonderllmOffline: 16,
    dadablockWonderllm: 19,
    dadablockDotMatrix: 7,
    dadablockFan: 1,
    dadablockLight: 1,
    dadablockUltrasonic: 1,
    dadablockTempHumi: 1,
    dadablockLineFollow: 7,
    dadablockLegoServo: 1,
    dadablockLego270Servo: 1
};

const resourceRoot = path.resolve(__dirname, '../../buildResources/external-resources');
const deviceRoot = path.join(resourceRoot, 'devices/dadablock');
const device = require(path.join(deviceRoot, 'index.js'))();
assert.strictEqual(device.name, 'Dadablock');
assert.strictEqual(device.deviceId, 'dadablock_microPythonEsp32');
assert.strictEqual(device.deviceExtensionsCompatible, 'microPythonEsp32');
['iconURL', 'connectionIconURL', 'connectionSmallIconURL'].forEach(property => {
    assert.ok(fs.existsSync(path.join(deviceRoot, device[property])),
        `Dadablock device is missing ${property}`);
});
console.log('PASS Dadablock device descriptor and icons');

const resourceMessages = formatMessage.namespace();
resourceMessages.setup({locale: 'en'});
const assembledDevices = new OpenBlockDevice().assembleData(resourceRoot, resourceMessages);
const assembledDevice = assembledDevices.find(item => item.deviceId === device.deviceId);
assert.ok(assembledDevice, 'OpenBlock device assembler did not return Dadablock');
assert.strictEqual(assembledDevice.iconURL,
    path.join('devices', 'dadablock', device.iconURL));
console.log('PASS Dadablock OpenBlock resource assembly');

const suiteRoot = path.join(__dirname, 'dadablock');
const suiteFiles = fs.readdirSync(suiteRoot)
    .filter(file => file.endsWith('.test.js'))
    .sort();

let blockCount = 0;
let testCount = 0;
const syntaxMessages = [];
const coveredExtensions = new Set();

suiteFiles.forEach(file => {
    const testCases = require(path.join(suiteRoot, file));
    const extension = testCases[0] && testCases[0].extension;
    if (!extension || !EXPECTED_BLOCKS[extension]) {
        throw new Error(`${file} does not identify a supported Dadablock extension`);
    }
    coveredExtensions.add(extension);
    const result = run(extension, testCases);
    if (result.blockCount !== EXPECTED_BLOCKS[extension]) {
        throw new Error(`${extension} has ${result.blockCount} toolbox blocks; ` +
            `expected ${EXPECTED_BLOCKS[extension]}`);
    }
    blockCount += result.blockCount;
    testCount += result.testCount;
    syntaxMessages.push(`${extension}: ${result.syntaxResult}`);
    console.log(`PASS ${extension}: ${result.blockCount} blocks, ` +
        `${result.testCount} generator tests`);
});

Object.keys(EXPECTED_BLOCKS).forEach(extension => {
    if (!coveredExtensions.has(extension)) {
        throw new Error(`Missing test suite for ${extension}`);
    }
});

const assembledExtensions = new OpenBlockExtension()
    .assembleData(resourceRoot, resourceMessages)
    .filter(extension => EXPECTED_BLOCKS[extension.extensionId]);
assert.strictEqual(assembledExtensions.length, Object.keys(EXPECTED_BLOCKS).length);
assembledExtensions.forEach(extension => {
    assert.deepStrictEqual(extension.supportDevice, ['dadablock_microPythonEsp32']);
    assert.strictEqual(extension.blocks,
        path.join('extensions', extension.extensionId, 'blocks.js'));
    assert.strictEqual(extension.generator,
        path.join('extensions', extension.extensionId, 'generator.js'));
});
console.log('PASS Dadablock extension resource assembly');

if (blockCount !== 55) {
    throw new Error(`Validated ${blockCount} toolbox blocks instead of 55`);
}

console.log(`\n${syntaxMessages.join('\n')}`);
console.log(`PASS: ${blockCount} blocks and ${testCount} generator/Python-syntax tests`);
