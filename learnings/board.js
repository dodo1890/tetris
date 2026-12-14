const createGrid = (rows, cols) => {
    const grid = [];
    for (let row = 0; row < rows; row++) {
        const innerArray = [];
        for (let col = 0; col < cols; col++) {
            innerArray.push(0);
        }
        grid.push(innerArray);
    }
    return grid;
};

const HEIGHT = 20;
const WIDTH = 10;
const board = createGrid(HEIGHT, WIDTH);

const showCursor = () => {
    process.stdout.write("\x1B[?25h");
};

const hideCursor = () => {
    process.stdout.write("\x1B[?25l");
};

const clearScreen = () => {
    process.stdout.write("\x1B[2J\x1B[H");
};

const displayGrid = (board) => {
    console.log(`${board.map((e) => e.join("")).join("\n")}`);
};

const updateCell = (board, row, col, value) => {
    board[row][col] = value;
};

const cleanup = () => {
    if (process.stdin.isTTY) process.stdin.setRawMode(false);
    showCursor();
    process.exit();
};

const initializeTerminal = () => {
    if (process.stdin.isTTY) process.stdin.setRawMode(true);
    clearScreen();
    hideCursor();
};

initializeTerminal();
// displayGrid(board);

process.stdin.on("data", (input) => {
    const string = input.toString();
    if (string === "r") {
        clearScreen();
    }
    if (input[0] === 3) cleanup();
});
