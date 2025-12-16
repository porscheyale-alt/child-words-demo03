// CORS 代理配置
// 使用免费的 CORS 代理服务
const CORS_PROXY = 'https://cors-anywhere.herokuapp.com/';

// 使用代理包装 fetch
async function proxiedFetch(url, options) {
    // 如果是本地开发，直接使用原始 URL
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        return fetch(url, options);
    }

    // GitHub Pages 部署时使用代理
    const proxiedUrl = CORS_PROXY + url;
    return fetch(proxiedUrl, {
        ...options,
        // 添加必要的头部以通过代理
        headers: {
            ...options.headers,
            'X-Requested-With': 'XMLHttpRequest'
        }
    });
}

// 导出代理函数
window.proxyFetch = proxiedFetch;