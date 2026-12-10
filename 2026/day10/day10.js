import { Queue } from '@datastructures-js/queue';
import fs from 'fs';

const DIRS = [[0,1],[1,0],[0,-1],[-1,0]];

fs.readFile('input.in','utf-8', (err, data) => {
    if(err) return console.log(err);

    let regions = data.split("\r\n\r\n").map(region => region.split("\r\n"));
    regions = regions.map(region => region.map(line => line.split("")));
    
    const minStepsPerRegion = [];

    for(let region of regions) {
        const ROWS = region.length;
        const COLS = region[0].length;
        const map = structuredClone(region);
        const robots = new Set();
        let totalSteps = 0;

        for(let r = 1; r < ROWS-2; r++) {
            for(let c = 1; c < COLS-2; c++) {
                if(map[1][c] === "@") {
                    robots.add([1,c]);
                }
            }
        }
    
        for(let [row,col] of robots) {
            const q = new Queue();
            q.push([row,col,0]);
            map[row][col] = "#";

            while(q.size()) {
                let [r,c,steps] = q.pop();

                if(map[r][c] === "S") {
                    totalSteps += steps;
                    break;
                }

                for(let [dr,dc] of DIRS) {
                    let [nr,nc] = [r+dr,c+dc];

                    if(map[nr][nc] !== "#") {
                        map[r][c] = "#";
                        q.push([nr,nc,steps+1]);
                    }
                }
            }
        }

        minStepsPerRegion.push(totalSteps);
    }

    let p1 = minStepsPerRegion.reduce((res,num) => res *= num, 1);

    console.log(`p1: ${p1}`);
});