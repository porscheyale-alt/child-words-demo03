// Nano Banana Pro API 调用模块

// API配置
// GitHub Pages 部署时直接调用 API（需要配置 CORS）
const API_CONFIG = {
    baseUrl: 'https://api.kie.ai/api/v1/jobs',  // 直接调用 KIE AI API
    endpoints: {
        createTask: '/createTask',
        taskStatus: '/recordInfo'
    }
};

/**
 * API密钥管理
 */
const APIKeyManager = {
    // 保存API密钥
    saveKey(apiKey) {
        localStorage.setItem('nanoBananaAPIKey', apiKey);
    },

    // 获取API密钥
    getKey() {
        return localStorage.getItem('nanoBananaAPIKey') || '';
    },

    // 检查是否有API密钥
    hasKey() {
        return !!this.getKey();
    }
};

/**
 * 创建图像生成任务
 * @param {string} prompt 提示词
 * @param {Object} options 生成选项
 * @returns {Promise<string>} 任务ID
 */
async function createImageTask(prompt, options = {}) {
    const apiKey = APIKeyManager.getKey();
    if (!apiKey) {
        throw new Error('请先设置API密钥');
    }

    const requestBody = {
        model: 'nano-banana-pro',
        input: {
            prompt: prompt,
            aspect_ratio: options.aspectRatio || '3:4',  // A4竖版
            resolution: options.resolution || '1K',  // 默认使用1K以提高速度
            output_format: options.outputFormat || 'png'
        }
    };

    try {
        const response = await window.proxyFetch(`${API_CONFIG.baseUrl}${API_CONFIG.endpoints.createTask}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`
            },
            body: JSON.stringify(requestBody)
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.msg || errorData.message || `API请求失败: ${response.status}`);
        }

        const data = await response.json();
        if (!data || !data.data || !data.data.taskId) {
            throw new Error('API返回数据格式错误，无法获取taskId');
        }
        return data.data.taskId;
    } catch (error) {
        console.error('创建任务失败:', error);
        throw new Error(`创建生成任务失败: ${error.message}`);
    }
}

/**
 * 查询任务状态
 * @param {string} taskId 任务ID
 * @returns {Promise<Object>} 任务状态信息
 */
async function getTaskStatus(taskId) {
    if (!taskId) {
        throw new Error('任务ID不能为空');
    }

    const apiKey = APIKeyManager.getKey();
    if (!apiKey) {
        throw new Error('请先设置API密钥');
    }

    try {
        const response = await window.proxyFetch(`${API_CONFIG.baseUrl}${API_CONFIG.endpoints.taskStatus}?taskId=${taskId}`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${apiKey}`
            }
        });

        if (!response.ok) {
            throw new Error(`查询任务状态失败: ${response.status}`);
        }

        const data = await response.json();
        return data.data;
    } catch (error) {
        console.error('查询任务状态失败:', error);
        throw new Error(`查询任务状态失败: ${error.message}`);
    }
}

/**
 * 轮询任务直到完成
 * @param {string} taskId 任务ID
 * @param {Object} options 轮询选项
 * @returns {Promise<string>} 生成的图片URL
 */
async function pollTaskUntilComplete(taskId, options = {}) {
    const {
        interval = 2000,  // 轮询间隔（毫秒）
        timeout = 300000,  // 超时时间（毫秒）
        onProgress = null  // 进度回调
    } = options;

    const startTime = Date.now();

    return new Promise((resolve, reject) => {
        const poll = async () => {
            try {
                // 检查超时
                if (Date.now() - startTime > timeout) {
                    reject(new Error('任务超时'));
                    return;
                }

                const status = await getTaskStatus(taskId);
                console.log('任务状态:', status);

                // getTaskStatus 已经返回了 data.data，所以 status 就是 taskData
                const taskData = status;

                // 检查状态对象是否有效
                if (!taskData) {
                    console.error('无效的状态响应:', status);
                    // 继续轮询而不是立即失败
                    setTimeout(poll, interval);
                    return;
                }

                // 调用进度回调
                if (onProgress) {
                    onProgress(taskData);
                }

                switch (taskData.state) {
                    case 'success':
                        // 解析结果URL
                        try {
                            const resultJson = JSON.parse(taskData.resultJson || '{}');
                            if (resultJson.resultUrls && resultJson.resultUrls.length > 0) {
                                console.log('生成成功，图片URL:', resultJson.resultUrls[0]);
                                resolve(resultJson.resultUrls[0]);
                            } else {
                                reject(new Error('生成成功但未返回图片URL'));
                            }
                        } catch (e) {
                            console.error('解析结果JSON失败:', e);
                            reject(new Error('解析生成结果失败'));
                        }
                        break;

                    case 'fail':
                        reject(new Error(taskData.failMsg || '生成失败'));
                        break;

                    case 'waiting':
                    case 'running':
                    default:
                        // 继续轮询
                        console.log(`任务进行中，状态: ${taskData.state}`);
                        setTimeout(poll, interval);
                        break;
                }
            } catch (error) {
                console.error('轮询错误:', error);
                reject(error);
            }
        };

        // 开始轮询
        poll();
    });
}

/**
 * 生成图像（完整流程）
 * @param {string} prompt 提示词
 * @param {Object} options 生成选项
 * @param {Function} onProgress 进度回调
 * @returns {Promise<string>} 生成的图片URL
 */
async function generateImage(prompt, options = {}, onProgress = null) {
    try {
        // 1. 创建任务
        onProgress && onProgress({ status: 'creating', message: '正在创建生成任务...' });
        const taskId = await createImageTask(prompt, options);
        console.log('任务创建成功，ID:', taskId);

        // 2. 轮询直到完成
        onProgress && onProgress({ status: 'polling', message: 'AI正在绘制中，请稍候...', taskId });
        const imageUrl = await pollTaskUntilComplete(taskId, {
            onProgress: (status) => {
                if (onProgress) {
                    onProgress({
                        status: 'polling',
                        message: `生成中... (状态: ${status.state})`,
                        taskId: taskId,
                        detail: status
                    });
                }
            }
        });

        // 3. 返回结果
        onProgress && onProgress({ status: 'completed', message: '生成完成！', imageUrl });
        return imageUrl;

    } catch (error) {
        console.error('生成图像失败:', error);
        onProgress && onProgress({ status: 'error', message: error.message });
        throw error;
    }
}

/**
 * 下载图片
 * @param {string} imageUrl 图片URL
 * @param {string} filename 文件名
 */
function downloadImage(imageUrl, filename = '识字小报.png') {
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = filename;
    link.target = '_blank';

    // 某些浏览器可能需要添加到DOM才能工作
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

/**
 * 测试API连接
 * @returns {Promise<boolean>} 连接是否成功
 */
async function testAPIConnection() {
    try {
        const response = await fetch(`${API_CONFIG.baseUrl}${API_CONFIG.endpoints.createTask}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer test-key`
            },
            body: JSON.stringify({})
        });

        // 不在乎返回结果，只要能连接上就行
        return true;
    } catch (error) {
        console.error('API连接测试失败:', error);
        return false;
    }
}

// 导出函数
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        APIKeyManager,
        createImageTask,
        getTaskStatus,
        pollTaskUntilComplete,
        generateImage,
        downloadImage,
        testAPIConnection
    };
} else {
    window.nanoBananaAPI = {
        APIKeyManager,
        createImageTask,
        getTaskStatus,
        pollTaskUntilComplete,
        generateImage,
        downloadImage,
        testAPIConnection
    };
}