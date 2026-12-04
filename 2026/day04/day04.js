import { Queue } from '@datastructures-js/queue';
import fs from 'fs';

const COLORS = new Set("roygbv");

function verifyInstruction(instruction, barcode) {
    const N = instruction.length;

    for(let i = 0; i < barcode.length; i++) {
        if(barcode[i] === "?") continue;
        if(instruction[i%N] !== barcode[i]) return false;
    }

    return true;
}

function getShortestInstruction(barcode) {
    const q = new Queue();
    q.push("");
    
    while(q.size()) {
        let cur = q.pop();
        if(verifyInstruction(cur, barcode)) return cur;
        if(cur.length === barcode.length) continue;

        for(let c of COLORS) {
            q.push(cur+c);
        }
    }
}

fs.readFile('input.in','utf-8', (err, data) => {
    if(err) return console.log(err);

    const barcodes = data.split("\r\n");

    let p1 = 0;
    
    for(let barcode of barcodes) {
        const N = barcode.length;
        const cnt = {};
        
        for(let char of barcode) {
            cnt[char] = (cnt[char] || 0) + 1;
        }

        if(cnt["?"] === N || cnt["?"] === N-1) {
            p1 += 1;
        } else {
            let instruction = getShortestInstruction(barcode);
            p1 += instruction.length;
        }
    }

    console.log(`p1: ${p1}`);
    
    const bigBarcode = barcodes.join("");

    let start = 0;

    for(let i = 0; i < bigBarcode.length; i++) {
        if(bigBarcode[i] !== "?") {
            start = i;
            break;
        }
    }

    for(let len = start+1; len < bigBarcode.length; len++) {
        const CHARS = bigBarcode.slice(0,len);
        let isMatch = true;

        for(let i = len; i < bigBarcode.length; i++) {
            if(CHARS[i%len] !== bigBarcode[i] && CHARS[i%len] !== "?" && bigBarcode[i] !== "?") {
                isMatch = false;
                break;
            }
        }

        if(isMatch) {
            console.log(`p2: ${len}`);
            break;
        }
    }
});