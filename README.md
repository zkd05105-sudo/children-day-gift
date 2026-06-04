# 儿童节互动祝福网页 | Children's Day Interactive Greeting Page

<p align="center">
  <img src="https://readme-typing-svg.demolab.com?font=ZCOOL+KuaiLe&size=34&duration=3000&pause=1000&color=FF6347&center=true&vCenter=true&width=760&lines=%E5%84%BF%E7%AB%A5%E8%8A%82%E4%BA%92%E5%8A%A8%E7%A5%9D%E7%A6%8F%E7%BD%91%E9%A1%B5;Children's+Day+Interactive+Greeting+Page" alt="Children's Day Interactive Greeting Page" />
</p>

<p align="center">
  <a href="https://developer.mozilla.org/docs/Web/HTML"><img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" /></a>
  <a href="https://developer.mozilla.org/docs/Web/CSS"><img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" /></a>
  <a href="https://developer.mozilla.org/docs/Web/JavaScript"><img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" /></a>
  <a href="https://developer.mozilla.org/docs/Web/API/Canvas_API"><img src="https://img.shields.io/badge/Canvas-FF6F00?style=for-the-badge&logo=html5&logoColor=white" alt="Canvas" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-green?style=for-the-badge" alt="MIT License" /></a>
</p>

> A pure static interactive greeting page built with HTML5, CSS3, vanilla JavaScript and Canvas.
>
> 一个使用 HTML5、CSS3、原生 JavaScript 和 Canvas 实现的纯前端节日互动网页。

## Project Overview / 项目简介

`children-day-gift` 是一份儿童节主题的互动祝福网页，包含六屏翻页、礼盒拆箱动画、童年回忆卡片、兑换卡翻转、打字机祝福、背景音乐按钮和 Canvas 接糖果小游戏。项目可以直接作为 GitHub Pages 静态站点部署，也适合作为前端作品集中的交互项目展示。

This project can also be reused as an interactive greeting template for birthdays, anniversaries, graduation messages, event invitations, or personal portfolio experiments.

这个项目也可以扩展为生日祝福、纪念日礼物、毕业季祝福、活动邀请页等互动模板。当前儿童节内容只是一个主题示例，核心价值在于原生前端交互、动画组织、Canvas 游戏和响应式页面实现。

**Author / 作者：** 一米八的大帅哥  
**GitHub：** [zkd05105-sudo](https://github.com/zkd05105-sudo)  
**Repository / 仓库：** https://github.com/zkd05105-sudo/children-day-gift

## Online Preview / 在线预览

| Method / 方式 | URL / 地址 |
|:---|:---|
| GitHub Pages | https://zkd05105-sudo.github.io/children-day-gift/ |
| Local Preview | Double-click `index.html`, or open it with VS Code Live Server |

## Highlights / 项目亮点

- Modular JavaScript architecture with controller-based separation for page navigation, modals, music, cards, typewriter, game logic and visual effects.
- CSS organized into `base`, `layout`, `components`, `animations` and `responsive` modules for easier maintenance.
- Canvas-based mini game with keyboard controls and mobile touch support.
- Accessible interactions with ARIA labels, focus-visible states, keyboard navigation and ESC modal closing.
- Pure static deployment with zero build steps, suitable for GitHub Pages.
- Responsive layout for desktop, tablet and mobile devices.

中文亮点：

- 使用控制器式模块拆分 JavaScript，将页面切换、弹窗、音乐、卡片、打字机、游戏和特效逻辑分离。
- CSS 按 `base`、`layout`、`components`、`animations`、`responsive` 分层组织，便于维护。
- 基于 Canvas 实现接糖果小游戏，支持键盘和移动端触控。
- 补充 ARIA 标签、键盘操作、ESC 关闭弹窗和焦点样式，提升可访问性。
- 项目为纯静态页面，无需构建命令，可直接部署到 GitHub Pages。
- 适配桌面端、平板和移动端。

## Features / 功能特点

| # | Feature | Description |
|:---:|:---|:---|
| 1 | Gift box animation | Click the gift box to trigger particles and the opening message |
| 2 | Six-page navigation | Supports mouse wheel, touch swipe, keyboard arrows and navigation buttons |
| 3 | Childhood memory cards | 8 clickable cards with detail modals |
| 4 | Voucher flip cards | CSS 3D card flip interaction |
| 5 | Typewriter blessing | Character-by-character blessing text with loop support |
| 6 | Canvas mini game | Catch candies, avoid bombs and reach 100 points to win |
| 7 | Optional background music | Music is not configured by default; users can provide a licensed audio file or URL |
| 8 | Visual effects | Cursor stars, click balloons, bubbles and confetti |
| 9 | Responsive layout | Desktop, tablet and mobile layouts |
| 10 | Accessibility support | ARIA labels, keyboard operation, ESC closing and visible focus states |

## Screenshots / 项目截图

Screenshots will be added after deployment.  
项目部署后将补充页面预览截图。

Optional preview images can be placed under `assets/images/`.

## Quick Start / 快速开始

### 1. Direct Open / 直接打开

```bash
git clone https://github.com/zkd05105-sudo/children-day-gift.git
cd children-day-gift
```

Then double-click `index.html`.  
然后双击 `index.html`。

### 2. VS Code Live Server

1. Open the project folder with VS Code.
2. Install the Live Server extension.
3. Right-click `index.html`.
4. Select `Open with Live Server`.

### 3. GitHub Pages

1. Upload this project to your GitHub repository.
2. Open `Settings` -> `Pages`.
3. Set `Source` to `Deploy from a branch`.
4. Set `Branch` to `main`.
5. Set `Folder` to `/ (root)`.
6. Save and visit the GitHub Pages URL.

将项目上传到自己的 GitHub 仓库后，在 `Settings` -> `Pages` 中开启 GitHub Pages 部署。

More details: [Run Guide](docs/run_guide.md) | [Deploy Guide](docs/deploy_guide.md) | [GitHub Publish Guide](docs/github_publish_guide.md)

## Tech Stack / 技术栈

| Category | Tech | Notes |
|:---|:---|:---|
| Structure | HTML5 | Semantic structure, SEO meta and ARIA relationships |
| Styling | CSS3 | Modular CSS, animation and responsive design |
| Interaction | Vanilla JavaScript | IIFE modules and `ChildrenDayGift` namespace |
| Game | Canvas API | 2D candy-catching mini game |
| Icons | Font Awesome 4.7 CDN | Icons for buttons and cards |
| Fonts | Google Fonts CDN | Decorative Chinese fonts |
| Auxiliary CSS | Tailwind CSS CDN | Auxiliary utility resource; core styling is in `assets/css/` |

## Project Structure / 项目结构

```text
children-day-gift/
├── index.html
├── README.md
├── CHANGELOG.md
├── LICENSE
├── .gitignore
├── assets/
│   ├── css/
│   │   ├── style.css
│   │   ├── base.css
│   │   ├── layout.css
│   │   ├── components.css
│   │   ├── animations.css
│   │   └── responsive.css
│   ├── js/
│   │   ├── pageController.js
│   │   ├── modalController.js
│   │   ├── musicController.js
│   │   ├── cardController.js
│   │   ├── typewriter.js
│   │   ├── game.js
│   │   ├── effects.js
│   │   └── main.js
│   ├── audio/
│   │   └── README.md
│   └── images/
│       └── README.md
└── docs/
    ├── run_guide.md
    ├── deploy_guide.md
    ├── code_description.md
    ├── change_notes.md
    └── github_publish_guide.md
```

## Gameplay / 小游戏玩法

1. Go to page 5, the candy-catching game page.
2. Click `Start Game`.
3. On desktop, use `←`, `→`, `A` and `D` to move the basket.
4. On mobile, drag on the canvas to move the basket.
5. Catch candies for points and avoid bombs.
6. Reach 100 points to trigger the win modal.

## Music Configuration / 音乐配置

Background music is optional and not configured by default. To enable it, provide a royalty-free or licensed audio URL in `assets/js/musicController.js`, or place a local audio file under `assets/audio/`.

背景音乐为可选功能，默认未配置。若需启用，请在 `assets/js/musicController.js` 中填写拥有版权或可合法使用的音频链接，或将本地音频文件放入 `assets/audio/` 后配置路径。

```js
const musicUrl = 'assets/audio/background-music.mp3';
```

## Deployment / 部署

The project can be deployed as a static site. No backend, database, npm install or build command is required.

本项目可以作为静态站点部署，不需要后端、数据库、npm install 或构建命令。

- GitHub Pages: [Deploy Guide](docs/deploy_guide.md)
- GitHub publishing workflow: [GitHub Publish Guide](docs/github_publish_guide.md)

## Notes / 注意事项

- This project is a pure static frontend project. Some visual resources, such as icons and fonts, are loaded from external CDN services. If these services are unavailable, the core interactions still work, but icons or fonts may fall back to default styles.
- 本项目为纯前端静态项目，部分字体、图标和辅助样式来自外部 CDN。若网络环境无法访问 CDN，核心交互功能仍可运行，但字体或图标可能回退为默认显示。
- README badges and the dynamic title use external image services such as Shields.io and readme-typing-svg. They are decorative and do not affect the page runtime.
- README 徽章和动态标题依赖 Shields.io、readme-typing-svg 等外部图片服务，仅用于仓库展示，不影响页面运行。
- Do not commit unauthorized audio, private media files or unrelated build output.
- 不要提交未经授权的音频、私人媒体文件或无关构建产物。
- If you change the directory structure, update the CSS/JS paths in `index.html` at the same time.

## Feedback / 反馈

If you find a bug or have suggestions, feel free to open an issue:

https://github.com/zkd05105-sudo/children-day-gift/issues

如果你发现问题或有优化建议，欢迎提交 Issue。

## License / 许可证

This project is open-sourced under the [MIT License](LICENSE).

本项目基于 [MIT License](LICENSE) 开源。

---

Made with love by zkd05105-sudo | Children's Day 2026
