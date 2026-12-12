process.stdin.setRawMode(true);

const WIDTH = 20;
const HEIGHT = 10;

const player = {
    x: 1,
    y: 5,
};

const arrows = {
    65: { dx: 0, dy: -1 },
    66: { dx: 0, dy: 1 },
    67: { dx: 1, dy: 0 },
    68: { dx: -1, dy: 0 },
};

const isArrowKey = (key) => key > 64 && key < 69;

const isValidMove = {
    x: (x) => x >= 0 && x < WIDTH,
    y: (y) => y >= 0 && y < HEIGHT,
};

const canMove = (nextX, nextY) => {
    return isValidMove.x(nextX) && isValidMove.y(nextY);
};

const updatePlayer = (player, key) => {
    const move = arrows[key];
    const oldX = player.x;
    const oldY = player.y;
    const nextX = player.x + move.dx;
    const nextY = player.y + move.dy;

    if (canMove(nextX, nextY)) {
        player.x = nextX;
        player.y = nextY;
        process.stdout.write(`\x1B[${oldY};${oldX}H `);
        process.stdout.write(`\x1B[${player.y};${player.x}H#`);
    }
};

process.stdout.write(`\x1B[${player.y};${player.x}H#`);

process.stdin.on("data", function (input) {
    const string = input.toString();
    if (string === "q") {
        process.stdin.setRawMode(false);
        process.exit();
    }

    const seq = input.toJSON().data;
    if (seq[0] === 27 && seq[1] === 91 && isArrowKey(seq[2])) {
        updatePlayer(player, seq[2]);
    }
});
