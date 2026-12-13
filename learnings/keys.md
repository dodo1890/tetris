"process.stdin.setRawMode(true);"

- this is for enabling raw mode.
- and also start taking inputs from keys

### "data"

process.stdin.on("data",...) is an event which enable it to take data in a certain format (i guess)

### process.stdin.setRawMode(false);

this also to turn off raw mode.
if you exist without turning it off.otherwise terminal might behave unexpectedly.
One important detail: raw mode changes terminal input settings, not the terminal's power or state permanently. Restoring it is good cleanup.

### process.stdin.setRawMode(true);

it will changes how an interactive terminal handles inputs

### process.exit();

- it is to stop the prosses.

* else you cant stop.
* because for some reason ctr + c didnt work.
* having this with a condition would be good.

### ANSI

|Game coordinate |Terminal coordinate|
|(0, 0) ---------|(1, 1) |
|(1, 0) ---------|(1, 2) |
|(0, 1) ---------|(2, 1) |
|(4, 3) ---------|(4, 5) |
