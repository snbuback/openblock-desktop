/* eslint-disable func-style */
/* eslint-disable require-jsdoc */
/* eslint-disable quotes */
/* eslint-disable quote-props */
/* eslint-disable dot-notation */
/* eslint-disable max-len */
function getInterfaceTranslations () {
    return {
        "en": {
            "dadablockFan.name": "Dadablock Fan",
            "dadablockFan.description": "Control a Dadablock black fan module on IO ports 5-8."
        },
        "ru": {
            "dadablockFan.name": "Вентилятор Dadablock",
            "dadablockFan.description": "Управление чёрным вентилятором Dadablock на портах IO 5-8."
        },
        "zh-cn": {
            "dadablockFan.name": "Dadablock 风扇模块",
            "dadablockFan.description": "控制连接在 IO 端口 5-8 上的 Dadablock 黑色风扇模块。"
        },
        "zh-tw": {
            "dadablockFan.name": "Dadablock 風扇模組",
            "dadablockFan.description": "控制連接在 IO 埠 5-8 上的 Dadablock 黑色風扇模組。"
        }
    };
}

function registerScratchExtensionTranslations () {
    return {};
}

function registerBlocksMessages (Blockly) {
    const messages = {
        "en": {
            "DADABLOCKFAN_CATEGORY": "Dadablock Fan",
            "DADABLOCKFAN_SETSPEED": "set fan port %1 speed to %2"
        },
        "ru": {
            "DADABLOCKFAN_CATEGORY": "Вентилятор Dadablock",
            "DADABLOCKFAN_SETSPEED": "установить скорость вентилятора на порту %1 равной %2"
        },
        "zh-cn": {
            "DADABLOCKFAN_CATEGORY": "Dadablock 风扇模块",
            "DADABLOCKFAN_SETSPEED": "设置风扇端口 %1 的速度为 %2"
        },
        "zh-tw": {
            "DADABLOCKFAN_CATEGORY": "Dadablock 風扇模組",
            "DADABLOCKFAN_SETSPEED": "設置風扇埠 %1 的速度為 %2"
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
