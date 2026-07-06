# gomoku-js_bugfix 问题清单

本文件记录从 `gomoku-js` 复制而来的五子棋项目中存在的已知问题，供后续逐项修复。
问题按严重程度从高到低排列，每条均给出涉及文件与建议修复方向。

---

## 1. 坐标计算冗余且易错（中）

**文件：** `src/game.js` — `handleBoardClick`

点击位置先做了一次减去 `PADDING` 的偏移，再使用 `Math.round((x + CELL_SIZE / 2) / CELL_SIZE)` 计算行列；
随后又用 `event.clientX - rect.left - snapX` 重新计算一次距离判定。两套计算逻辑混用同一个 `x/y`，
存在 `+ CELL_SIZE / 2` 的偏移，使得“四舍五入到最近交叉点”与“距离阈值判定”语义不一致，边缘点击容易落到错误交叉点。

**建议修复：** 统一为“最近交叉点”模型：
- `col = Math.round((event.clientX - rect.left - PADDING) / CELL_SIZE)`
- `row = Math.round((event.clientY - rect.top - PADDING) / CELL_SIZE)`
- 距离判定阈值直接用 `CELL_SIZE / 2`，对原始 `(clientX - rect.left)` 与 `snapX` 取差即可，
  不再引入 `+ CELL_SIZE / 2` 的偏移。

---

## 2. `placePiece` 未做边界检查（中）

**文件：** `src/game-logic.js` — `placePiece`

`placePiece(board, row, col, player)` 直接访问 `board[row][col]`，若 `row/col` 越界会抛出
`Cannot read properties of undefined`。目前依赖 `game.js` 里的边界判断保护，但逻辑函数本身不健壮，
被其他地方复用时极易崩溃。

**建议修复：** 在函数开头加入 `row/col` 范围校验并返回 `false`。

---

## 3. `checkWin` / `placePiece` 不处理“游戏已结束”状态（中）

**文件：** `src/game.js` — `handleBoardClick`、`src/game-logic.js`

`placePiece` 与 `checkWin` 本身不感知游戏是否结束。虽然 `handleBoardClick` 顶部有
`if (gameState.gameOver) return;`，但 `restartGame` 通过 `resetGame` 重置棋盘后，
`resetGame` 仅返回新棋盘数组，并未在逻辑层重置 `gameOver`/`currentPlayer`，状态重置职责散落在 UI 层，
容易出现“胜利提示残留但棋盘已清空”或“重置后仍可继续落子”类一致性 bug。

**建议修复：** 将游戏状态（含 `gameOver`、`currentPlayer`）封装进 `game-logic.js` 的状态对象，
由逻辑层统一提供 `reset`，UI 层只负责渲染。

---

## 4. `resetGame` 命名与职责误导（低）

**文件：** `src/game-logic.js` — `resetGame`

`resetGame(size)` 实际只是 `return initBoard(size)`，并未重置任何“游戏”状态（玩家、结束标志），
却被命名为“重置游戏”，容易让调用者误以为它完成完整重置。

**建议修复：** 改名为 `createBoard` / `newBoard`，或真正实现完整状态重置（与第 3 条一并处理）。

---

## 5. 胜利后未禁用落子提示，重绘可能残留残影（低）

**文件：** `src/renderer.js` — `drawBoard`、`showWinner`

`showWinner` 直接在棋盘画布上叠加半透明层和文字。`restartGame` 调用 `drawBoard` 重绘棋盘时
会先 `fillRect` 清屏，问题不大；但若后续扩展落子高亮、最后一手标记等功能，`drawBoard` 不会重绘
已有棋子，仅靠 `drawPiece` 逐个叠加，重绘流程缺少“重绘全部棋子”的入口，容易产生残影。

**建议修复：** 增加 `drawAllPieces(board)`，并在每次重绘时调用 `drawBoard` + `drawAllPieces`，
保证画布状态可完整重建。

---

## 6. `getCurrentPlayer` 命名歧义（低）

**文件：** `src/game-logic.js` — `getCurrentPlayer`

函数名为“获取当前玩家”，实则只把编号映射成名称（黑棋/白棋），并非返回当前玩家对象或编号。
`game.js` 中还另写了一份 `gameState.currentPlayer === 1 ? '黑棋' : '白棋'`，两处映射逻辑重复。

**建议修复：** 改名为 `getPlayerName(player)`，并让 `showWinner` 等处统一复用，避免硬编码。

---

## 7. 渲染器使用模块级可变状态，难以多实例化（低）

**文件：** `src/renderer.js`

`ctx`、`cellSize`、`padding` 是模块级 `let` 变量，通过 `initRenderer` 设置。这意味着同一页面
无法同时渲染多个棋盘实例，且模块状态在 HMR/测试场景下可能残留。

**建议修复：** 将渲染器改为工厂函数或类，`createRenderer(ctx, cellSize, padding)` 返回带方法的实例。

---

## 8. Canvas 不支持高 DPI / 响应式（低）

**文件：** `src/game.js` — `initGame`、`src/renderer.js`

画布尺寸按 `BOARD_SIZE * CELL_SIZE + PADDING * 2` 固定设置逻辑像素，未处理 `devicePixelRatio`，
在高清屏上线条/棋子会发虚；同时对小屏无响应式缩放，点击坐标换算也未考虑 CSS 缩放（依赖
`getBoundingClientRect` 尚可，但与第 1 条的计算混用放大了出错概率）。

**建议修复：** 引入 `devicePixelRatio` 缩放与 CSS 尺寸解耦，`drawBoard`/`drawPiece` 按逻辑坐标绘制。

---

## 修复优先级建议

1. 第 1 条（坐标计算）—— 直接影响落子准确性，优先修复。
2. 第 2、3 条（边界与状态一致性）—— 影响健壮性。
3. 第 4 ~ 8 条（命名、渲染、DPI）—— 重构与体验优化，可分批进行。
