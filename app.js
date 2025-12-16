// 主应用逻辑 - 儿童社区识字探索

class CommunityExplorer {
    constructor() {
        this.currentPlace = null;
        this.isGenerating = false;
        this.init();
    }

    /**
     * 初始化应用
     */
    async init() {
        // 等待DOM加载完成
        if (document.readyState === 'loading') {
            await new Promise(resolve => {
                document.addEventListener('DOMContentLoaded', resolve);
            });
        }

        this.setupEventListeners();
        this.checkAPIKey();
        this.initSpeechSynthesis();
    }

    /**
     * 设置事件监听器
     */
    setupEventListeners() {
        // API密钥相关
        document.getElementById('saveApiKey').addEventListener('click', () => {
            this.saveAPIKey();
        });

        // 地点卡片点击事件
        document.querySelectorAll('.place-card').forEach(card => {
            card.addEventListener('click', (e) => {
                const place = e.currentTarget.dataset.place;
                this.explorePlace(place);
            });
        });

        // 生成按钮事件
        document.getElementById('generateBtn').addEventListener('click', () => {
            this.generateNewspaper();
        });

        // 结果页按钮事件
        document.getElementById('downloadBtn')?.addEventListener('click', () => {
            this.downloadNewspaper();
        });

        document.getElementById('generateMoreBtn')?.addEventListener('click', () => {
            this.generateMore();
        });

        document.getElementById('newPlaceBtn')?.addEventListener('click', () => {
            this.resetToPlaceSelection();
        });

        // 标题输入框回车事件
        document.getElementById('titleInput')?.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.generateNewspaper();
            }
        });
    }

    /**
     * 检查API密钥状态
     */
    checkAPIKey() {
        const status = document.getElementById('apiKeyStatus');
        if (window.nanoBananaAPI.APIKeyManager.hasKey()) {
            status.textContent = '✅ API密钥已保存';
            status.className = 'status-text success';
        } else {
            status.textContent = '⚠️ 请输入API密钥';
            status.className = 'status-text';
        }
    }

    /**
     * 保存API密钥
     */
    saveAPIKey() {
        const input = document.getElementById('apiKeyInput');
        const apiKey = input.value.trim();

        if (!apiKey) {
            alert('请输入API密钥');
            return;
        }

        window.nanoBananaAPI.APIKeyManager.saveKey(apiKey);
        input.value = '';
        this.checkAPIKey();
        alert('API密钥已保存！');
    }

    /**
     * 初始化语音合成
     */
    initSpeechSynthesis() {
        // 确保语音列表已加载
        if (window.pinyinHelper.isSpeechSynthesisSupported()) {
            window.speechSynthesis.getVoices();
        }
    }

    /**
     * 探索地点
     */
    explorePlace(place) {
        // 更新UI状态
        document.querySelectorAll('.place-card').forEach(card => {
            card.classList.remove('active');
        });
        document.querySelector(`[data-place="${place}"]`).classList.add('active');

        // 获取词汇
        const vocab = getThemeVocabulary(place);
        if (!vocab) {
            alert(`未找到"${place}"的词汇数据`);
            return;
        }

        // 显示词汇
        this.displayVocabulary(place, vocab);

        // 显示标题建议
        this.displayTitleSuggestions(vocab.titles);

        // 隐藏结果区域
        document.getElementById('result').style.display = 'none';

        this.currentPlace = place;

        // 滚动到词汇展示区
        document.getElementById('vocabularyDisplay').scrollIntoView({
            behavior: 'smooth'
        });
    }

    /**
     * 显示词汇卡片
     */
    displayVocabulary(place, vocab) {
        const display = document.getElementById('vocabularyDisplay');
        const title = document.getElementById('placeTitle');

        title.textContent = `📍 ${place}的词汇`;

        // 显示三类词汇
        this.displayWordList('coreWords', vocab.vocabulary.core);
        this.displayWordList('itemWords', vocab.vocabulary.items);
        this.displayWordList('envWords', vocab.vocabulary.environment);

        display.style.display = 'block';
    }

    /**
     * 显示单词列表
     */
    displayWordList(elementId, words) {
        const container = document.getElementById(elementId);
        container.innerHTML = '';

        words.forEach((word, index) => {
            const card = document.createElement('div');
            card.className = 'word-card';
            card.innerHTML = `
                <div class="word-chinese">${word.chinese}</div>
                <div class="word-pinyin">${word.pinyin}</div>
            `;

            // 添加延迟动画
            card.style.animationDelay = `${index * 0.1}s`;

            // 点击朗读功能
            card.addEventListener('click', () => {
                this.speakWord(word.chinese, card);
            });

            container.appendChild(card);
        });
    }

    /**
     * 朗读单词
     */
    speakWord(word, element) {
        if (!window.pinyinHelper.isSpeechSynthesisSupported()) {
            console.warn('浏览器不支持语音合成');
            return;
        }

        // 视觉反馈
        if (element) {
            element.style.transform = 'scale(1.2)';
            element.style.background = '#38b2ac';
            element.style.color = 'white';

            setTimeout(() => {
                element.style.transform = '';
                element.style.background = '';
                element.style.color = '';
            }, 500);
        }

        // 朗读
        window.pinyinHelper.speak(word, {
            rate: 0.8,
            onStart: () => {
                console.log(`开始朗读: ${word}`);
            }
        });
    }

    /**
     * 显示标题建议
     */
    displayTitleSuggestions(titles) {
        const container = document.getElementById('titleSuggestions');
        container.innerHTML = titles.map(title =>
            `<span class="title-suggestion">${title}</span>`
        ).join('');

        // 点击使用建议标题
        container.querySelectorAll('.title-suggestion').forEach(suggestion => {
            suggestion.addEventListener('click', (e) => {
                document.getElementById('titleInput').value = e.target.textContent;
            });
        });
    }

    /**
     * 生成识字小报
     */
    async generateNewspaper() {
        // 检查是否正在生成
        if (this.isGenerating) {
            alert('正在生成中，请稍候...');
            return;
        }

        // 检查是否选择了地点
        if (!this.currentPlace) {
            alert('请先选择一个社区地点探索！');
            return;
        }

        // 检查API密钥
        if (!window.nanoBananaAPI.APIKeyManager.hasKey()) {
            alert('请先设置API密钥');
            return;
        }

        // 获取标题
        const titleInput = document.getElementById('titleInput');
        const title = titleInput.value.trim();

        if (!title) {
            alert('请输入小报标题！');
            titleInput.focus();
            return;
        }

        // 开始生成
        this.isGenerating = true;
        this.showProgress();

        try {
            // 生成提示词
            const prompt = generatePrompt(this.currentPlace, title);
            console.log('Generated prompt:', prompt);

            // GitHub Pages 部署时跳过本地服务器健康检查

            // 调用API生成图片
            const imageUrl = await window.nanoBananaAPI.generateImage(
                prompt,
                {
                    aspectRatio: '3:4',  // A4竖版
                    resolution: '1K',  // 使用1K分辨率加快生成速度
                    outputFormat: 'png'
                },
                (progress) => {
                    this.updateProgress(progress);
                }
            );

            // 显示结果
            this.displayResult(imageUrl, title);

        } catch (error) {
            console.error('生成失败:', error);

            // 更详细的错误提示
            let errorMessage = error.message;
            if (error.message.includes('fetch')) {
                errorMessage = '网络连接失败：请确保服务器已启动（运行：cd server && npm start）';
            } else if (error.message.includes('401') || error.message.includes('403')) {
                errorMessage = 'API密钥无效：请检查密钥是否正确';
            } else if (error.message.includes('402')) {
                errorMessage = '账户余额不足：请充值您的API账户';
            }

            alert(`生成失败: ${errorMessage}`);
        } finally {
            this.hideProgress();
            this.isGenerating = false;
        }
    }

    /**
     * 显示进度
     */
    showProgress() {
        const progress = document.getElementById('progress');
        progress.style.display = 'block';
        progress.scrollIntoView({ behavior: 'smooth' });
    }

    /**
     * 更新进度
     */
    updateProgress(progress) {
        const progressText = document.querySelector('.progress-text');
        if (progressText && progress.message) {
            progressText.textContent = progress.message;
        }
    }

    /**
     * 隐藏进度
     */
    hideProgress() {
        document.getElementById('progress').style.display = 'none';
    }

    /**
     * 显示结果
     */
    displayResult(imageUrl, title) {
        const result = document.getElementById('result');
        const img = document.getElementById('generatedImage');

        img.src = imageUrl;
        img.alt = `${title} - 识字小报`;

        result.style.display = 'block';
        result.scrollIntoView({ behavior: 'smooth' });
    }

    /**
     * 下载小报
     */
    downloadNewspaper() {
        const img = document.getElementById('generatedImage');
        const title = document.getElementById('titleInput').value || '识字小报';

        if (img && img.src) {
            window.nanoBananaAPI.downloadImage(
                img.src,
                `${title}.png`
            );
        }
    }

    /**
     * 生成更多
     */
    generateMore() {
        document.getElementById('result').style.display = 'none';
        this.generateNewspaper();
    }

    /**
     * 返回地点选择
     */
    resetToPlaceSelection() {
        // 清除选择状态
        document.querySelectorAll('.place-card').forEach(card => {
            card.classList.remove('active');
        });

        // 隐藏词汇展示和结果
        document.getElementById('vocabularyDisplay').style.display = 'none';
        document.getElementById('result').style.display = 'none';

        // 清空标题输入
        document.getElementById('titleInput').value = '';

        // 重置当前地点
        this.currentPlace = null;

        // 滚动到顶部
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// 应用初始化
document.addEventListener('DOMContentLoaded', () => {
    // 创建应用实例
    window.app = new CommunityExplorer();

    // 添加全局错误处理
    window.addEventListener('error', (e) => {
        console.error('全局错误:', e.error);
    });

    // 添加未处理的Promise拒绝
    window.addEventListener('unhandledrejection', (e) => {
        console.error('未处理的Promise拒绝:', e.reason);
    });

    console.log('儿童社区识字探索应用已启动');
});