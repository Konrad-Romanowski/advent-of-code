import fs from 'fs';

fs.readFile('input.in','utf-8', (err, data) => {
    if(err) return console.log(err);
    const connections = data.split("\r\n");

    const adj = {};

    for(let connection of connections) {
        let nodes = connection.match(/\d+/g);
        if(!(nodes[0] in adj)) adj[nodes[0]] = new Set();
        
        for(let i = 1; i < nodes.length; i++) {
            if(!(nodes[i] in adj)) adj[nodes[i]] = new Set();
            adj[nodes[0]].add(nodes[i]);
            adj[nodes[i]].add(nodes[0]);
        }
    }

    let prevLayer = new Set();
    let curLayer = new Set();
    let nextLayer = new Set();

    for(let node in adj) {
        if(adj[node].size <= 3) {
            curLayer.add(node);
            prevLayer.add(node);
        }
    }

    while(curLayer.size > 1) {
        nextLayer.clear();

        for(let node of curLayer) {
            for(let nei of adj[node]) {
                if(!prevLayer.has(nei) && !curLayer.has(nei)) {
                    nextLayer.add(nei);
                }
            }
        }

        prevLayer = new Set(curLayer);
        curLayer = new Set(nextLayer);
    }

    let p1 = null;

    for(let node of curLayer) {
        p1 = node;
    }

    console.log(`p1: ${p1}`);
});