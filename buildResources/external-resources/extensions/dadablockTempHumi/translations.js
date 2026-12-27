/* eslint-disable func-style */
/* eslint-disable require-jsdoc */
/* eslint-disable quotes */
/* eslint-disable quote-props */
/* eslint-disable dot-notation */
/* eslint-disable max-len */
function getInterfaceTranslations () {
    return {
        "en": {
            "dadablockTempHumi.name": "Dadablock Temperature and Humidity",
            "dadablockTempHumi.description": "Read temperature or humidity from a Dadablock I2C sensor on ports 1-4."
        },
        "ru": {
            "dadablockTempHumi.name": "Температура и влажность Dadablock",
            "dadablockTempHumi.description": "Чтение температуры или влажности с датчика Dadablock I2C на портах 1-4."
        },
        "zh-cn": {
            "dadablockTempHumi.name": "Dadablock 温湿度传感器",
            "dadablockTempHumi.description": "读取连接在端口 1-4 上的 Dadablock I2C 温湿度传感器数据。"
        },
        "zh-tw": {
            "dadablockTempHumi.name": "Dadablock 溫濕度感測器",
            "dadablockTempHumi.description": "讀取連接在埠 1-4 上的 Dadablock I2C 溫濕度感測器資料。"
        }
    };
}

function registerScratchExtensionTranslations () {
    return {};
}

function registerBlocksMessages (Blockly) {
    const messages = {
        "en": {
            "DADABLOCKTEMPHUMI_CATEGORY": "Dadablock Temperature and Humidity",
            "DADABLOCKTEMPHUMI_READ": "read %1 from I2C port %2",
            "DADABLOCKTEMPHUMI_TEMPERATURE": "temperature",
            "DADABLOCKTEMPHUMI_HUMIDITY": "humidity"
        },
        "ru": {
            "DADABLOCKTEMPHUMI_CATEGORY": "Температура и влажность Dadablock",
            "DADABLOCKTEMPHUMI_READ": "прочитать %1 с порта I2C %2",
            "DADABLOCKTEMPHUMI_TEMPERATURE": "температуру",
            "DADABLOCKTEMPHUMI_HUMIDITY": "влажность"
        },
        "zh-cn": {
            "DADABLOCKTEMPHUMI_CATEGORY": "Dadablock 温湿度传感器",
            "DADABLOCKTEMPHUMI_READ": "读取 I2C 端口 %2 的%1",
            "DADABLOCKTEMPHUMI_TEMPERATURE": "温度",
            "DADABLOCKTEMPHUMI_HUMIDITY": "湿度"
        },
        "zh-tw": {
            "DADABLOCKTEMPHUMI_CATEGORY": "Dadablock 溫濕度感測器",
            "DADABLOCKTEMPHUMI_READ": "讀取 I2C 埠 %2 的%1",
            "DADABLOCKTEMPHUMI_TEMPERATURE": "溫度",
            "DADABLOCKTEMPHUMI_HUMIDITY": "濕度"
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
