/* eslint-disable func-style */
/* eslint-disable require-jsdoc */
/* eslint-disable quotes */
/* eslint-disable quote-props */
/* eslint-disable dot-notation */
/* eslint-disable max-len */
function getInterfaceTranslations () {
    return {
        "en": {
            "dadablockDotMatrix.name": "Dadablock Dot Matrix",
            "dadablockDotMatrix.description": "Control a Dadablock 16x8 dot matrix module on IO ports 5-8."
        },
        "ru": {
            "dadablockDotMatrix.name": "Dadablock Dot Matrix",
            "dadablockDotMatrix.description": "Управление матрицей Dadablock 16x8 на портах IO 5-8."
        },
        "zh-cn": {
            "dadablockDotMatrix.name": "Dadablock 点阵模块",
            "dadablockDotMatrix.description": "控制连接在 IO 端口 5-8 上的 Dadablock 16x8 点阵模块。"
        },
        "zh-tw": {
            "dadablockDotMatrix.name": "Dadablock 點陣模組",
            "dadablockDotMatrix.description": "控制連接在 IO 埠 5-8 上的 Dadablock 16x8 點陣模組。"
        }
    };
}

function registerScratchExtensionTranslations () {
    return {};
}

function registerBlocksMessages (Blockly) {
    const messages = {
        "en": {
            "DADABLOCKDOTMATRIX_CATEGORY": "Dadablock Dot Matrix",
            "DADABLOCKDOTMATRIX_INIT": "initialize dot matrix at IO port %1",
            "DADABLOCKDOTMATRIX_SETBRIGHTNESS": "set dot matrix brightness (1-8) to %1",
            "DADABLOCKDOTMATRIX_SHOWNUMBER": "show number %1 on dot matrix",
            "DADABLOCKDOTMATRIX_SHOWSTRING": "dot matrix at x %1 y %2 show string %3",
            "DADABLOCKDOTMATRIX_SCROLLSTRING": "dot matrix at x %1 y %2 scroll string %3",
            "DADABLOCKDOTMATRIX_SETPIXEL": "set dot matrix pixel x %1 y %2 to %3",
            "DADABLOCKDOTMATRIX_DRAWMATRIX": "draw on dot matrix %1",
            "DADABLOCKDOTMATRIX_ON": "on",
            "DADABLOCKDOTMATRIX_OFF": "off"
        },
        "ru": {
            "DADABLOCKDOTMATRIX_CATEGORY": "Dadablock Dot Matrix",
            "DADABLOCKDOTMATRIX_INIT": "инициализировать матрицу на порту IO %1",
            "DADABLOCKDOTMATRIX_SETBRIGHTNESS": "установить яркость матрицы (1-8) равной %1",
            "DADABLOCKDOTMATRIX_SHOWNUMBER": "показать число %1 на матрице",
            "DADABLOCKDOTMATRIX_SHOWSTRING": "матрица x %1 y %2 показать строку %3",
            "DADABLOCKDOTMATRIX_SCROLLSTRING": "матрица x %1 y %2 прокрутить строку %3",
            "DADABLOCKDOTMATRIX_SETPIXEL": "установить пиксель матрицы x %1 y %2 в состояние %3",
            "DADABLOCKDOTMATRIX_DRAWMATRIX": "нарисовать на матрице %1",
            "DADABLOCKDOTMATRIX_ON": "вкл",
            "DADABLOCKDOTMATRIX_OFF": "выкл"
        },
        "zh-cn": {
            "DADABLOCKDOTMATRIX_CATEGORY": "Dadablock 点阵模块",
            "DADABLOCKDOTMATRIX_INIT": "初始化 IO 端口 %1 上的点阵模块",
            "DADABLOCKDOTMATRIX_SETBRIGHTNESS": "设置点阵亮度（1-8）为 %1",
            "DADABLOCKDOTMATRIX_SHOWNUMBER": "在点阵上显示数字 %1",
            "DADABLOCKDOTMATRIX_SHOWSTRING": "在点阵坐标 x %1、y %2 显示字符串 %3",
            "DADABLOCKDOTMATRIX_SCROLLSTRING": "在点阵坐标 x %1、y %2 滚动显示字符串 %3",
            "DADABLOCKDOTMATRIX_SETPIXEL": "设置点阵坐标 x %1、y %2 的像素为 %3",
            "DADABLOCKDOTMATRIX_DRAWMATRIX": "在点阵上绘制 %1",
            "DADABLOCKDOTMATRIX_ON": "亮",
            "DADABLOCKDOTMATRIX_OFF": "灭"
        },
        "zh-tw": {
            "DADABLOCKDOTMATRIX_CATEGORY": "Dadablock 點陣模組",
            "DADABLOCKDOTMATRIX_INIT": "初始化 IO 埠 %1 上的點陣模組",
            "DADABLOCKDOTMATRIX_SETBRIGHTNESS": "設置點陣亮度（1-8）為 %1",
            "DADABLOCKDOTMATRIX_SHOWNUMBER": "在點陣上顯示數字 %1",
            "DADABLOCKDOTMATRIX_SHOWSTRING": "在點陣座標 x %1、y %2 顯示字串 %3",
            "DADABLOCKDOTMATRIX_SCROLLSTRING": "在點陣座標 x %1、y %2 捲動顯示字串 %3",
            "DADABLOCKDOTMATRIX_SETPIXEL": "設置點陣座標 x %1、y %2 的像素為 %3",
            "DADABLOCKDOTMATRIX_DRAWMATRIX": "在點陣上繪製 %1",
            "DADABLOCKDOTMATRIX_ON": "亮",
            "DADABLOCKDOTMATRIX_OFF": "滅"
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
