import fs from 'fs';

function dist(lcol, rcol) {
    const color = "roygbv";
    const N = color.length;

    let l = color.indexOf(lcol); 
    let r = color.indexOf(rcol);
    
    if(l < r) {
        return r-l;
    } else {
        return N+r-l;
    }
}

fs.readFile('input.in','utf-8', (err, program) => {
    if(err) return console.log(err);

    let p1 = dist("r", program[0]);
    
    const cnt = {[program[0]] : 1};
    
    for(let i = 1; i < program.length; i++) {
        cnt[program[i]] = (cnt[program[i]] || 0) + 1;
        p1 += dist(program[i-1], program[i]);
    }
    
    const remainingColors = new Set();

    for(let col in cnt) {
        remainingColors.add(col);
    }
    
    let p2 = 0;
    let curCol = "r";

    while(remainingColors.size) {
        let maxDist = 0;
        let nextCol = "";

        for(let col of remainingColors) {
            if(maxDist < dist(curCol,col)) {
                maxDist = dist(curCol,col);
                nextCol = col;
            }
        }

        p2 += maxDist + 6 * (cnt[nextCol] - 1);
        curCol = nextCol;
        remainingColors.delete(nextCol);
    }
    
    console.log(`p1: ${p1}`);
    console.log(`p2: ${p2}`);
});