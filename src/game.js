/**
 * 五子棋游戏主文件
 * 使用 ES 模块语法
 */

// 导入配置常量
import { BOARD_SIZE, CELL_SIZE, PADDING } from './config.js';

// 导入游戏逻辑
import {
    initBoard,
    placePiece,
    checkWin,
    getCurrentPlayer,
    resetGame
} from './game-logic.js';

// 导入渲染器
import {
    initRenderer,
    drawBoard,
    drawPiece,
    showWinner
} from './renderer.js';

/**
 * 游戏状态管理类
 */
class GameState {
    constructor() {
        // 棋盘数组 - 0表示空，1表示黑棋，2表示白棋
        this.board = [];
        // 当前玩家 - 1表示黑棋，2表示白棋
        this.currentPlayer = 1;
        // 游戏是否结束
        this.gameOver = false;
        // Canvas 元素
        this.canvas = null;
        // Canvas 上下文
        this.ctx = null;
    }
}

// 创建全局游戏状态
const gameState = new GameState();

/**
 * 初始化游戏
 */
function initGame() {
    // 获取 Canvas 元素
    gameState.canvas = document.getElementById('board');
    gameState.ctx = gameState.canvas.getContext('2d');

    // 设置 Canvas 尺寸
    const boardPixelSize = BOARD_SIZE * CELL_SIZE + PADDING * 2;
    gameState.canvas.width = boardPixelSize;
    gameState.canvas.height = boardPixelSize;

    // 初始化棋盘
    gameState.board = initBoard(BOARD_SIZE);

    // 初始化渲染器
    initRenderer(gameState.ctx, CELL_SIZE, PADDING);

    // 绘制棋盘
    drawBoard(gameState.board);

    // 更新当前玩家显示
    updatePlayerDisplay();

    // 绑定点击事件
    gameState.canvas.addEventListener('click', handleBoardClick);

    // 绑定重新开始按钮
    document.getElementById('restart-btn').addEventListener('click', restartGame);

    console.log('游戏初始化完成');
}

/**
 * 处理棋盘点击事件
 * @param {MouseEvent} event - 鼠标事件
 */
function handleBoardClick(event) {
    // 如果游戏已结束，不允许落子
    if (gameState.gameOver) {
        return;
    }

    // 获取点击位置
    const rect = gameState.canvas.getBoundingClientRect();
    const x = event.clientX - rect.left - PADDING;
    const y = event.clientY - rect.top - PADDING;

    // 计算棋盘坐标，考虑点击点与交叉点的距离
    const col = Math.round((x + CELL_SIZE / 2) / CELL_SIZE);
    const row = Math.round((y + CELL_SIZE / 2) / CELL_SIZE);

    // 检查坐标是否有效
    if (col < 0 || col >= BOARD_SIZE || row < 0 || row >= BOARD_SIZE) {
        return;
    }

    // 计算点击位置与最近交叉点的距离
    const snapX = PADDING + col * CELL_SIZE;
    const snapY = PADDING + row * CELL_SIZE;
    const distance = Math.sqrt(Math.pow(event.clientX - rect.left - snapX, 2) + Math.pow(event.clientY - rect.top - snapY, 2));

    // 如果距离超过 CELL_SIZE/2，拒绝此次点击
    if (distance > CELL_SIZE / 2) {
        return;
    }

    // 尝试落子
    const success = placePiece(gameState.board, row, col, gameState.currentPlayer);

    if (success) {
        // 绘制棋子
        drawPiece(row, col, gameState.currentPlayer);

        // 检查是否获胜
        if (checkWin(gameState.board, row, col, gameState.currentPlayer)) {
            // 游戏结束，显示获胜者
            gameState.gameOver = true;
            const winner = gameState.currentPlayer === 1 ? '黑棋' : '白棋';
            showWinner(winner);
        } else {
            // 切换玩家
            gameState.currentPlayer = gameState.currentPlayer === 1 ? 2 : 1;
            updatePlayerDisplay();
        }
    }
}

/**
 * 更新当前玩家显示
 */
function updatePlayerDisplay() {
    const playerDisplay = document.getElementById('current-player');
    const playerName = getCurrentPlayer(gameState.currentPlayer);
    playerDisplay.textContent = `当前玩家: ${playerName}`;
}

/**
 * 重新开始游戏
 */
function restartGame() {
    // 重置游戏状态
    gameState.board = resetGame(BOARD_SIZE);
    gameState.currentPlayer = 1;
    gameState.gameOver = false;

    // 重绘棋盘
    drawBoard(gameState.board);
    updatePlayerDisplay();

    console.log('游戏已重新开始');
}

// 页面加载完成后初始化游戏
document.addEventListener('DOMContentLoaded', initGame);