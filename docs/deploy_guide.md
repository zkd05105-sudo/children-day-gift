# 部署指南

本项目是纯前端静态页面，不需要后端、数据库、npm install 或构建命令。只要保持目录结构不变，就可以部署到 GitHub Pages、Netlify、Vercel 等静态托管平台。

## 部署到 GitHub Pages

1. 在 GitHub 创建仓库，例如 `children-day-gift`。
2. 将项目文件提交到仓库根目录。
3. 进入仓库 `Settings`。
4. 打开 `Pages`。
5. `Source` 选择 `Deploy from a branch`。
6. `Branch` 选择 `main`，`Folder` 选择 `/ (root)`。
7. 点击 `Save`，等待 GitHub Pages 构建完成。

预览地址：

```text
https://zkd05105-sudo.github.io/children-day-gift/
```

仓库地址：

```text
https://github.com/zkd05105-sudo/children-day-gift
```

## 部署到 Netlify

1. 登录 Netlify。
2. 选择 `Add new site`。
3. 从 GitHub 导入项目，或直接拖拽项目文件夹。
4. 构建命令留空。
5. 发布目录填写项目根目录。
6. 部署完成后获取预览地址。

## 部署到 Vercel

1. 登录 Vercel。
2. 选择 `Add New Project`。
3. 导入 GitHub 仓库。
4. `Framework Preset` 选择 `Other`。
5. `Build Command` 留空。
6. `Output Directory` 保持默认或填写 `.`。
7. 点击 `Deploy`。

## 资源路径注意事项

项目中的 CSS 和 JS 使用相对路径：

```html
<link rel="stylesheet" href="assets/css/style.css">
<script src="assets/js/main.js" defer></script>
```

不要把 `index.html` 单独拿出来部署，否则 `assets/` 和 `docs/` 路径会失效。

## 外部资源说明

以下资源来自外部 CDN：

- Tailwind CSS CDN：辅助工具类资源，核心样式仍在 `assets/css/` 中。
- Font Awesome：页面按钮和卡片图标。
- Google Fonts：中文标题和装饰字体。

背景音乐默认未配置。若需要启用音乐，请使用自己拥有版权、已获授权或可合法使用的音频文件/音频链接，并在 `assets/js/musicController.js` 中配置 `musicUrl`。

如果 CDN 网络不可用，核心页面结构和交互仍可运行，但字体、图标或少量辅助样式可能回退为默认显示。若需要长期稳定的线上访问，可考虑将外部字体和图标资源本地化。
