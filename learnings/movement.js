process.stdin.setRawMode(true);

const player = {
    x: 1,
    y: 4,
};

const arrows = {
    65: (p) => (p.y -= 1),
    66: (p) => (p.y += 1),
    67: (p) => (p.x += 1),
    68: (p) => (p.x -= 1),
};

const moveCursor = (player, key) => {
    arrows[key](player);
};

const isArrowKey = (key) => {
    return key > 64 && key < 69;
};

const keepIn = {
    x: (p) => (p.x = Math.max(1, Math.min(19, p.x))),
    y: (p) => (p.y = Math.max(1, Math.min(9, p.y))),
};

const keepInsideScreen = (player) => {
    keepIn.x(player);
    keepIn.y(player);
};

const updatePlayer = (player, key) => {
    moveCursor(player, key);
    keepInsideScreen(player);
};

process.stdin.on("data", function (input) {
    const string = input.toString();
    if (string === "q") {
        process.stdin.setRawMode(false);
        process.exit();
    }

    const seq = input.toJSON().data;
    process.stdout.write(`\x1B[${player.y};${player.x}H`);
    process.stdout.write(" ");
    if (seq[0] === 27 && seq[1] === 91 && isArrowKey(seq[2])) {
        updatePlayer(player, seq[2]);
    }
    process.stdout.write(`\x1B[${player.y};${player.x}H`);
    process.stdout.write("#");
});
