# 从本地项目到 GitHub 开源指南

本文档用于将 `children-day-gift` 上传到 GitHub，并启用 GitHub Pages 在线预览。

## 前置检查

在开始前，请确认：

- `index.html` 可以直接打开并正常运行。
- CSS 路径为 `assets/css/style.css`。
- JS 路径位于 `assets/js/`。
- `.gitignore` 已存在。
- `LICENSE` 已存在。
- README 中的仓库地址和预览地址已更新。
- 背景音乐默认未配置，未包含未授权音频资源。

## 在 GitHub 创建仓库

1. 打开 https://github.com 并登录。
2. 点击右上角 `+`，选择 `New repository`。
3. 填写仓库信息：

| 字段 | 内容 |
|:---|:---|
| Repository name | `children-day-gift` |
| Description | `An interactive Children's Day greeting page built with HTML, CSS, JavaScript and Canvas.` |
| Visibility | `Public` |
| Initialize | 不勾选 README、.gitignore 或 license |

4. 点击 `Create repository`。

仓库地址：

```text
https://github.com/zkd05105-sudo/children-day-gift
```

## 推送代码到 GitHub

打开 PowerShell、CMD 或 Git Bash，进入你的项目目录。

通用写法：

```bash
cd path/to/children-day-gift
git init
git add .
git commit -m "Initial commit: Children's Day Interactive Greeting Page"
git branch -M main
git remote add origin https://github.com/zkd05105-sudo/children-day-gift.git
git push -u origin main
```

如果当前项目已经执行过 `git init`，可以跳过 `git init`。

如果当前项目已经配置过远程仓库，可以先检查：

```bash
git remote -v
```

若远程地址已经正确，可以跳过 `git remote add origin ...`，直接提交并推送。

## 启用 GitHub Pages

1. 打开 GitHub 仓库页面。
2. 进入 `Settings`。
3. 点击左侧 `Pages`。
4. 按以下方式配置：

| 配置项 | 选择 |
|:---|:---|
| Source | `Deploy from a branch` |
| Branch | `main` |
| Folder | `/ (root)` |

5. 点击 `Save`。
6. 等待 1-2 分钟，访问：

```text
https://zkd05105-sudo.github.io/children-day-gift/
```

## 上传后的建议

- 在 GitHub 仓库 About 区域填写项目简介和 GitHub Pages 预览链接。
- 添加 Topics：`html5`、`css3`、`javascript`、`canvas`、`childrens-day`、`interactive-page`。
- 部署成功后，为 README 补充真实截图。
- 如果需要启用背景音乐，请使用自己拥有版权、已获授权或可合法使用的音频资源。

## 常用 Git 命令

```bash
git status
git add .
git commit -m "Update project docs"
git push
git log --oneline
```

## 常见问题

### GitHub Pages 显示 404

通常是部署还没完成，等待几分钟后再刷新。如果仍然 404，请检查：

- `Settings` -> `Pages` 中 Branch 是否为 `main`。
- Folder 是否为 `/ (root)`。
- `index.html` 是否位于仓库根目录。

### 推送时提示 remote 已存在

说明项目已经配置过远程仓库。可以执行：

```bash
git remote -v
```

如果地址不是目标仓库，可执行：

```bash
git remote set-url origin https://github.com/zkd05105-sudo/children-day-gift.git
```

### 想启用背景音乐

请将合法音频文件放入 `assets/audio/`，并修改 `assets/js/musicController.js`：

```js
const musicUrl = 'assets/audio/background-music.mp3';
```

不要提交未授权歌曲、在线音乐直链或私人音频资源。

---

Made with love by zkd05105-sudo | Children's Day 2026
