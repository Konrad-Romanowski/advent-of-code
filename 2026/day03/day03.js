import fs from 'fs';

function sort(arr) {
    return arr.sort((a,b) => {
        if(a[0] !== b[0]) return a[0] - b[0];
        return a[1] - b[1];
    });
}

fs.readFile('input.in','utf-8', (err, data) => {
    if(err) return console.log(err);

    const map = data.split("\r\n").map(line => line.split(""));
    const ROWS = map.length;
    const COLS = map[0].length;

    let p1 = 0;

    for(let r = 0; r < ROWS; r++) {
        for(let c = 0; c < COLS; c++) {
            if(map[r][c] === "#") {
                for(let d = 1; d < Math.min(ROWS-r, COLS-c); d++) {
                    if(map[r+d][c] === "#" && map[r+d][c+d] === "#" && map[r][c+d] === "#") {
                        p1++;
                    }
                }
            }
        }
    }

    console.log(`p1: ${p1}`);
    
    const SQUARES = new Set();

    for(let r = 0; r < ROWS; r++) {
        for(let c = 0; c < COLS; c++) {
            if(map[r][c] === "#") {

                for(let dr = 1; dr < Math.min(ROWS-r, COLS-c); dr++) {
                    for(let dc = 1; dc < Math.min(ROWS-r, COLS-c); dc++) {
                        if(0 <= c-dr && r+dr+dc < ROWS) {
                            if(map[r+dr][c+dc] === "#" && map[r+dr+dc][c+dc-dr] === "#" && map[r+dc][c-dr] === "#") {
                                SQUARES.add(JSON.stringify(sort([[r,c],[r+dr,c+dc],[r+dr+dc,c+dc-dr],[r+dc,c-dr]])));
                            }
                        }
                    }
                }

                for(let dr = 1; dr < Math.min(ROWS-r, COLS-c); dr++) {
                    for(let dc = 1; dc < Math.min(ROWS-r, COLS-c); dc++) {
                        if(0 <= r-dr && c+dc+dr < COLS) {
                            if(map[r-dr][c+dc] === "#" && map[r-dr+dc][c+dc+dr] === "#" && map[r+dc][c+dr] === "#") {
                                SQUARES.add(JSON.stringify(sort([[r,c],[r-dr,c+dc],[r-dr+dc,c+dc+dr],[r+dc,c+dr]])));
                            }
                        }
                    }
                }
                
            }
        }
    }
    
    console.log(`p2: ${p1 + SQUARES.size}`);
});