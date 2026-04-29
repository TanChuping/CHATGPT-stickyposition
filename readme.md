# Typebar - Fixed Composer

## 中文

Typebar 是一个给 ChatGPT 网页版使用的轻量 Chrome / Chromium 扩展。它会把 ChatGPT 原本的输入框固定在页面底部，让你在长对话里也能一直看见输入框，边读边问，边学边打字。

### 为什么好用

ChatGPT 的长对话很容易越聊越长。比如学习时，你让 ChatGPT 出了一大串小测题、代码讲解、阅读材料或复习提纲，看到后面想继续追问时，常常要一路滑回底部找输入框；问完之后又要再滑回刚才看的地方。

Typebar 解决的就是这个小但很烦的问题：输入框始终固定在底部，你看到哪里就能在哪里继续问。适合学习、刷题、看代码、整理笔记、长文阅读和任何需要不断追问的场景。

### 适合场景

- 学习时边看 ChatGPT 的长回答，边继续追问
- 做小测、刷题、复习时不用反复上下滑动
- 看代码讲解、报错分析、重构建议时快速补充问题
- 阅读长文、论文摘要、教程时随时提问
- 写作、整理笔记、头脑风暴时保持输入框一直可见

### 功能

- 将 ChatGPT 原生输入框固定在页面底部
- 保留原页面的上传、语音、发送等功能
- 自动给对话底部留出空间，避免内容被输入框挡住
- 页面重渲染、窗口缩放后自动恢复固定状态
- 支持 `Alt + Q` 快速聚焦输入框
- 不收集数据，不注入远程脚本，不需要额外权限

### 安装

下载本项目后即可使用：

1. 打开 Chrome / Edge 的扩展管理页。
2. 开启「开发者模式」。
3. 点击「加载已解压的扩展程序」。
4. 选择本项目文件夹。
5. 打开 `https://chatgpt.com/` 测试。

### 开源

本项目已开源，代码很少，核心逻辑都在 `content.js` 里。你可以直接下载使用，也可以按自己的习惯修改。

### 免责声明

Typebar 是第三方开源工具，不是 OpenAI 官方产品，也没有得到 OpenAI 赞助、背书或认证。ChatGPT 和 OpenAI 相关名称属于其各自权利方。本扩展只在你的浏览器本地运行，用于改善网页使用体验。

---

## English

Typebar is a lightweight Chrome / Chromium extension for the ChatGPT web app. It keeps the native ChatGPT composer fixed at the bottom of the page, so you can keep typing while reading long conversations.

### Why It Helps

Long ChatGPT conversations can get awkward fast. When you are studying and ChatGPT gives you a long quiz, code explanation, reading note, or review outline, you often need to scroll all the way back to the bottom just to ask the next question. Then you scroll back again to continue reading.

Typebar fixes that small but annoying problem: the input box stays visible at the bottom. Wherever you are in the conversation, you can ask the next question immediately. It is useful for studying, coding, reading, note-taking, brainstorming, and any workflow that needs frequent follow-up questions.

### Use Cases

- Ask follow-up questions while reading long ChatGPT answers
- Work through quizzes, exercises, and study notes without losing your place
- Review code explanations, errors, and refactoring suggestions faster
- Read long articles, summaries, tutorials, or papers while asking questions
- Keep writing, thinking, and organizing notes without scrolling back down

### Features

- Keeps the native ChatGPT composer fixed at the bottom
- Preserves upload, voice, send, and other original page features
- Adds bottom spacing so content is not hidden behind the composer
- Recovers automatically after page re-rendering or window resizing
- Supports `Alt + Q` to focus the composer quickly
- No data collection, no remote scripts, no extra permissions

### Installation

Download the project and use it directly:

1. Open the Chrome / Edge extensions page.
2. Enable Developer Mode.
3. Click "Load unpacked".
4. Select this project folder.
5. Open `https://chatgpt.com/` and try it.

### Files

```text
manifest.json
content.js
icon.png
readme.md
```

### Open Source

This project is open source. The code is small, and the core logic is in `content.js`. You can download and use it directly, or modify it for your own workflow.

### Disclaimer

Typebar is a third-party open-source tool. It is not an official OpenAI product and is not sponsored, endorsed, or certified by OpenAI. ChatGPT and OpenAI-related names belong to their respective owners. This extension runs locally in your browser and is intended only to improve the web experience.
