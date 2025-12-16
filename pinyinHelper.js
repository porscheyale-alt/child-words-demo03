// 拼音处理工具

/**
 * 将汉字转换为拼音（简化版，使用预定义映射）
 * 实际项目中建议使用专业的拼音库如 pinyin-pro
 */
const pinyinMap = {
    // 常用字映射示例
    '爸': 'bà',
    '妈': 'mā',
    '宝': 'bǎo',
    '爷': 'yé',
    '奶': 'nǎi',
    '老': 'lǎo',
    '师': 'shī',
    '学': 'xué',
    '生': 'shēng',
    '医': 'yī',
    '院': 'yuàn',
    '护': 'hù',
    '士': 'shì',
    '超': 'chāo',
    '市': 'shì',
    '公': 'gōng',
    '园': 'yuán',
    '家': 'jiā',
    '庭': 'tíng',
    '动': 'dòng',
    '物': 'wù',
    '园': 'yuán',
    '消': 'xiāo',
    '防': 'fáng',
    '站': 'zhàn',
    '图': 'tú',
    '书': 'shū',
    '馆': 'guǎn'
};

/**
 * 简单的汉字转拼音
 * @param {string} text 中文文本
 * @returns {string} 拼音文本
 */
function toPinyin(text) {
    if (!text) return '';

    return text.split('').map(char => {
        return pinyinMap[char] || char;
    }).join(' ');
}

/**
 * 生成带声调的拼音显示
 * @param {string} pinyin 不带声调的拼音
 * @param {number} tone 声调（1-4）
 * @returns {string} 带声调的拼音
 */
function addTone(pinyin, tone) {
    if (!pinyin) return '';

    const toneMarks = {
        'a': ['ā', 'á', 'ǎ', 'à'],
        'e': ['ē', 'é', 'ě', 'è'],
        'i': ['ī', 'í', 'ǐ', 'ì'],
        'o': ['ō', 'ó', 'ǒ', 'ò'],
        'u': ['ū', 'ú', 'ǔ', 'ù'],
        'ü': ['ǖ', 'ǘ', 'ǚ', 'ǜ'],
        'A': ['Ā', 'Á', 'Ǎ', 'À'],
        'E': ['Ē', 'É', 'Ě', 'È'],
        'I': ['Ī', 'Í', 'Ǐ', 'Ì'],
        'O': ['Ō', 'Ó', 'Ǒ', 'Ò'],
        'U': ['Ū', 'Ú', 'Ǔ', 'Ù']
    };

    if (!tone || tone < 1 || tone > 4) return pinyin;

    // 找到需要加声调的元音
    let result = pinyin;
    const vowels = ['a', 'e', 'i', 'o', 'u', 'ü'];

    // 按优先级查找元音
    for (let char of pinyin) {
        if (vowels.includes(char)) {
            const marks = toneMarks[char];
            if (marks) {
                result = pinyin.replace(char, marks[tone - 1]);
                break;
            }
        }
    }

    return result;
}

/**
 * 格式化词汇显示
 * @param {Object} word 词汇对象 {chinese, pinyin}
 * @returns {Object} 格式化后的词汇
 */
function formatWord(word) {
    return {
        chinese: word.chinese,
        pinyin: word.pinyin || toPinyin(word.chinese)
    };
}

/**
 * 检查浏览器是否支持语音合成
 * @returns {boolean} 是否支持
 */
function isSpeechSynthesisSupported() {
    return 'speechSynthesis' in window;
}

/**
 * 朗读中文文本
 * @param {string} text 要朗读的文本
 * @param {Object} options 选项
 */
function speak(text, options = {}) {
    if (!isSpeechSynthesisSupported()) {
        console.warn('浏览器不支持语音合成功能');
        return;
    }

    const utterance = new SpeechSynthesisUtterance(text);

    // 设置默认参数
    utterance.lang = 'zh-CN';
    utterance.rate = options.rate || 0.8;
    utterance.pitch = options.pitch || 1;
    utterance.volume = options.volume || 1;

    // 如果提供了语音，使用指定的语音
    if (options.voice) {
        utterance.voice = options.voice;
    }

    // 事件监听
    utterance.onstart = () => {
        if (options.onStart) options.onStart();
    };

    utterance.onend = () => {
        if (options.onEnd) options.onEnd();
    };

    utterance.onerror = (event) => {
        console.error('语音合成错误:', event);
        if (options.onError) options.onError(event);
    };

    // 停止当前语音并开始新的
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
}

/**
 * 停止语音朗读
 */
function stopSpeaking() {
    if (isSpeechSynthesisSupported()) {
        window.speechSynthesis.cancel();
    }
}

/**
 * 获取可用的中文语音列表
 * @returns {Array} 语音列表
 */
function getChineseVoices() {
    if (!isSpeechSynthesisSupported()) return [];

    const voices = window.speechSynthesis.getVoices();
    return voices.filter(voice =>
        voice.lang.includes('zh') ||
        voice.lang.includes('CN') ||
        voice.name.includes('Chinese')
    );
}

// 确保语音列表已加载
if (isSpeechSynthesisSupported()) {
    window.speechSynthesis.getVoices();
    window.speechSynthesis.onvoiceschanged = () => {
        window.speechSynthesis.getVoices();
    };
}

// 导出函数
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        toPinyin,
        addTone,
        formatWord,
        isSpeechSynthesisSupported,
        speak,
        stopSpeaking,
        getChineseVoices
    };
} else {
    window.pinyinHelper = {
        toPinyin,
        addTone,
        formatWord,
        isSpeechSynthesisSupported,
        speak,
        stopSpeaking,
        getChineseVoices
    };
}