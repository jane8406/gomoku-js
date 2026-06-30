# 五子棋小游戏项目

## Bash命令

- npm run build: 前端项目无需构建
- npm run typecheck: TypeScript 项目需要配置 tsc
- npm run start: 启动本地服务器（端口 8000）

## 代码风格

- 使用 ES 模块（import/export）语法，而不是 CommonJS（require）
- 尽可能使用解构导入（例如 import { foo } from 'bar'）
- 在代码上加上中文注释

## 工作流程

- 在完成一系列代码更改后务必进行类型检查
- 为了性能考虑，优先运行单个测试，而不是整个测试套件

## 项目结构

```
gomoku-js/
├── index.html          # 主页面
├── package.json        # 项目配置
├── css/
│   └── style.css      # 样式文件
└── src/
    ├── game.js        # 游戏主入口
    ├── config.js      # 配置常量
    ├── game-logic.js  # 游戏逻辑
    └── renderer.js    # 渲染器
```