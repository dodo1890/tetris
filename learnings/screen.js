process.stdin.setRawMode(true);

process.stdout.write("\x1B[2J\x1B[H");
process.stdout.write("\x1B[?25l");

process.stdout.write("TETRIS");
process.stdout.write("\x1B[5;5H#");

const redraw = () => {
    process.stdout.write("TETRIS");
    process.stdout.write("\x1B[5;5H#");
    process.stdout.write("\x1B[H");
};

process.stdin.on("data", function (input) {
    const string = input.toString();
    if (string === "q") {
        process.stdin.setRawMode(false);
        process.stdout.write("\x1B[?25h");
        process.exit();
    }
    if (string === "c") {
        process.stdout.write("\x1B[2J\x1B[H");
    }
    if (string === "r") {
        redraw();
    }
});
