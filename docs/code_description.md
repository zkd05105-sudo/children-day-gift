# 代码说明

## index.html 结构

`index.html` 是页面内容入口，负责组织六个主要页面和全局交互节点：

- `head`：声明 SEO 信息、Open Graph / Twitter 分享信息、外部 CDN、字体和入口样式 `assets/css/style.css`。
- `header.site-controls`：放置进度条、音乐按钮、页面指示器、上一页/下一页按钮、卡片弹窗和胜利弹窗。
- `main.page-wrapper`：承载六个全屏 `section`。
- 六个 `section`：礼物拆箱、童年趣事、兑换商店、想对你说、接糖果游戏、不被定义的未来。
- 页面底部：按顺序加载各 JavaScript 控制器和 `main.js`。

每个主要 `section` 都使用 `aria-labelledby` 关联标题。卡片类交互元素在 HTML 中保留 `role="button"`、`tabindex="0"` 和 `aria-label`，JS 也会在初始化时进行兜底增强。

## CSS 模块说明

- `style.css`：样式入口，通过 `@import` 引入其他模块。
- `base.css`：CSS 变量、reset、body、字体、按钮基础样式、焦点样式和辅助类。
- `layout.css`：页面容器、翻页系统、section 背景、进度条、页面指示器、通用网格和页脚布局。
- `components.css`：音乐按钮、翻页按钮、礼物盒、回忆卡片、翻转卡、弹窗、游戏面板、未来卡片。
- `animations.css`：云朵、糖果、礼物爆炸、打字机、星光、气球、泡泡、纸屑和页面入场动画。
- `responsive.css`：平板、手机、安全区域和 `prefers-reduced-motion` 适配。

## JS 模块说明

- `main.js`：应用启动入口，按顺序初始化所有控制器。
- `pageController.js`：页面切换、进度条、页面指示器、翻页按钮、滚轮、触摸和键盘翻页。
- `musicController.js`：背景音乐懒加载、播放暂停、提示文案和错误处理。
- `modalController.js`：卡片弹窗、胜利弹窗、遮罩关闭和 ESC 关闭。
- `cardController.js`：童年趣事卡片、未来愿望卡片、兑换商店翻转卡和键盘操作。
- `typewriter.js`：打字机文字、进入页面启动、离开页面暂停。
- `game.js`：Canvas 游戏、篮子移动、糖果炸弹生成、分数计算、胜利判断和重新开始。
- `effects.js`：礼物拆箱粒子、鼠标星光、点击气球、背景泡泡、纸屑和动画开关。

所有模块通过 `window.ChildrenDayGift` 命名空间挂载，避免大量变量直接暴露到全局作用域。

## 页面切换逻辑

`pageController.js` 维护当前页索引和切换状态。切换时会：

- 校验目标页是否有效。
- 调用 `onBeforeChange` 暂停小游戏或打字机。
- 更新进度条和页面指示器。
- 为旧页面和新页面添加过渡类。
- 700ms 后归一化所有 section 状态。
- 调用 `onAfterChange` 启动打字机或准备游戏遮罩。

## 音乐播放逻辑

音乐按钮点击后才会读取 `musicUrl` 并调用 `play()`。项目默认不配置音频地址，避免内置未授权音乐。需要启用音乐时，请在 `assets/js/musicController.js` 中填入自己拥有版权、已获授权或可合法使用的音频文件/音频链接。

## 弹窗逻辑

卡片弹窗由 `modalController.js` 统一渲染标题、说明和媒体区域。支持点击关闭按钮、点击遮罩和按 ESC 关闭。胜利弹窗同样支持 ESC 和遮罩关闭。

## 翻转卡逻辑

兑换商店卡片点击后切换 `.flipped` 类。每次只允许一个翻转卡保持展开，新的卡片打开时会自动关闭其他卡片。

## 打字机逻辑

`typewriter.js` 使用异步循环逐字输出祝福语。离开第四屏时暂停，重新进入时从头启动，连续循环后会显示隐藏彩蛋文本。

## 游戏逻辑

`game.js` 使用 Canvas 绘制背景、篮子、糖果和炸弹。键盘 `←`、`→`、`A`、`D` 控制篮子，移动端可以在画布上拖动篮子。糖果增加分数，炸弹扣分，达到 100 分后暂停游戏并触发胜利弹窗。

## 特效逻辑

`effects.js` 管理非核心业务特效，包括礼物拆箱粒子、鼠标跟随星光、点击气球、背景泡泡和胜利纸屑。右下角连续双击三次可切换动画开关。

## 后续维护方式

- 修改视觉样式时优先定位到对应 CSS 模块。
- 修改页面切换行为时查看 `pageController.js`。
- 修改卡片内容时查看 `cardController.js` 中的数据数组。
- 修改音乐地址时查看 `musicController.js`。
- 修改小游戏规则时查看 `game.js` 的 `itemTypes`、分数逻辑和生成速度。
