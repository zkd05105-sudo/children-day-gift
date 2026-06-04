# 图片资源说明

如果后续为项目补充截图、卡片图片或装饰图片，请统一放入本目录。

## 推荐用途

- 项目 README 预览图。
- 礼物拆箱预览图。
- 游戏界面截图。
- 卡片弹窗图片。
- 部署平台展示封面。
- Favicon 图标。
- 社交分享预览图。

## 命名规范

- 使用英文小写。
- 单词之间使用连字符。
- 避免空格、中文和特殊符号。

示例：

```text
preview-home.png
preview-game.png
favicon.png
memory-card-noodles.jpg
future-travel-cover.jpg
```

## 格式建议

- 截图优先使用 `.png`。
- 照片优先使用 `.jpg` 或 `.webp`。
- 透明图标可使用 `.png` 或 `.svg`。

## 路径示例

```md
![首页预览](assets/images/preview-home.png)
```

## SEO / 分享图建议

当前项目尚未放入真实截图或 favicon，因此 `index.html` 暂未启用 `favicon`、`og:image` 或 `twitter:image`，避免部署后出现无效资源请求。

如果后续补充资源，推荐文件名：

```text
assets/images/favicon.png
assets/images/preview-home.png
```

添加真实文件后，可在 `index.html` 中启用对应的 favicon 和社交分享图片标签。
