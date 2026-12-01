import { MaxHeap, MinHeap } from '@datastructures-js/heap';
import fs from 'fs';

fs.readFile('input.in','utf-8', (err,data) => {
    if(err) return console.log(err);

    const IDs = data.split("\r\n");
    const cnt = {};

    for(let id of IDs) {
        cnt[id] = (cnt[id] || 0) + 1;
    }

    const maxHeap = new MaxHeap(item => item.maxCnt);
    const minHeap = new MinHeap(item => item.minCnt);

    for(let id in cnt) {
        maxHeap.push({maxID: id, maxCnt: cnt[id]});
        minHeap.push({minID: id, minCnt: cnt[id]});
    }

    let p1 = 1;
    let p2 = 1;

    for(let i = 0; i < 3; i++) {
        let {maxID, maxCnt} = maxHeap.pop();
        let {minID, minCnt} = minHeap.pop();
        p1 *= parseInt(maxID);
        p2 *= parseInt(minID);
    }
    
    console.log(`p1: ${p1}`);
    console.log(`p2: ${p2}`);
});