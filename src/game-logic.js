/**
 * 游戏逻辑模块
 */

/**
 * 初始化棋盘
 * @param {number} size - 棋盘大小
 * @returns {number[][]} - 初始化后的棋盘数组
 */
export function initBoard(size) {
    // 创建 size x size 的二维数组，全部初始化为 0
    return Array.from({ length: size }, () => Array(size).fill(0));
}

/**
 * 在指定位置落子
 * @param {number[][]} board - 棋盘数组
 * @param {number} row - 行索引
 * @param {number} col - 列索引
 * @param {number} player - 玩家（1=黑棋，2=白棋）
 * @returns {boolean} - 是否落子成功
 */
export function placePiece(board, row, col, player) {
    // 检查位置是否为空
    if (board[row][col] !== 0) {
        return false;
    }

    // 落子
    board[row][col] = player;
    return true;
}

/**
 * 检查是否获胜
 * @param {number[][]} board - 棋盘数组
 * @param {number} row - 最后落子的行
 * @param {number} col - 最后落子的列
 * @param {number} player - 玩家（1=黑棋，2=白棋）
 * @returns {boolean} - 是否获胜
 */
export function checkWin(board, row, col, player) {
    const directions = [
        // 水平方向
        { dr: 0, dc: 1 },
        // 垂直方向
        { dr: 1, dc: 0 },
        // 对角线方向（左上到右下）
        { dr: 1, dc: 1 },
        // 反对角线方向（右上到左下）
        { dr: 1, dc: -1 }
    ];

    // 检查所有方向
    for (const { dr, dc } of directions) {
        if (checkDirection(board, row, col, player, dr, dc)) {
            return true;
        }
    }

    return false;
}

/**
 * 检查特定方向是否有五子连珠
 * @param {number[][]} board - 棋盘数组
 * @param {number} row - 中心行
 * @param {number} col - 中心列
 * @param {number} player - 玩家
 * @param {number} dr - 行增量
 * @param {number} dc - 列增量
 * @returns {boolean} - 是否有五子连珠
 */
function checkDirection(board, row, col, player, dr, dc) {
    let count = 1; // 包含当前落子

    // 向正方向检查
    let r = row + dr;
    let c = col + dc;
    while (r >= 0 && r < board.length && c >= 0 && c < board[0].length && board[r][c] === player) {
        count++;
        r += dr;
        c += dc;
    }

    // 向反方向检查
    r = row - dr;
    c = col - dc;
    while (r >= 0 && r < board.length && c >= 0 && c < board[0].length && board[r][c] === player) {
        count++;
        r -= dr;
        c -= dc;
    }

    // 检查是否达到五子
    return count >= 5;
}

/**
 * 获取当前玩家名称
 * @param {number} player - 玩家编号
 * @returns {string} - 玩家名称
 */
export function getCurrentPlayer(player) {
    return player === 1 ? '黑棋' : '白棋';
}

/**
 * 重置游戏
 * @param {number} size - 棋盘大小
 * @returns {number[][]} - 重置后的棋盘
 */
export function resetGame(size) {
    return initBoard(size);
}