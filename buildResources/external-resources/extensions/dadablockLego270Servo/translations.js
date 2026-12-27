/* eslint-disable func-style */
/* eslint-disable require-jsdoc */
/* eslint-disable quotes */
/* eslint-disable quote-props */
/* eslint-disable dot-notation */
/* eslint-disable max-len */
function getInterfaceTranslations () {
    return {
        "en": {
            "dadablockLego270Servo.name": "Dadablock 270° LEGO Servo",
            "dadablockLego270Servo.description": "Control a 270° LEGO servo with the Dadablock Hiwonder firmware."
        },
        "ru": {
            "dadablockLego270Servo.name": "Dadablock 270° сервопривод LEGO",
            "dadablockLego270Servo.description": "Управление 270° сервоприводом LEGO с прошивкой Dadablock Hiwonder."
        },
        "zh-cn": {
            "dadablockLego270Servo.name": "Dadablock 270° LEGO 舵机",
            "dadablockLego270Servo.description": "使用 Dadablock Hiwonder 固件控制 270° LEGO 舵机。"
        },
        "zh-tw": {
            "dadablockLego270Servo.name": "Dadablock 270° LEGO 舵機",
            "dadablockLego270Servo.description": "使用 Dadablock Hiwonder 韌體控制 270° LEGO 舵機。"
        }
    };
}

function registerScratchExtensionTranslations () {
    return {};
}

function registerBlocksMessages (Blockly) {
    const messages = {
        "en": {
            "DADABLOCKLEGO270SERVO_CATEGORY": "Dadablock 270° LEGO Servo",
            "DADABLOCKLEGO270SERVO_SETANGLE": "set 270° servo number (1-6) %1 angle %2 duration (ms) %3"
        },
        "ru": {
            "DADABLOCKLEGO270SERVO_CATEGORY": "Dadablock 270° сервопривод LEGO",
            "DADABLOCKLEGO270SERVO_SETANGLE": "установить 270° сервопривод LEGO номер (1-6) %1 угол %2 длительность (мс) %3"
        },
        "zh-cn": {
            "DADABLOCKLEGO270SERVO_CATEGORY": "Dadablock 270° LEGO 舵机",
            "DADABLOCKLEGO270SERVO_SETANGLE": "设置 270° 舵机编号（1-6）%1 角度为 %2 持续时间（毫秒）为 %3"
        },
        "zh-tw": {
            "DADABLOCKLEGO270SERVO_CATEGORY": "Dadablock 270° LEGO 舵機",
            "DADABLOCKLEGO270SERVO_SETANGLE": "設置 270° 舵機編號（1-6）%1 角度為 %2 持續時間（毫秒）為 %3"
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
