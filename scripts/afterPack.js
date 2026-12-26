const {spawnSync} = require('child_process');
const path = require('path');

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
 * Ad-hoc sign macOS builds when electron-builder signing is disabled.
 * Binding the bundle identifier and Info.plist allows macOS Local Network
 * Privacy to recognize the app consistently when launched from Finder.
 * Real certificate signing is always left untouched.
 * @param {object} context - electron-builder after-pack context.
 * @returns {void}
 */
const afterPack = context => {
    if (context.electronPlatformName !== 'darwin') return;

    const options = context.packager.platformSpecificBuildOptions;
    if (!options || options.identity !== null) return;
    if (process.env.CSC_LINK || process.env.CSC_NAME) return;

    const appId = context.packager.config.appId;
    const productName = context.packager.config.productName;
    const appPath = path.join(context.appOutDir, `${productName}.app`);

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
