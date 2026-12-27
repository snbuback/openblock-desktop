/* eslint-disable func-style */
/* eslint-disable require-jsdoc */
/* eslint-disable quotes */
/* eslint-disable quote-props */
/* eslint-disable dot-notation */
/* eslint-disable max-len */
function getInterfaceTranslations () {
    return {
        "en": {
            "dadablockLineFollow.name": "Dadablock 4-Channel Line Follower",
            "dadablockLineFollow.description": "Read a Dadablock four-channel line follower on I2C ports 1-4."
        },
        "ru": {
            "dadablockLineFollow.name": "Dadablock 4-канальный датчик линии",
            "dadablockLineFollow.description": "Чтение четырёхканального датчика линии Dadablock на портах I2C 1-4."
        },
        "zh-cn": {
            "dadablockLineFollow.name": "Dadablock 四路巡线传感器",
            "dadablockLineFollow.description": "读取连接在 I2C 端口 1-4 上的 Dadablock 四路巡线传感器。"
        },
        "zh-tw": {
            "dadablockLineFollow.name": "Dadablock 四路巡線感測器",
            "dadablockLineFollow.description": "讀取連接在 I2C 埠 1-4 上的 Dadablock 四路巡線感測器。"
        }
    };
}

function registerScratchExtensionTranslations () {
    return {};
}

function registerBlocksMessages (Blockly) {
    const messages = {
        "en": {
            "DADABLOCKLINEFOLLOW_CATEGORY": "Dadablock 4-Channel Line Follower",
            "DADABLOCKLINEFOLLOW_INIT": "initialize 4-channel line follower at I2C port %1",
            "DADABLOCKLINEFOLLOW_ONESTATUS": "line follower channel %1 detects %2",
            "DADABLOCKLINEFOLLOW_PATTERNSTATUS": "line follower matches pattern %1",
            "DADABLOCKLINEFOLLOW_READOFFSET": "get line follower offset",
            "DADABLOCKLINEFOLLOW_SETTHRESHOLD": "set line follower threshold weight ratio (1-9) to %1",
            "DADABLOCKLINEFOLLOW_GETTHRESHOLD": "get line follower threshold weight ratio (1-9)",
            "DADABLOCKLINEFOLLOW_READANALOG": "get line follower channel %1 analog value (0-100)",
            "DADABLOCKLINEFOLLOW_OFF": "◌",
            "DADABLOCKLINEFOLLOW_ON": "●"
        },
        "ru": {
            "DADABLOCKLINEFOLLOW_CATEGORY": "Dadablock 4-канальный датчик линии",
            "DADABLOCKLINEFOLLOW_INIT": "инициализировать 4-канальный датчик линии на порту I2C %1",
            "DADABLOCKLINEFOLLOW_ONESTATUS": "канал %1 датчика линии обнаруживает %2",
            "DADABLOCKLINEFOLLOW_PATTERNSTATUS": "датчик линии соответствует шаблону %1",
            "DADABLOCKLINEFOLLOW_READOFFSET": "получить смещение датчика линии",
            "DADABLOCKLINEFOLLOW_SETTHRESHOLD": "установить весовой коэффициент порога датчика линии (1-9) равным %1",
            "DADABLOCKLINEFOLLOW_GETTHRESHOLD": "получить весовой коэффициент порога датчика линии (1-9)",
            "DADABLOCKLINEFOLLOW_READANALOG": "получить аналоговое значение (0-100) канала %1 датчика линии",
            "DADABLOCKLINEFOLLOW_OFF": "◌",
            "DADABLOCKLINEFOLLOW_ON": "●"
        },
        "zh-cn": {
            "DADABLOCKLINEFOLLOW_CATEGORY": "Dadablock 四路巡线传感器",
            "DADABLOCKLINEFOLLOW_INIT": "初始化 I2C 端口 %1 上的四路巡线传感器",
            "DADABLOCKLINEFOLLOW_ONESTATUS": "巡线传感器通道 %1 检测到 %2",
            "DADABLOCKLINEFOLLOW_PATTERNSTATUS": "巡线传感器匹配图案 %1",
            "DADABLOCKLINEFOLLOW_READOFFSET": "获取巡线传感器偏移值",
            "DADABLOCKLINEFOLLOW_SETTHRESHOLD": "设置巡线识别阈值权重比（1-9）为 %1",
            "DADABLOCKLINEFOLLOW_GETTHRESHOLD": "获取巡线识别阈值权重比（1-9）",
            "DADABLOCKLINEFOLLOW_READANALOG": "获取巡线传感器通道 %1 的 AD 值（0-100）",
            "DADABLOCKLINEFOLLOW_OFF": "◌",
            "DADABLOCKLINEFOLLOW_ON": "●"
        },
        "zh-tw": {
            "DADABLOCKLINEFOLLOW_CATEGORY": "Dadablock 四路巡線感測器",
            "DADABLOCKLINEFOLLOW_INIT": "初始化 I2C 埠 %1 上的四路巡線感測器",
            "DADABLOCKLINEFOLLOW_ONESTATUS": "巡線感測器通道 %1 偵測到 %2",
            "DADABLOCKLINEFOLLOW_PATTERNSTATUS": "巡線感測器符合圖案 %1",
            "DADABLOCKLINEFOLLOW_READOFFSET": "取得巡線感測器偏移值",
            "DADABLOCKLINEFOLLOW_SETTHRESHOLD": "設定巡線辨識閾值權重比（1-9）為 %1",
            "DADABLOCKLINEFOLLOW_GETTHRESHOLD": "取得巡線辨識閾值權重比（1-9）",
            "DADABLOCKLINEFOLLOW_READANALOG": "取得巡線感測器通道 %1 的 AD 值（0-100）",
            "DADABLOCKLINEFOLLOW_OFF": "◌",
            "DADABLOCKLINEFOLLOW_ON": "●"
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
