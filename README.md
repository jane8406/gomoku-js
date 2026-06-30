# 五子棋小游戏

一个使用 ES 模块开发的五子棋网页游戏。

## 特性

- 🎮 双人对战模式
- 🎨 精美的渐变界面
- 🎯 标准的 15x15 棋盘
- ✨ 棋子光影效果
- 🏆 获胜提示

## 游戏规则

- 黑棋先行
- 双方轮流落子
- 先连成五子的一方获胜
- 可横向、纵向或斜向连成五子

## 如何运行

### 方法 1：使用 Python HTTP 服务器

```bash
cd gomoku-js
python -m http.server 8000
```

然后在浏览器中访问：`http://localhost:8000`

### 方法 2：使用 VS Code Live Server

1. 在 VS Code 中安装 Live Server 扩展
2. 右键点击 `index.html`
3. 选择 "Open with Live Server"

### 方法 3：直接打开

直接双击 `index.html` 文件在浏览器中打开（由于 ES 模块限制，某些功能可能受限）

## 技术栈

- 原生 JavaScript（ES6+）
- Canvas API
- ES 模块
- CSS3 渐变和动画

## 项目结构

```
gomoku-js/
├── index.html          # 主页面
├── package.json        # 项目配置
├── CLAUDE.md          # 项目规范
├── README.md          # 项目说明
├── css/
│   └── style.css      # 样式文件
└── src/
    ├── game.js        # 游戏主入口
    ├── config.js      # 配置常量
    ├── game-logic.js  # 游戏逻辑
    └── renderer.js    # 渲染器
```