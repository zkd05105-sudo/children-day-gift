# 音频资源说明

本目录用于存放项目可选的本地音频文件。

项目默认不内置任何在线音乐链接，也不会自动加载音频。背景音乐按钮保留为可选功能，只有在 `assets/js/musicController.js` 中配置 `musicUrl` 后才会播放。

## 使用本地音乐

如果需要启用背景音乐，可以将自己拥有版权、已获授权或可合法使用的音频文件放入本目录，例如：

```text
assets/audio/background-music.mp3
```

然后在 `assets/js/musicController.js` 中配置：

```js
const musicUrl = 'assets/audio/background-music.mp3';
```

## 命名建议

- 使用英文小写和连字符。
- 避免空格和特殊符号。
- 示例：`children-day-theme.mp3`、`background-music.mp3`。

## 注意事项

- 上传 GitHub 前请确认音频版权或授权范围。
- 不要提交未经授权的歌曲、在线音乐直链或私人音频资源。
- 尽量压缩音频体积，避免页面加载过慢。
- 如果音乐地址为空，页面仍可正常运行，只是音乐按钮会提示尚未配置。
