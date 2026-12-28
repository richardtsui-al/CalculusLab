# 微积分研习室

[在线学习](https://richardtsui-al.github.io/CalculusLab/) · [下载离线版](https://github.com/richardtsui-al/CalculusLab/raw/refs/heads/main/index.html?download=1) · [下载完整压缩包](https://github.com/richardtsui-al/CalculusLab/archive/refs/heads/main.zip)

8 章、25 个专题、123 道练习，涵盖函数、极限、连续性、导数与微分、导数的应用和不定积分。

第一次打开可以从「导数与切线」开始。拖动曲线上的点，观察切线斜率如何变化，再点「随堂练习」从基础题做起。卡住时可以分两次看提示，提交后查看分步解析和易错点。

- **专项练习** 支持按章节、知识点和难度选题，也可以混合练习容易混淆的题型。
- **错题本** 能重练错题，做题时可回看对应的图解与公式。
- **公式速查** 支持关键词搜索。每道题有独立草稿纸，刷新或关闭页面后草稿会清空。

## 离线使用

把 `index.html` 保存在电脑上，用新版 Chrome 或 Edge 打开。若下载链接显示源码，可另存为 `index.html`，也可以下载完整压缩包，解压后打开根目录下的同名文件。公式字体、图标和题库都在这个文件里，断网后也能继续练习。

## 进度与隐私

做题记录、收藏和学习进度由当前浏览器保存在本机，页面不会把答题数据上传到服务器。在线版与离线版不自动同步。换网址、设备或浏览器，以及移动文件或清理浏览器数据前，请先备份。

1. 在原页面打开右上角的「学习数据管理」，选择「导出进度」保存 JSON 文件。
2. 在新页面选择「导入进度」，选中这份文件，核对题数后确认。导入会替换新页面原有的进度。

## 修改与构建

内容与交互源码放在 `src/`。用 Node.js 和 npm 在项目根目录运行以下命令，可检查题目、公式并重新生成 `index.html`。

```sh
npm ci
npm run build
```

## 开源许可与字体

本站原创程序代码按 [MIT 许可证](LICENSE) 开源。题目与讲解不在此代码许可范围内。英文字母和数字使用 [Google Sans](https://fonts.google.com/specimen/Google+Sans)，中文使用 [Noto Sans SC](https://fonts.google.com/noto/specimen/Noto+Sans+SC) 的可变字体子集。新增汉字若不在子集中，则由系统字体补齐。数学排版使用 [KaTeX](https://katex.org/)，图标使用 [Lucide](https://lucide.dev/)。第三方组件和字体各自保留原许可证，相关声明已随网页内嵌。
