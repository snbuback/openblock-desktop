/* eslint-disable func-style */
/* eslint-disable require-jsdoc */
/* eslint-disable quotes */
/* eslint-disable quote-props */
/* eslint-disable dot-notation */
/* eslint-disable max-len */
function getInterfaceTranslations () {
    return {
        "en": {
            "dadablockUltrasonic.name": "Dadablock Ultrasonic Sensor",
            "dadablockUltrasonic.description": "Measure distance with a Dadablock I2C ultrasonic sensor on ports 1-4."
        },
        "ru": {
            "dadablockUltrasonic.name": "Ультразвуковой датчик Dadablock",
            "dadablockUltrasonic.description": "Измерение расстояния ультразвуковым датчиком Dadablock I2C на портах 1-4."
        },
        "zh-cn": {
            "dadablockUltrasonic.name": "Dadablock 超声波传感器",
            "dadablockUltrasonic.description": "使用连接在端口 1-4 上的 Dadablock I2C 超声波传感器测量距离。"
        },
        "zh-tw": {
            "dadablockUltrasonic.name": "Dadablock 超音波感測器",
            "dadablockUltrasonic.description": "使用連接在埠 1-4 上的 Dadablock I2C 超音波感測器測量距離。"
        }
    };
}

function registerScratchExtensionTranslations () {
    return {};
}

function registerBlocksMessages (Blockly) {
    const messages = {
        "en": {
            "DADABLOCKULTRASONIC_CATEGORY": "Dadablock Ultrasonic",
            "DADABLOCKULTRASONIC_DISTANCE": "distance (cm) from obstacle I2C port %1"
        },
        "ru": {
            "DADABLOCKULTRASONIC_CATEGORY": "Ультразвуковой датчик Dadablock",
            "DADABLOCKULTRASONIC_DISTANCE": "расстояние (см) до препятствия на порту I2C %1"
        },
        "zh-cn": {
            "DADABLOCKULTRASONIC_CATEGORY": "Dadablock 超声波传感器",
            "DADABLOCKULTRASONIC_DISTANCE": "I2C 端口 %1 上超声波传感器与障碍物的距离（厘米）"
        },
        "zh-tw": {
            "DADABLOCKULTRASONIC_CATEGORY": "Dadablock 超音波感測器",
            "DADABLOCKULTRASONIC_DISTANCE": "I2C 埠 %1 上超音波感測器與障礙物的距離（公分）"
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
