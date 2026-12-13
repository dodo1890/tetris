const WIDTH = 20;
const HEIGHT = 10;

const isValidMove = {
    x: (x) => x >= 0 && x < WIDTH,
    y: (y) => y >= 0 && y < HEIGHT,
};

const player = {
    x: 0,
    y: 0,
};

const move = {
    65: { dx: 0, dy: -1 },
    66: { dx: 0, dy: 1 },
    67: { dx: 1, dy: 0 },
    68: { dx: -1, dy: 0 },
};

const showCursor = () => {
    process.stdout.write("\x1B[?25h");
};

const hideCursor = () => {
    process.stdout.write("\x1B[?25l");
};

const canMove = (nextX, nextY) => {
    return isValidMove.x(nextX) && isValidMove.y(nextY);
};

const drawPlayer = (player) => {
    process.stdout.write(`\x1B[${player.y + 1};${player.x + 1}H#`);
};

const clearScreen = () => {
    process.stdout.write("\x1B[2J\x1B[H");
};

const isArrowKey = (key) => key > 64 && key < 69;

const cleanup = () => {
    if (process.stdin.isTTY) process.stdin.setRawMode(false);
    showCursor();
    process.exit();
};

const erasePlayer = (x, y) => {
    process.stdout.write(`\x1B[${y + 1};${x + 1}H `);
};

const updatePlayer = (player, changes) => {
    const oldX = player.x;
    const oldY = player.y;
    const nextX = player.x + move[changes].dx;
    const nextY = player.y + move[changes].dy;
    if (canMove(nextX, nextY)) {
        player.x = nextX;
        player.y = nextY;
        erasePlayer(oldX, oldY);
        drawPlayer(player);
    }
};

const initializeTerminal = () => {
    if (process.stdin.isTTY) process.stdin.setRawMode(true);
    clearScreen();
    hideCursor();
};

const resetGame = (player) => {
    player.x = 0;
    player.y = 0;
};

const initializeGame = (player) => {
    clearScreen();
    hideCursor();
    drawPlayer(player);
};

initializeTerminal();
initializeGame(player);

process.stdin.on("data", (input) => {
    const string = input.toString();
    const seq = input.toJSON().data;
    if (string === "r") {
        clearScreen();
        resetGame(player);
        drawPlayer(player);
    }
    if (input[0] === 3) cleanup();
    if (seq[0] === 27 && seq[1] === 91 && isArrowKey(seq[2])) {
        updatePlayer(player, seq[2]);
    }
});
