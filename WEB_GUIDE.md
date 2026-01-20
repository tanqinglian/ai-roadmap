# 🌐 AI路线图H5页面使用指南

## 快速预览

### 方式一：直接在浏览器中打开

```bash
# 在浏览器中打开
open ai-roadmap/index.html

# 或者双击 index.html 文件
```

### 方式二：使用本地服务器（推荐）

```bash
# 使用Python启动本地服务器
cd ai-roadmap
python -m http.server 8000

# 然后在浏览器访问
# http://localhost:8000
```

### 方式三：使用VS Code Live Server

1. 安装 VS Code
2. 安装 "Live Server" 扩展
3. 右键点击 `index.html` 选择 "Open with Live Server"

---

## 功能特性

### 🎨 Mac风格设计
- 经典macOS窗口外观
- 红黄绿窗口控制按钮
- 毛玻璃效果标题栏
- 平滑动画过渡

### 🌓 主题切换
- 深色模式（默认）
- 浅色模式
- 主题自动保存到本地

### 📱 响应式设计
- 桌面端完美展示
- 移动端自适应布局
- 侧边栏自动折叠

### 🧭 智能导航
- 侧边栏目录导航
- 平滑滚动跳转
- 当前章节高亮
- 一键回到顶部

### 📊 学习进度追踪
- 可视化进度条
- 点击更新进度
- 本地存储保存
- 三阶段独立追踪

### 💡 代码高亮
- Markdown转HTML
- 语法高亮显示
- 支持多种语言
- GitHub深色主题

---

## 页面结构

```
index.html              # 主页面入口
├── css/
│   └── style.css       # 样式文件（1200+ 行）
├── js/
│   └── app.js          # JavaScript逻辑
└── 内容区域
    ├── 侧边栏          # 导航菜单
    ├── 主内容区        # Markdown内容
    └── 底部            # 版权信息
```

---

## 使用技巧

### 1. 更新学习进度
点击侧边栏的进度条，输入0-100的数字更新进度。

### 2. 切换主题
点击标题栏右侧的主题切换按钮，在深色/浅色模式间切换。

### 3. 移动端访问
在手机上访问时，点击右上角菜单按钮展开/收起侧边栏。

### 4. 快捷导航
点击侧边栏的章节链接，平滑滚动到对应内容。

---

## 自定义修改

### 修改内容
编辑 `js/app.js` 中的 `markdownContent` 变量更新路线图内容。

### 修改样式
编辑 `css/style.css` 自定义颜色、字体、布局等。

### 添加新章节
在 `markdownContent` 中添加新的Markdown内容，自动渲染。

---

## 浏览器兼容性

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ⚠️ IE 11（不支持）

---

## 部署到生产环境

### GitHub Pages
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin your-repo-url
git push -u origin main
```

然后在GitHub仓库设置中启用GitHub Pages。

### Vercel
```bash
npm i -g vercel
cd ai-roadmap
vercel
```

### Netlify
直接拖拽 `ai-roadmap` 文件夹到 Netlify 部署页面。

---

## 技术栈

- **HTML5**：页面结构
- **CSS3**：Mac风格样式
- **JavaScript (ES6+)**：交互逻辑
- **Marked.js**：Markdown解析
- **Highlight.js**：代码高亮
- **无框架依赖**：原生JavaScript实现

---

## 文件大小

```
index.html    ~ 8 KB
style.css     ~ 25 KB
app.js        ~ 20 KB
总计          ~ 53 KB
```

页面加载快速，无需下载额外依赖（CDN自动加载）。

---

## 常见问题

**Q: 为什么打开页面是空白的？**
A: 请确保使用HTTP服务器打开，或者直接双击index.html文件。

**Q: 如何修改主题颜色？**
A: 编辑 `css/style.css` 中的 `:root` CSS变量。

**Q: 可以离线使用吗？**
A: 首次加载需要联网（CDN资源），之后可离线浏览。

**Q: 如何添加更多交互功能？**
A: 编辑 `js/app.js` 添加自定义功能。

---

## 更新日志

### v1.0.0 (2025-01-19)
- ✨ 初始版本发布
- 🎨 Mac风格UI设计
- 🌓 深色/浅色主题切换
- 📱 响应式布局
- 📊 学习进度追踪
- 🧭 智能导航系统
- 💻 代码高亮显示

---

## 许可证

MIT License - 可自由使用、修改和分发

---

**享受你的AI学习之旅！🚀**
