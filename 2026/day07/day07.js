import fs from 'fs';

fs.readFile('input.in','utf-8', (err, data) => {
    if(err) return console.log(err);
    const instructions = data.split("\r\n");

    const pos = {};

    for(let instr of instructions) {
        let point = instr.slice(0,instr.indexOf(" "));
        if(instr.includes(" at ")) {
            let [x, y] = instr.match(/\d+\,\d+/g)[0].split(",");
            pos[point] = {type: "at", x: parseInt(x), y: parseInt(y)};

        } else if(instr.includes(" from ")) {
            let [offsetX, offsetY] = instr.match(/(\+|\-)\d+,(\+|\-)\d+/g)[0].split(",");
            let pointFrom = instr.slice(instr.indexOf(" from ")+6);
            pos[point] = {type: "from", pointFrom, x: parseInt(offsetX), y: parseInt(offsetY)};
        } else {
            let [p1, p2] = instr.match(/\w+ and \w+/g)[0].split(" and ");
            pos[point] = {type: "between", p1, p2};
        }
    }

    function getPosOf(p) {
        if(pos[p].type === "between") {
            let p1 = getPosOf(pos[p].p1);
            let p2 = getPosOf(pos[p].p2);

            let pX = (p1.x+p2.x)/2;
            let pY = (p1.y+p2.y)/2;
            
            pos[p] = {type: "at", x: pX, y: pY};
        }
        
        if(pos[p].type === "from") {
            let pointFrom = getPosOf(pos[p].pointFrom);
            let pX = pointFrom.x + pos[p].x;
            let pY = pointFrom.y + pos[p].y;

            pos[p] = {type: "at", x: pX, y: pY};
        }

        return pos[p];
    }

    let shovel = getPosOf("SHOVEL");
    console.log(`p1: ${shovel.x},${shovel.y}`);
});