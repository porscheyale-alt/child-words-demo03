# GitHub Pages 部署快速指南

## 重要提示
- **不要上传 `server` 文件夹** - GitHub Pages 只需要静态文件
- 总大小应小于 100MB（当前项目约 50KB）

## 部署步骤

### 1. 准备代码
确保已添加 `.gitignore` 文件排除大文件：
- server/node_modules/
- server/package-lock.json

### 2. 上传到 GitHub
```bash
git add .
git commit -m "部署到 GitHub Pages"
git push origin main
```

### 3. 启用 GitHub Pages
1. 进入 GitHub 仓库
2. Settings → Pages
3. Source: Deploy from a branch
4. Branch: main
5. Folder: /root
6. Save

### 4. 等待部署
- 通常需要 1-10 分钟
- 部署成功后访问：`https://[username].github.io/[repo-name]`

## 首次使用说明

### 1. 授权代理服务
打开新标签访问：https://cors-anywhere.herokuapp.com
点击 "Request temporary access to the demo server"

### 2. 设置 API 密钥
1. 访问：https://kie.ai/api-key
2. 注册获取密钥
3. 在网站顶部输入并保存密钥

### 3. 开始使用
- 选择社区地点
- 输入标题
- 生成识字小报

## 文件说明（GitHub Pages 需要）
- ✅ index.html - 主页面
- ✅ css/ - 样式文件
- ✅ js/ - JavaScript 文件
- ❌ server/ - 服务器文件（本地使用）
- ❌ node_modules/ - 依赖包（已忽略）

## 故障排除

### 上传失败
- 检查是否包含大文件（如 server/node_modules）
- 删除不需要的文件

### 页面无法工作
- 检查浏览器控制台错误
- 确保已授权 cors-anywhere
- 验证 API 密钥格式

### API 调用失败
- 确保先访问 https://cors-anywhere.herokuapp.com 授权
- 检查网络连接
- 验证密钥是否有效

## 替代方案

如果代理服务不稳定，建议：
1. 使用 Vercel 部署（免费，稳定）
2. 本地运行（需要 Node.js）