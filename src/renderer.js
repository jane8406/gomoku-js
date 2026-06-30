/**
 * 渲染器模块
 * 负责绘制游戏界面
 */

// 导入配置常量
import {
    CELL_SIZE,
    PADDING,
    BLACK_COLOR,
    WHITE_COLOR,
    LINE_COLOR,
    BOARD_COLOR
} from './config.js';

// 画布上下文
let ctx = null;
// 格子大小
let cellSize = CELL_SIZE;
// 边距
let padding = PADDING;

/**
 * 初始化渲染器
 * @param {CanvasRenderingContext2D} context - Canvas 上下文
 * @param {number} size - 格子大小
 * @param {number} pad - 边距
 */
export function initRenderer(context, size, pad) {
    ctx = context;
    cellSize = size;
    padding = pad;
}

/**
 * 绘制棋盘
 * @param {number[][]} board - 棋盘数组
 */
export function drawBoard(board) {
    const boardSize = board.length;

    // 清空画布
    const totalSize = boardSize * cellSize + padding * 2;
    ctx.fillStyle = BOARD_COLOR;
    ctx.fillRect(0, 0, totalSize, totalSize);

    // 绘制横线
    ctx.strokeStyle = LINE_COLOR;
    ctx.lineWidth = 1;
    for (let i = 0; i < boardSize; i++) {
        const y = padding + i * cellSize;
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(padding + (boardSize - 1) * cellSize, y);
        ctx.stroke();
    }

    // 绘制竖线
    for (let j = 0; j < boardSize; j++) {
        const x = padding + j * cellSize;
        ctx.beginPath();
        ctx.moveTo(x, padding);
        ctx.lineTo(x, padding + (boardSize - 1) * cellSize);
        ctx.stroke();
    }

    // 绘制棋盘上的五个星位点
    drawStarPoints(boardSize);
}

/**
 * 绘制棋盘的星位点
 * @param {number} boardSize - 棋盘大小
 */
function drawStarPoints(boardSize) {
    const starPoints = [
        // 天元（中心点）
        { row: Math.floor(boardSize / 2), col: Math.floor(boardSize / 2) }
    ];

    // 如果棋盘足够大，添加更多星位点
    if (boardSize >= 15) {
        starPoints.push(
            { row: 3, col: 3 },
            { row: 3, col: boardSize - 4 },
            { row: boardSize - 4, col: 3 },
            { row: boardSize - 4, col: boardSize - 4 }
        );
    }

    // 绘制星位点
    ctx.fillStyle = LINE_COLOR;
    for (const { row, col } of starPoints) {
        const x = padding + col * cellSize;
        const y = padding + row * cellSize;
        ctx.beginPath();
        ctx.arc(x, y, 3, 0, Math.PI * 2);
        ctx.fill();
    }
}

/**
 * 绘制棋子
 * @param {number} row - 行索引
 * @param {number} col - 列索引
 * @param {number} player - 玩家（1=黑棋，2=白棋）
 */
export function drawPiece(row, col, player) {
    const x = padding + col * cellSize;
    const y = padding + row * cellSize;
    const radius = cellSize * 0.4;

    // 绘制棋子阴影
    ctx.beginPath();
    ctx.arc(x + 2, y + 2, radius, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
    ctx.fill();

    // 绘制棋子
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);

    // 设置棋子颜色
    const pieceColor = player === 1 ? BLACK_COLOR : WHITE_COLOR;
    ctx.fillStyle = pieceColor;
    ctx.fill();

    // 绘制棋子边框（白棋需要）
    if (player === 2) {
        ctx.strokeStyle = '#cccccc';
        ctx.lineWidth = 1;
        ctx.stroke();
    }

    // 添加棋子高光效果
    ctx.beginPath();
    ctx.arc(x - radius * 0.3, y - radius * 0.3, radius * 0.2, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
    ctx.fill();
}

/**
 * 显示获胜者
 * @param {string} winner - 获胜者名称
 */
export function showWinner(winner) {
    // 获取画布中心坐标
    const x = ctx.canvas.width / 2;
    const y = ctx.canvas.height / 2;

    // 绘制半透明背景
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.fillRect(x - 120, y - 40, 240, 80);

    // 绘制获胜信息
    ctx.fillStyle = '#333';
    ctx.font = 'bold 24px Microsoft YaHei';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${winner}获胜！`, x, y);

    // 显示点击提示
    ctx.font = '14px Microsoft YaHei';
    ctx.fillStyle = '#666';
    ctx.fillText('点击"重新开始"再玩一局', x, y + 25);
}