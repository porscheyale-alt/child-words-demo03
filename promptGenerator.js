// 提示词生成器 - 根据主题和标题生成完整的AI绘图提示词

/**
 * 生成儿童识字小报的完整提示词
 * @param {string} theme 主题/场景
 * @param {string} title 小报标题
 * @returns {string} 完整的提示词
 */
function generatePrompt(theme, title) {
    // 获取主题词汇
    const themeData = getThemeVocabulary(theme);
    if (!themeData) {
        throw new Error(`未找到主题"${theme}"的词汇数据`);
    }

    const { vocabulary } = themeData;

    // 获取所有词汇并限制数量
    const allWords = [
        ...vocabulary.core.slice(0, 3),
        ...vocabulary.items.slice(0, 5),
        ...vocabulary.environment.slice(0, 3)
    ];

      // 生成完整的提示词（基于原始文档）
    const prompt = `请生成一张儿童识字小报《${title}》，主题：${theme}。

# 一、小报标题区
《${title}》

# 二、小报主体
展示${theme}场景中的各种物品和文字，以卡通插画形式呈现。

## 基础词汇区（拼音学习）
${vocabulary.core.map(word => `• ${word.chinese}（${word.pinyin}）`).join('\n')}

## 常见物品区（生活认知）
${vocabulary.items.slice(0, 5).map(word => `• ${word.chinese}（${word.pinyin}）`).join('\n')}

## 环境设施区（场景认知）
${vocabulary.environment.slice(0, 3).map(word => `• ${word.chinese}（word.pinyin}）`).join('\n')}

# 三、画面要求
1. 整体采用儿童绘本插画风格，色彩明亮鲜艳
2. 每个中文词汇上方或下方都要标注正确的拼音
3. 字体大小适合5-9岁儿童阅读
4. A4竖版版式（3:4比例）
5. 布局清晰，避免文字重叠
6. 温馨友好的氛围

# 四、设计风格
- 可爱卡通风格，类似迪士尼或宫崎骏画风
- 线条圆润，色彩柔和
- 背景简洁，突出主体内容
- 教育性与艺术性并重

请确保生成的图片是一张完整的中文识字小报，包含标题、三个词汇区域，以及对应的拼音标注。`;

    return prompt;
}

/**
 * 生成简化版提示词（用于快速预览）
 * @param {string} theme 主题
 * @param {string} title 标题
 * @returns {string} 简化的提示词
 */
function generateSimplePrompt(theme, title) {
    const themeData = getThemeVocabulary(theme);
    if (!themeData) return `儿童识字小报：${title}`;

    const allWords = [
        ...themeData.vocabulary.core,
        ...themeData.vocabulary.items,
        ...themeData.vocabulary.environment
    ];

    return `儿童识字小报《${title}》，主题：${theme}。
场景：卡通插画风格的${theme}，明亮温暖。
包含词汇：${allWords.slice(0, 10).map(w => w.chinese).join('、')}等。
每个物体都有拼音标注。
儿童绘本风格，色彩鲜艳，A4竖版。`;
}

/**
 * 验证提示词参数
 * @param {string} theme 主题
 * @param {string} title 标题
 * @returns {Object} 验证结果
 */
function validatePromptParams(theme, title) {
    const errors = [];

    if (!theme) {
        errors.push('主题不能为空');
    } else if (!getThemeVocabulary(theme)) {
        errors.push(`不支持的主题"${theme}"，请选择：${getAllThemes().join('、')}`);
    }

    if (!title) {
        errors.push('标题不能为空');
    } else if (title.length > 20) {
        errors.push('标题长度不能超过20个字符');
    }

    return {
        isValid: errors.length === 0,
        errors: errors
    };
}

// 导出函数
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        generatePrompt,
        generateSimplePrompt,
        validatePromptParams
    };
} else {
    window.generatePrompt = generatePrompt;
    window.generateSimplePrompt = generateSimplePrompt;
    window.validatePromptParams = validatePromptParams;
}