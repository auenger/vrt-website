# 静态站点打包指南

## 问题说明
当前遇到的问题：
1. Node.js 版本过旧（需要 Node 18+ 才能运行 Vite 6）
2. 静态资源（demo.mp4、locales）需要放到 public 目录
3. 需要配置正确的 base path 才能直接打开 index.html

## 解决方案

### 步骤 1: 切换到 Node 20
```bash
nvm use 20
```

### 步骤 2: 重新打包
```bash
npm run build
```

### 步骤 3: 查看打包结果
打包后的文件会在 `dist` 目录中：
```
dist/
├── index.html          # 主页面
├── favicon.png         # 网站图标
├── demo.mp4           # 演示视频
├── locales/           # 翻译文件
│   ├── en.json
│   └── zh.json
└── assets/            # JS/CSS 资源
    └── index-xxx.js
```

## 使用方式

### 方式 1: 本地预览（推荐）
```bash
npm run preview
```
然后访问 http://localhost:4173

### 方式 2: 使用本地服务器
由于使用了 ES modules，不能直接双击打开 index.html。需要使用 HTTP 服务器：

```bash
# 使用 Python
cd dist
python3 -m http.server 8000

# 或使用 npx
npx serve dist
```

然后访问 http://localhost:8000

### 方式 3: 部署到服务器
将 `dist` 目录的所有内容上传到：
- GitHub Pages
- Netlify
- Vercel
- 任何静态网站托管服务

## 已完成的配置

✅ 添加了 `base: './'` 到 vite.config.ts（支持相对路径）
✅ 将 demo.mp4 复制到 public 目录
✅ 将 locales 目录复制到 public 目录
✅ 创建了 index.css 文件（修复构建警告）
✅ favicon.png 已在 public 目录

## 注意事项

1. **必须使用 Node 18+**：Vite 6 需要较新的 Node.js 版本
2. **不能直接打开 HTML**：由于使用了 ES modules，必须通过 HTTP 服务器访问
3. **静态资源路径**：所有放在 `public/` 目录的文件会被复制到 `dist/` 根目录

## 快速命令

```bash
# 1. 切换 Node 版本
nvm use 20

# 2. 打包
npm run build

# 3. 预览
npm run preview

# 4. 或使用简单服务器
npx serve dist
```

## 部署建议

推荐使用以下平台部署（都是免费的）：

1. **Vercel** (推荐)
   - 自动部署
   - 全球 CDN
   - 免费 HTTPS

2. **Netlify**
   - 拖拽上传 dist 目录即可
   - 免费 HTTPS

3. **GitHub Pages**
   - 推送到 GitHub 仓库
   - 在设置中启用 Pages
