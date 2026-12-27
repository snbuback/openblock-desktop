/* eslint-disable func-style */
/* eslint-disable require-jsdoc */
/* eslint-disable quotes */
/* eslint-disable quote-props */
/* eslint-disable dot-notation */
/* eslint-disable max-len */
function getInterfaceTranslations () {
    return {
        "en": {
            "dadablockLegoServo.name": "Dadablock 360° LEGO Servo",
            "dadablockLegoServo.description": "Control a 360° LEGO servo motor with the Dadablock Hiwonder firmware."
        },
        "ru": {
            "dadablockLegoServo.name": "Dadablock 360° сервопривод LEGO",
            "dadablockLegoServo.description": "Управление 360° сервоприводом LEGO с прошивкой Dadablock Hiwonder."
        },
        "zh-cn": {
            "dadablockLegoServo.name": "Dadablock 360° LEGO 舵机",
            "dadablockLegoServo.description": "使用 Dadablock Hiwonder 固件控制 360° LEGO 舵机电机。"
        },
        "zh-tw": {
            "dadablockLegoServo.name": "Dadablock 360° LEGO 舵機",
            "dadablockLegoServo.description": "使用 Dadablock Hiwonder 韌體控制 360° LEGO 舵機馬達。"
        }
    };
}

function registerScratchExtensionTranslations () {
    return {};
}

function registerBlocksMessages (Blockly) {
    const messages = {
        "en": {
            "DADABLOCKLEGOSERVO_CATEGORY": "Dadablock 360° LEGO Servo",
            "DADABLOCKLEGOSERVO_SETSPEED": "set 360° servo number (1-6) %1 speed %2"
        },
        "ru": {
            "DADABLOCKLEGOSERVO_CATEGORY": "Dadablock 360° сервопривод LEGO",
            "DADABLOCKLEGOSERVO_SETSPEED": "установить 360° сервопривод LEGO номер (1-6) %1 скорость %2"
        },
        "zh-cn": {
            "DADABLOCKLEGOSERVO_CATEGORY": "Dadablock 360° LEGO 舵机",
            "DADABLOCKLEGOSERVO_SETSPEED": "设置 360° 舵机编号（1-6）%1 速度为 %2"
        },
        "zh-tw": {
            "DADABLOCKLEGOSERVO_CATEGORY": "Dadablock 360° LEGO 舵機",
            "DADABLOCKLEGOSERVO_SETSPEED": "設置 360° 舵機編號（1-6）%1 速度為 %2"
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
