process.stdin.setRawMode(true);

const arrows = {
    65: "UP",
    66: "DOWN",
    67: "RIGHT",
    68: "LEFT",
};

process.stdin.on("data", function (input) {
    const string = input.toString();
    if (string === "q") {
        process.stdin.setRawMode(false);
        process.exit();
    }

    const seq = input.toJSON().data;
    console.log(seq);

    if (seq[0] === 27 && seq[1] === 91) {
        const result =
            arrows[seq[2]] === undefined
                ? "unknown key presse"
                : arrows[seq[2]];
        console.log(result);
    }
});
