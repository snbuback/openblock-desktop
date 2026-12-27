/* eslint-disable func-style */
/* eslint-disable require-jsdoc */
/* eslint-disable quotes */
/* eslint-disable quote-props */
/* eslint-disable dot-notation */
/* eslint-disable max-len */
function getInterfaceTranslations () {
    return {
        "en": {
            "dadablockLight.name": "Dadablock Light Sensor",
            "dadablockLight.description": "Read a Dadablock light sensor on IO ports 5-8."
        },
        "ru": {
            "dadablockLight.name": "Датчик освещённости Dadablock",
            "dadablockLight.description": "Чтение датчика освещённости Dadablock на портах IO 5-8."
        },
        "zh-cn": {
            "dadablockLight.name": "Dadablock 光线传感器",
            "dadablockLight.description": "读取连接在 IO 端口 5-8 上的 Dadablock 光线传感器。"
        },
        "zh-tw": {
            "dadablockLight.name": "Dadablock 光線感測器",
            "dadablockLight.description": "讀取連接在 IO 埠 5-8 上的 Dadablock 光線感測器。"
        }
    };
}

function registerScratchExtensionTranslations () {
    return {};
}

function registerBlocksMessages (Blockly) {
    const messages = {
        "en": {
            "DADABLOCKLIGHT_CATEGORY": "Dadablock Light",
            "DADABLOCKLIGHT_READ": "light sensor port %1 brightness"
        },
        "ru": {
            "DADABLOCKLIGHT_CATEGORY": "Освещённость Dadablock",
            "DADABLOCKLIGHT_READ": "яркость датчика освещённости на порту %1"
        },
        "zh-cn": {
            "DADABLOCKLIGHT_CATEGORY": "Dadablock 光线传感器",
            "DADABLOCKLIGHT_READ": "光线传感器端口 %1 的亮度"
        },
        "zh-tw": {
            "DADABLOCKLIGHT_CATEGORY": "Dadablock 光線感測器",
            "DADABLOCKLIGHT_READ": "光線感測器埠 %1 的亮度"
        }
    };

    Object.keys(messages).forEach(locale => {
        if (Blockly.ScratchMsgs.locales[locale]) {
            Object.assign(Blockly.ScratchMsgs.locales[locale], messages[locale]);
        }
    });
    return Blockly;
}

if (typeof module !== 'undefined') {
    module.exports = {getInterfaceTranslations, registerBlocksMessages};
}
exports = registerScratchExtensionTranslations;
exports = registerBlocksMessages;
