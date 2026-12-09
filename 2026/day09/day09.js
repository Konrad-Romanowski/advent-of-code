import fs from 'fs';

const printTime = {
    "|": 2,
    '-': 3,
    'F': 5,
    '7': 7,
    "L": 11,
    "J": 13,
    "#": 0,
    ".": 0,
}

function getTrace(r,c,map) {
    const ROWS = map.length;
    const COLS = map[0].length;

    let top = ".";
    let right = ".";
    let down = ".";
    let left = ".";

    // check top
    if(r === 0) {
        top = "#";
    } else if(0 <= r-1) {
        if(map[r-1][c] === "#" || map[r-1][c] === "J" || map[r-1][c] === "L" || map[r-1][c] === "-") {
            top = "#";
        } else if(map[r-1][c] === "7" || map[r-1][c] === "F" || map[r-1][c] === "|") {
            top = "+";
        }
    }

    // check right
    if(c === COLS-1) {
        right = "#";
    } else if(c+1 < COLS) {
        if(map[r][c+1] === "#" || map[r][c+1] === "L" || map[r][c+1] === "F" || map[r][c+1] === "|") {
            right = "#";
        } else if(map[r][c+1] === "7" || map[r][c+1] === "J" || map[r][c+1] === "-") {
            right = "+";
        }
    }

    // check down
    if(r === ROWS-1) {
        down = "#";
    } else if(r+1 <= ROWS) {
        if(map[r+1][c] === "#" || map[r+1][c] === "7" || map[r+1][c] === "F" || map[r+1][c] === "-") {
            down = "#";
        } else if(map[r+1][c] === "L" || map[r+1][c] === "J" || map[r+1][c] === "|") {
            down = "+";
        }
    }

    // check left
    if(c === 0) {
        left = "#";
    } else if(0 <= c-1) {
        if(map[r][c-1] === "#" || map[r][c-1] === "J" || map[r][c-1] === "7" || map[r][c-1] === "|") {
            left = "#";
        } else if(map[r][c-1] === "L" || map[r][c-1] === "F" || map[r][c-1] === "-") {
            left = "+";
        }
    }

    if(left === "+" && right === "+") return "-";
    if(top === "+" && down === "+") return "|";
    if(top === "+" && left === "+") return "J";
    if(top === "+" && right === "+") return "L";
    if(down === "+" && left === "+") return "7";
    if(down === "+" && right === "+") return "F";
    

    if(left === "#" && right === "#") return "|";
    if(top === "#" && down === "#") return "-";
    if(top === "#" && left === "#") return "F";
    if(top === "#" && right === "#") return "7";
    if(down === "#" && left === "#") return "L";
    if(down === "#" && right === "#") return "J";

    return ".";
}

fs.readFile('input.in','utf-8', (err, data) => {
    if(err) return console.log(err);

    const mainboard = data.split("\r\n").map(line => line.split(""));
    const ROWS = mainboard.length;
    const COLS = mainboard[0].length;

    let isNewTrace = true;

    while(isNewTrace) {
        isNewTrace = false;

        for(let r = 0; r < ROWS; r++) {
            for (let c = 0; c < COLS; c++) {
                let trace = mainboard[r][c];

                if(trace === ".") {
                    let newTrace = getTrace(r,c,mainboard);
                    
                    if(newTrace !== ".") {
                        mainboard[r][c] = newTrace;
                        isNewTrace = true;
                    }
                }
            }
        }
    }
    
    // for(let r = 0; r < ROWS; r++) {
    //     console.log(mainboard[r].join(""));
    // }

    let p1 = 0;

    for(let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
                p1 += printTime[mainboard[r][c]]*(r+1+1000*c);
        }
    }

    console.log(`p1: ${p1}`);
});