const path = require('path');
const fs = require('fs-extra');

const source = path.resolve(__dirname, '../buildResources/external-resources');
const destination = process.argv[2] ?
    path.resolve(process.argv[2]) :
    path.resolve(__dirname, '../external-resources');

if (!fs.existsSync(source)) {
    throw new Error(`Custom external-resource directory does not exist: ${source}`);
}

fs.copySync(source, destination, {
    overwrite: true,
    errorOnExist: false
});

console.log(`Copied custom external resources from ${source} to ${destination}`);
