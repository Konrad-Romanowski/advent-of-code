import { Queue } from '@datastructures-js/queue';
import fs from 'fs';

function replace(num, replacedDigit, newDigit) {
    let s = num.toString().split("");

    for(let i = 0; i < s.length; i++) {
        if(s[i] === replacedDigit) s[i] = newDigit;
    }

    return parseInt(s.join(""));
}

function bksp(num) {
    if(num < 10) return 0;
    return Math.floor(num/10);
}

const MULT = /\*\d/g;
const DIV = /\/\d/g;
const DIG = /\d/g;
const REPLACE = /\d->\d/g;

fs.readFile('input.in','utf-8', (err, data) => {
    if(err) return console.log(err);

    const buttons = data.split(" ").map(btn => btn.slice(1,-1));

    const RESULTS = new Set();
    const q = new Queue();
    q.push([0,0]);

    while(q.size()) {
        let [num,round] = q.pop();

        RESULTS.add(num);

        for(let btn of buttons) {
            let digit = parseInt(btn.match(DIG));
            let newNum = num;

            if(btn.match(MULT)) newNum *= digit;
            if(btn.match(DIV)) newNum = Math.floor(num/digit);
            if(btn.length === 1) newNum = 10*num + digit;
            if(btn.match(REPLACE)) newNum = replace(num, btn[0], btn[3]);
            if(btn === "oct") newNum = parseInt(num.toString(8),10);
            if(btn === "bksp") newNum = bksp(num);

            if(round < 3 && !RESULTS.has(newNum)) {
                q.push([newNum, round+1]);
            }
        }
    }

    let p1 = 0;

    for(let res of RESULTS) {
        p1 += res;
    }

    console.log(`p1: ${p1}`);

    RESULTS.clear();
    q.push(0);

    while(q.size()) {
        let num = q.pop();
        RESULTS.add(num);

        for(let btn of buttons) {
            let digit = parseInt(btn.match(DIG));
            let newNum = num;

            if(btn.match(MULT)) newNum *= digit;
            if(btn.match(DIV)) newNum = Math.floor(num/digit);
            if(btn.length === 1) newNum = 10*num + digit;
            if(btn.match(REPLACE)) newNum = replace(num, btn[0], btn[3]);
            if(btn === "oct") newNum = parseInt(num.toString(8),10);
            if(btn === "bksp") newNum = bksp(num);

            if(!RESULTS.has(newNum) && newNum <= 9999) {
                q.push(newNum);
            }
        }
    }

    let p2 = 0;
    
    for(let res of RESULTS) {
        p2 += res;
    }

    console.log(`p2: ${p2}`);
});