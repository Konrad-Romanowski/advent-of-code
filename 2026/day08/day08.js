import fs from 'fs';

fs.readFile('input.in','utf-8', (err, data) => {
    if(err) return console.log(err);

    let [seed, start, len] = data.split("\r\n");

    seed = seed.split(": ")[1].split("");
    start = parseInt(start.match(/\d+/)[0]);
    len = parseInt(len.match(/\d+/)[0]);

    let i = 0;

    while(seed.length < start + len) {
        let newPart = seed.slice(i, 2*i+1);
        seed = [...seed, ...newPart.reverse()];
        i++;
    }

    let p1 = seed.slice(start-1, start+len-1).join("");

    console.log(`p1: ${p1}`);
});