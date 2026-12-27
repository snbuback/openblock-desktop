const assert = require('assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const {testables} = require('../afterPack');

const {
    findUuidEntries,
    formatUuid,
    patchExecutableUuid,
    uuidForSlice
} = testables;

const ARM64 = 0x0100000c;
const X86_64 = 0x01000007;
const APP_ID = 'openblock.cc.openblock-desktop';
const STOCK_UUID = '77B866CA-ABE3-3562-8B74-634D990E73B4';

const stockBytes = () => Buffer.from(STOCK_UUID.replace(/-/g, ''), 'hex');

const thin = (cpuType, cpuSubtype = 0, withUuid = true) => {
    const commandCount = withUuid ? 2 : 1;
    const commandsSize = withUuid ? 96 : 72;
    const image = Buffer.alloc(32 + commandsSize);
    image.writeUInt32LE(0xfeedfacf, 0);
    image.writeUInt32LE(cpuType, 4);
    image.writeUInt32LE(cpuSubtype, 8);
    image.writeUInt32LE(2, 12);
    image.writeUInt32LE(commandCount, 16);
    image.writeUInt32LE(commandsSize, 20);
    image.writeUInt32LE(0x19, 32);
    image.writeUInt32LE(72, 36);
    if (withUuid) {
        image.writeUInt32LE(0x1b, 104);
        image.writeUInt32LE(24, 108);
        stockBytes().copy(image, 112);
    }
    return image;
};

const universal = parts => {
    const offsets = parts.map((part, index) => 4096 * (index + 1));
    const headerSize = 8 + (parts.length * 20);
    const image = Buffer.alloc(offsets[offsets.length - 1] + parts[parts.length - 1].length);
    image.writeUInt32BE(0xcafebabe, 0);
    image.writeUInt32BE(parts.length, 4);
    parts.forEach((part, index) => {
        const entry = 8 + (index * 20);
        image.writeUInt32BE(part.readUInt32LE(4), entry);
        image.writeUInt32BE(part.readUInt32LE(8), entry + 4);
        image.writeUInt32BE(offsets[index], entry + 8);
        image.writeUInt32BE(part.length, entry + 12);
        image.writeUInt32BE(12, entry + 16);
        part.copy(image, offsets[index]);
    });
    assert.ok(headerSize < offsets[0]);
    return image;
};

const tests = [];
const test = (name, callback) => tests.push({name, callback});

test('UUID derivation is stable, well formed, and app/CPU specific', () => {
    const first = uuidForSlice(APP_ID, ARM64, 0);
    const second = uuidForSlice(APP_ID, ARM64, 0);
    assert.ok(first.equals(second));
    assert.strictEqual(first.length, 16);
    assert.strictEqual(first[6] >> 4, 5);
    assert.strictEqual(first[8] & 0xc0, 0x80);
    assert.ok(!first.equals(uuidForSlice('com.example.other', ARM64, 0)));
    assert.ok(!first.equals(uuidForSlice(APP_ID, X86_64, 0)));
    assert.match(formatUuid(first), /^[0-9A-F]{8}-[0-9A-F]{4}-5[0-9A-F]{3}-[89AB][0-9A-F]{3}-[0-9A-F]{12}$/);
});

test('thin patch changes only LC_UUID and is idempotent', () => {
    const original = thin(ARM64);
    const image = Buffer.from(original);
    const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'openblock-uuid-'));
    const executable = path.join(directory, 'OpenBlockDesktop');
    try {
        fs.writeFileSync(executable, image);
        const first = patchExecutableUuid(executable, APP_ID);
        assert.strictEqual(first.changed, true);
        assert.strictEqual(first.uuids.length, 1);
        assert.strictEqual(first.uuids[0].before, STOCK_UUID);
        assert.notStrictEqual(first.uuids[0].after, STOCK_UUID);
        const patched = fs.readFileSync(executable);
        assert.strictEqual(patched.length, original.length);
        const differences = patched.filter((value, index) => value !== original[index]);
        assert.ok(differences.length <= 16);
        assert.strictEqual(findUuidEntries(patched)[0].uuid, first.uuids[0].after);
        const second = patchExecutableUuid(executable, APP_ID);
        assert.strictEqual(second.changed, false);
        assert.ok(fs.readFileSync(executable).equals(patched));
    } finally {
        fs.rmSync(directory, {recursive: true, force: true});
    }
});

test('universal slices receive distinct deterministic UUIDs', () => {
    const x86 = thin(X86_64, 3);
    const arm = thin(ARM64, 0);
    const image = universal([x86, arm]);
    const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'openblock-uuid-fat-'));
    const executable = path.join(directory, 'OpenBlockDesktop');
    try {
        fs.writeFileSync(executable, image);
        const result = patchExecutableUuid(executable, APP_ID);
        assert.strictEqual(result.uuids.length, 2);
        assert.notStrictEqual(result.uuids[0].after, result.uuids[1].after);
        const entries = findUuidEntries(fs.readFileSync(executable));
        assert.deepStrictEqual(entries.map(entry => entry.cpuType), [X86_64, ARM64]);
        assert.deepStrictEqual(entries.map(entry => entry.uuid), result.uuids.map(entry => entry.after));
        const separateX86 = patchExecutableUuid(executable, APP_ID);
        assert.strictEqual(separateX86.changed, false);
    } finally {
        fs.rmSync(directory, {recursive: true, force: true});
    }
});

test('unsupported input and missing LC_UUID fail closed', () => {
    assert.throws(() => findUuidEntries(Buffer.alloc(64)), /64-bit Mach-O/);
    assert.throws(() => findUuidEntries(thin(ARM64, 0, false)), /no LC_UUID/);
});

test('the real Electron launcher is patched without modifying the source binary', () => {
    const source = path.resolve(__dirname,
        '../../node_modules/electron/dist/Electron.app/Contents/MacOS/Electron');
    const original = fs.readFileSync(source);
    const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'openblock-electron-uuid-'));
    const executable = path.join(directory, 'Electron');
    try {
        fs.writeFileSync(executable, original);
        const before = findUuidEntries(original);
        const result = patchExecutableUuid(executable, APP_ID);
        assert.strictEqual(result.changed, true);
        assert.strictEqual(result.uuids.length, before.length);
        result.uuids.forEach((entry, index) => {
            assert.strictEqual(entry.before, before[index].uuid);
            assert.notStrictEqual(entry.after, entry.before);
        });
        assert.ok(fs.readFileSync(source).equals(original));
        assert.strictEqual(patchExecutableUuid(executable, APP_ID).changed, false);
    } finally {
        fs.rmSync(directory, {recursive: true, force: true});
    }
});

let failures = 0;
tests.forEach(({name, callback}) => {
    try {
        callback();
        console.log(`PASS ${name}`);
    } catch (error) {
        failures += 1;
        console.error(`FAIL ${name}: ${(error && error.stack) || error}`);
    }
});

if (failures > 0) {
    throw new Error(`${failures} afterPack UUID test(s) failed`);
}
console.log(`PASS: ${tests.length} afterPack UUID tests`);
