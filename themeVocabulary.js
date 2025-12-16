// 主题词汇库 - 包含各主题的词汇和标题建议
const themeVocabulary = {
    // 超市主题
    "超市": {
        titles: ["走进超市", "快乐购物", "超市探险记", "小小购物家"],
        vocabulary: {
            core: [
                { chinese: "收银员", pinyin: "shōu yín yuán" },
                { chinese: "货架", pinyin: "huò jià" },
                { chinese: "购物车", pinyin: "gòu wù chē" },
                { chinese: "收银台", pinyin: "shōu yín tái" },
                { chinese: "保安", pinyin: "bǎo ān" }
            ],
            items: [
                { chinese: "苹果", pinyin: "píng guǒ" },
                { chinese: "牛奶", pinyin: "niú nǎi" },
                { chinese: "面包", pinyin: "miàn bāo" },
                { chinese: "鸡蛋", pinyin: "jī dàn" },
                { chinese: "蔬菜", pinyin: "shū cài" },
                { chinese: "水果", pinyin: "shuǐ guǒ" },
                { chinese: "糖果", pinyin: "táng guǒ" },
                { chinese: "饼干", pinyin: "bǐng gān" },
                { chinese: "可乐", pinyin: "kě lè" },
                { chinese: "书包", pinyin: "shū bāo" },
                { chinese: "玩具", pinyin: "wán jù" }
            ],
            environment: [
                { chinese: "出口", pinyin: "chū kǒu" },
                { chinese: "入口", pinyin: "rù kǒu" },
                { chinese: "灯", pinyin: "dēng" },
                { chinese: "墙", pinyin: "qiáng" },
                { chinese: "门", pinyin: "mén" },
                { chinese: "电梯", pinyin: "diàn tī" },
                { chinese: "价格标签", pinyin: "jià gé biāo qiān" }
            ]
        }
    },

    // 医院主题
    "医院": {
        titles: ["快乐医院", "医院小帮手", "健康守护站", "小小医生"],
        vocabulary: {
            core: [
                { chinese: "医生", pinyin: "yī shēng" },
                { chinese: "护士", pinyin: "hù shi" },
                { chinese: "病人", pinyin: "bìng rén" },
                { chinese: "挂号处", pinyin: "guà hào chù" },
                { chinese: "药方", pinyin: "yào fāng" }
            ],
            items: [
                { chinese: "听诊器", pinyin: "tīng zhěn qì" },
                { chinese: "体温计", pinyin: "tǐ wēn jì" },
                { chinese: "药片", pinyin: "yào piàn" },
                { chinese: "针筒", pinyin: "zhēn tǒng" },
                { chinese: "绷带", pinyin: "bēng dài" },
                { chinese: "轮椅", pinyin: "lún yǐ" },
                { chinese: "病床", pinyin: "bìng chuáng" },
                { chinese: "口罩", pinyin: "kǒu zhào" },
                { chinese: "洗手液", pinyin: "xǐ shǒu yè" },
                { chinese: "病历本", pinyin: "bìng lì běn" }
            ],
            environment: [
                { chinese: "急诊室", pinyin: "jí zhěn shì" },
                { chinese: "病房", pinyin: "bìng fáng" },
                { chinese: "药房", pinyin: "yào fáng" },
                { chinese: "手术室", pinyin: "shǒu shù shì" },
                { chinese: "候诊区", pinyin: "hòu zhěn qū" },
                { chinese: "指示牌", pinyin: "zhǐ shì pái" }
            ]
        }
    },

    // 公园主题
    "公园": {
        titles: ["公园奇遇", "快乐公园", "公园一日游", "小小探险家"],
        vocabulary: {
            core: [
                { chinese: "花", pinyin: "huā" },
                { chinese: "树", pinyin: "shù" },
                { chinese: "草地", pinyin: "cǎo dì" },
                { chinese: "小路", pinyin: "xiǎo lù" },
                { chinese: "湖", pinyin: "hú" }
            ],
            items: [
                { chinese: "滑梯", pinyin: "huá tī" },
                { chinese: "秋千", pinyin: "qiū qiān" },
                { chinese: "跷跷板", pinyin: "qiāo qiāo bǎn" },
                { chinese: "长椅", pinyin: "cháng yǐ" },
                { chinese: "垃圾桶", pinyin: "lā jī tǒng" },
                { chinese: "自行车", pinyin: "zì xíng chē" },
                { chinese: "风筝", pinyin: "fēng zheng" },
                { chinese: "皮球", pinyin: "pí qiú" },
                { chinese: "小鸟", pinyin: "xiǎo niǎo" },
                { chinese: "蝴蝶", pinyin: "hú dié" },
                { chinese: "蜜蜂", pinyin: "mì fēng" }
            ],
            environment: [
                { chinese: "大门", pinyin: "dà mén" },
                { chinese: "亭子", pinyin: "tíng zi" },
                { chinese: "桥", pinyin: "qiáo" },
                { chinese: "喷泉", pinyin: "pēn quán" },
                { chinese: "路灯", pinyin: "lù dēng" },
                { chinese: "指示牌", pinyin: "zhǐ shì pái" }
            ]
        }
    },

    // 学校主题
    "学校": {
        titles: ["我的学校", "快乐校园", "上学真有趣", "小小读书郎"],
        vocabulary: {
            core: [
                { chinese: "老师", pinyin: "lǎo shī" },
                { chinese: "学生", pinyin: "xué shēng" },
                { chinese: "教室", pinyin: "jiào shì" },
                { chinese: "黑板", pinyin: "hēi bǎn" },
                { chinese: "讲台", pinyin: "jiǎng tái" }
            ],
            items: [
                { chinese: "书包", pinyin: "shū bāo" },
                { chinese: "铅笔", pinyin: "qiān bǐ" },
                { chinese: "橡皮", pinyin: "xiàng pí" },
                { chinese: "课本", pinyin: "kè běn" },
                { chinese: "作业本", pinyin: "zuò yè běn" },
                { chinese: "课桌", pinyin: "kè zhuō" },
                { chinese: "椅子", pinyin: "yǐ zi" },
                { chinese: "足球", pinyin: "zú qiú" },
                { chinese: "篮球", pinyin: "lán qiú" },
                { chinese: "奖状", pinyin: "jiǎng zhuàng" }
            ],
            environment: [
                { chinese: "操场", pinyin: "cāo chǎng" },
                { chinese: "图书馆", pinyin: "tú shū guǎn" },
                { chinese: "食堂", pinyin: "shí táng" },
                { chinese: "校门", pinyin: "xiào mén" },
                { chinese: "旗杆", pinyin: "qí gān" },
                { chinese: "走廊", pinyin: "zǒu láng" },
                { chinese: "办公室", pinyin: "bàn gōng shì" }
            ]
        }
    },

    // 家庭主题
    "家庭": {
        titles: ["我的家", "幸福家庭", "我爱我家", "家庭乐园"],
        vocabulary: {
            core: [
                { chinese: "爸爸", pinyin: "bà ba" },
                { chinese: "妈妈", pinyin: "mā ma" },
                { chinese: "宝宝", pinyin: "bǎo bao" },
                { chinese: "爷爷", pinyin: "yé ye" },
                { chinese: "奶奶", pinyin: "nǎi nai" }
            ],
            items: [
                { chinese: "沙发", pinyin: "shā fā" },
                { chinese: "电视", pinyin: "diàn shì" },
                { chinese: "冰箱", pinyin: "bīng xiāng" },
                { chinese: "桌子", pinyin: "zhuō zi" },
                { chinese: "床", pinyin: "chuáng" },
                { chinese: "椅子", pinyin: "yǐ zi" },
                { chinese: "电话", pinyin: "diàn huà" },
                { chinese: "电脑", pinyin: "diàn nǎo" },
                { chinese: "玩具", pinyin: "wán jù" },
                { chinese: "书本", pinyin: "shū běn" },
                { chinese: "相框", pinyin: "xiàng kuàng" }
            ],
            environment: [
                { chinese: "门", pinyin: "mén" },
                { chinese: "窗户", pinyin: "chuāng hu" },
                { chinese: "墙", pinyin: "qiáng" },
                { chinese: "地板", pinyin: "dì bǎn" },
                { chinese: "天花板", pinyin: "tiān huā bǎn" },
                { chinese: "阳台", pinyin: "yáng tái" },
                { chinese: "厨房", pinyin: "chú fáng" },
                { chinese: "卫生间", pinyin: "wèi shēng jiān" }
            ]
        }
    },

    // 动物园主题
    "动物园": {
        titles: ["动物园探险", "动物朋友", "快乐动物园", "动物世界"],
        vocabulary: {
            core: [
                { chinese: "猴子", pinyin: "hóu zi" },
                { chinese: "大象", pinyin: "dà xiàng" },
                { chinese: "老虎", pinyin: "lǎo hǔ" },
                { chinese: "熊猫", pinyin: "xióng māo" },
                { chinese: "狮子", pinyin: "shī zi" }
            ],
            items: [
                { chinese: "长颈鹿", pinyin: "cháng jǐng lù" },
                { chinese: "斑马", pinyin: "bān mǎ" },
                { chinese: "袋鼠", pinyin: "dài shǔ" },
                { chinese: "企鹅", pinyin: "qǐ é" },
                { chinese: "海豚", pinyin: "hǎi tún" },
                { chinese: "鹦鹉", pinyin: "yīng wǔ" },
                { chinese: "蛇", pinyin: "shé" },
                { chinese: "乌龟", pinyin: "wū guī" },
                { chinese: "兔子", pinyin: "tù zi" },
                { chinese: "孔雀", pinyin: "kǒng què" }
            ],
            environment: [
                { chinese: "笼子", pinyin: "lóng zi" },
                { chinese: "水池", pinyin: "shuǐ chí" },
                { chinese: "假山", pinyin: "jiǎ shān" },
                { chinese: "树木", pinyin: "shù mù" },
                { chinese: "草地", pinyin: "cǎo dì" },
                { chinese: "指示牌", pinyin: "zhǐ shì pái" },
                { chinese: "大门", pinyin: "dà mén" }
            ]
        }
    },

    // 消防站主题
    "消防站": {
        titles: ["勇敢的消防员", "消防站参观记", "小小消防员", "安全第一"],
        vocabulary: {
            core: [
                { chinese: "消防员", pinyin: "xiāo fáng yuán" },
                { chinese: "消防车", pinyin: "xiāo fáng chē" },
                { chinese: "云梯", pinyin: "yún tī" },
                { chinese: "水管", pinyin: "shuǐ guǎn" },
                { chinese: "警报器", pinyin: "jǐng bào qì" }
            ],
            items: [
                { chinese: "灭火器", pinyin: "miè huǒ qì" },
                { chinese: "消防斧", pinyin: "xiāo fáng fǔ" },
                { chinese: "消防服", pinyin: "xiāo fáng fú" },
                { chinese: "氧气瓶", pinyin: "yǎng qì píng" },
                { chinese: "对讲机", pinyin: "duì jiǎng jī" },
                { chinese: "消防栓", pinyin: "xiāo fáng shuān" },
                { chinese: "安全帽", pinyin: "ān quán mào" },
                { chinese: "手电筒", pinyin: "shǒu diàn tǒng" }
            ],
            environment: [
                { chinese: "消防站", pinyin: "xiāo fáng zhàn" },
                { chinese: "车库", pinyin: "chē kù" },
                { chinese: "训练塔", pinyin: "xùn liàn tǎ" },
                { chinese: "滑竿", pinyin: "huá gān" },
                { chinese: "停车场", pinyin: "tíng chē chǎng" }
            ]
        }
    },

    // 图书馆主题
    "图书馆": {
        titles: ["知识的海洋", "图书馆奇遇", "小小图书管理员", "阅读真快乐"],
        vocabulary: {
            core: [
                { chinese: "图书", pinyin: "tú shū" },
                { chinese: "书架", pinyin: "shū jià" },
                { chinese: "管理员", pinyin: "guǎn lǐ yuán" },
                { chinese: "读者", pinyin: "dú zhě" },
                { chinese: "借书卡", pinyin: "jiè shū kǎ" }
            ],
            items: [
                { chinese: "故事书", pinyin: "gù shi shū" },
                { chinese: "百科全书", pinyin: "bǎi kē quán shū" },
                { chinese: "漫画", pinyin: "màn huà" },
                { chinese: "杂志", pinyin: "zá zhì" },
                { chinese: "报纸", pinyin: "bào zhǐ" },
                { chinese: "电脑", pinyin: "diàn nǎo" },
                { chinese: "打印机", pinyin: "dǎ yìn jī" },
                { chinese: "扫描仪", pinyin: "sǎo miáo yí" },
                { chinese: "耳机", pinyin: "ěr jī" }
            ],
            environment: [
                { chinese: "阅览室", pinyin: "yuè lǎn shì" },
                { chinese: "儿童区", pinyin: "ér tóng qū" },
                { chinese: "服务台", pinyin: "fú wù tái" },
                { chinese: "自助借书", pinyin: "zì zhù jiè shū" },
                { chinese: "安静标志", pinyin: "ān jìng biāo zhì" }
            ]
        }
    }
};

// 获取主题词汇库
function getThemeVocabulary(theme) {
    return themeVocabulary[theme] || null;
}

// 获取所有主题列表
function getAllThemes() {
    return Object.keys(themeVocabulary);
}

// 获取主题标题建议
function getThemeTitles(theme) {
    const themeData = themeVocabulary[theme];
    return themeData ? themeData.titles : [];
}

// 导出函数
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { themeVocabulary, getThemeVocabulary, getAllThemes, getThemeTitles };
} else {
    window.themeVocabulary = themeVocabulary;
    window.getThemeVocabulary = getThemeVocabulary;
    window.getAllThemes = getAllThemes;
    window.getThemeTitles = getThemeTitles;
}