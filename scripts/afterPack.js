const {spawnSync} = require('child_process');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const MH_MAGIC_64 = 0xfeedfacf;
const FAT_MAGIC = 0xcafebabe;
const FAT_MAGIC_64 = 0xcafebabf;
const LC_UUID = 0x1b;
const LC_UUID_SIZE = 24;
const MACH_HEADER_64_SIZE = 32;

/**
 * Run a command and fail the build if it cannot be completed.
 * @param {string} command - executable to run.
 * @param {Array<string>} args - command arguments.
 * @returns {void}
 */
const run = (command, args) => {
    const result = spawnSync(command, args, {stdio: 'inherit'});
    if (result.error) throw result.error;
    if (result.signal) {
        throw new Error(`${command} terminated by signal ${result.signal}`);
    }
    if (result.status !== 0) {
        throw new Error(`${command} returned status code ${result.status}`);
    }
};

/**
 * Format 16 UUID bytes in the standard hyphenated representation.
 * @param {Buffer} uuid - UUID bytes.
 * @returns {string} formatted UUID.
 */
const formatUuid = uuid => {
    const hex = uuid.toString('hex').toUpperCase();
    return [
        hex.slice(0, 8),
        hex.slice(8, 12),
        hex.slice(12, 16),
        hex.slice(16, 20),
        hex.slice(20, 32)
    ].join('-');
};

/**
 * Derive a stable RFC 4122 version 5 UUID for one Mach-O slice.
 * @param {string} appId - application bundle identifier.
 * @param {number} cpuType - Mach-O CPU type.
 * @param {number} cpuSubtype - Mach-O CPU subtype.
 * @returns {Buffer} 16 UUID bytes.
 */
const uuidForSlice = (appId, cpuType, cpuSubtype) => {
    const identity = `openblock-desktop/executable-uuid/v1:${appId}:${cpuType}:${cpuSubtype}`;
    const uuid = crypto.createHash('sha1')
        .update(identity, 'utf8')
        .digest()
        .subarray(0, 16);
    uuid[6] = (uuid[6] % 16) + 0x50;
    uuid[8] = (uuid[8] % 64) + 0x80;
    return uuid;
};

/**
 * Read one thin 64-bit Mach-O image and locate its LC_UUID payload.
 * @param {Buffer} image - complete executable image.
 * @param {number} start - offset of the Mach-O header.
 * @returns {object} UUID location and CPU information.
 */
const readThinUuid = (image, start) => {
    if (start + MACH_HEADER_64_SIZE > image.length) {
        throw new Error(`Mach-O header at ${start} is truncated`);
    }

    let littleEndian;
    if (image.readUInt32LE(start) === MH_MAGIC_64) {
        littleEndian = true;
    } else if (image.readUInt32BE(start) === MH_MAGIC_64) {
        littleEndian = false;
    } else {
        throw new Error(`slice at ${start} is not a 64-bit Mach-O image`);
    }

    const read32 = function (offset) {
        return littleEndian ? image.readUInt32LE(offset) : image.readUInt32BE(offset);
    };
    const cpuType = read32(start + 4);
    const cpuSubtype = read32(start + 8);
    const commandCount = read32(start + 16);
    const commandsSize = read32(start + 20);
    const commandsEnd = start + MACH_HEADER_64_SIZE + commandsSize;
    if (commandsEnd > image.length) {
        throw new Error(`load commands at ${start} are truncated`);
    }

    let cursor = start + MACH_HEADER_64_SIZE;
    let uuidOffset = null;
    for (let index = 0; index < commandCount; index += 1) {
        if (cursor + 8 > commandsEnd) {
            throw new Error(`load command at ${cursor} is truncated`);
        }
        const command = read32(cursor);
        const commandSize = read32(cursor + 4);
        if (commandSize < 8 || cursor + commandSize > commandsEnd) {
            throw new Error(`invalid load command size ${commandSize} at ${cursor}`);
        }
        if (command === LC_UUID) {
            if (commandSize !== LC_UUID_SIZE) {
                throw new Error(`LC_UUID at ${cursor} has size ${commandSize}, expected ${LC_UUID_SIZE}`);
            }
            if (uuidOffset !== null) {
                throw new Error(`slice at ${start} contains multiple LC_UUID commands`);
            }
            uuidOffset = cursor + 8;
        }
        cursor += commandSize;
    }
    if (cursor !== commandsEnd) {
        throw new Error(`load command sizes at ${start} do not match sizeofcmds`);
    }
    if (uuidOffset === null) {
        throw new Error(`slice at ${start} has no LC_UUID load command`);
    }

    return {
        offset: uuidOffset,
        cpuType,
        cpuSubtype,
        uuid: formatUuid(image.subarray(uuidOffset, uuidOffset + 16))
    };
};

/**
 * Locate every Mach-O slice and its LC_UUID payload.
 * @param {Buffer} image - complete executable image.
 * @returns {Array<object>} UUID locations and CPU information.
 */
const findUuidEntries = image => {
    if (image.length < 8) {
        throw new Error('file is too small to be a Mach-O image');
    }

    const magicBE = image.readUInt32BE(0);
    const magicLE = image.readUInt32LE(0);
    const fatMagic = magicBE === FAT_MAGIC || magicLE === FAT_MAGIC;
    const fatMagic64 = magicBE === FAT_MAGIC_64 || magicLE === FAT_MAGIC_64;
    if (!fatMagic && !fatMagic64) {
        return [readThinUuid(image, 0)];
    }

    // FAT_MAGIC and FAT_MAGIC_64 are stored big-endian in normal universal
    // binaries. Also accept the byte-swapped forms for completeness.
    const littleEndian = magicBE !== FAT_MAGIC && magicBE !== FAT_MAGIC_64;
    const wide = fatMagic64;
    const read32 = function (offset) {
        return littleEndian ? image.readUInt32LE(offset) : image.readUInt32BE(offset);
    };
    const read64 = function (offset) {
        return littleEndian ? image.readBigUInt64LE(offset) : image.readBigUInt64BE(offset);
    };
    const count = read32(4);
    const entrySize = wide ? 32 : 20;
    const entries = [];
    for (let index = 0; index < count; index += 1) {
        const archOffset = 8 + (index * entrySize);
        if (archOffset + entrySize > image.length) {
            throw new Error(`fat architecture entry ${index} is truncated`);
        }
        const sliceOffset = wide ? Number(read64(archOffset + 8)) : read32(archOffset + 8);
        entries.push(readThinUuid(image, sliceOffset));
    }
    if (entries.length === 0) {
        throw new Error('universal image contains no architecture slices');
    }
    return entries;
};

/**
 * Give a packaged main executable its own stable UUID, once per CPU slice.
 * @param {string} executablePath - path to the main executable.
 * @param {string} appId - application bundle identifier.
 * @returns {object} patch result and before/after UUIDs.
 */
const patchExecutableUuid = (executablePath, appId) => {
    if (!appId) throw new Error('appId is required to derive the executable UUID');
    const image = fs.readFileSync(executablePath);
    const entries = findUuidEntries(image);
    let changed = false;
    const uuids = entries.map(entry => {
        const next = uuidForSlice(appId, entry.cpuType, entry.cpuSubtype);
        const after = formatUuid(next);
        if (after !== entry.uuid) {
            next.copy(image, entry.offset);
            changed = true;
        }
        return {
            cpuType: entry.cpuType,
            cpuSubtype: entry.cpuSubtype,
            before: entry.uuid,
            after
        };
    });
    if (changed) fs.writeFileSync(executablePath, image);
    return {changed, uuids};
};

/**
 * Patch the launcher UUID before signing, then ad-hoc sign macOS builds when
 * electron-builder signing is disabled. Electron's stock launcher UUID is
 * shared by every app on the same Electron release; macOS Local Network
 * Privacy can consequently apply another Electron app's allow/deny decision.
 * Deriving the UUID from appId and CPU information keeps it unique to this app
 * but stable across releases and product-name changes. Real certificate
 * signing is left to electron-builder and always covers the patched binary.
 * @param {object} context - electron-builder after-pack context.
 * @returns {void}
 */
const afterPack = context => {
    if (context.electronPlatformName !== 'darwin') return;

    const options = context.packager.platformSpecificBuildOptions;
    if (!options) return;

    const appId = context.packager.config.appId;
    const productName = context.packager.config.productName;
    const appPath = path.join(context.appOutDir, `${productName}.app`);
    const executablePath = path.join(appPath, 'Contents', 'MacOS', productName);
    const result = patchExecutableUuid(executablePath, appId);
    result.uuids.forEach(entry => {
        console.log(`Launcher UUID (${entry.cpuType}/${entry.cpuSubtype}): ${entry.before} -> ${entry.after}`);
    });

    // A real identity is applied by electron-builder after this hook.
    if (options.identity !== null) return;
    if (process.env.CSC_LINK || process.env.CSC_NAME) return;

    // DMG filesystems do not preserve these AppleDouble metadata files as
    // ordinary files. Remove only that metadata before sealing the bundle.
    run('find', [appPath, '-type', 'f', '-name', '._*', '-delete']);

    // Nested helpers and tools also need signatures in this bundle layout.
    console.log(`Ad-hoc signing ${appPath} with identifier ${appId}`);
    run('codesign', [
        '--force',
        '--deep',
        '--identifier', appId,
        '--sign', '-',
        appPath
    ]);
};

exports.default = afterPack;
exports.testables = {
    findUuidEntries,
    formatUuid,
    patchExecutableUuid,
    uuidForSlice
};
