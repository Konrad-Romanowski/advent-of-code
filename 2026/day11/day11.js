import fs from 'fs';

function calc(num1, num2, operator) {
    if(operator === "-") return num1 - num2;
    if(operator === "+") return num1 + num2;
    throw Error(`calc function error: ${num1} ${operator} ${num2}`);
}

function checkCondition(num1, condition, num2) {
    if(condition === "<") return num1 < num2;
    if(condition === ">") return num1 > num2;
    throw Error(`checkCondition function error: ${num1} ${condition} ${num2}`);
}

fs.readFile('input.in','utf-8', (err, data) => {
    if(err) return console.log(err);

    const instructions = data.split("\r\n").map(instruction => instruction.slice(6));
    let acc = 2026;

    for(let instruction of instructions) {
        let [operation, condition] = instruction.split(" if ");
        let canProcess = true;

        let [num1, num2] = operation.split(" + ");
        let operator = "+";
        if(!num2) {
            [num1, num2] = operation.split(" - ");
            operator = "-";
        }

        if(num1 === "acc") {
            num1 = acc;
            num2 = parseInt(num2);
        } else if(num2 === "acc") {
            num1 = parseInt(num1);
            num2 = acc;
        }

        if(condition) {
            let operator = condition.slice(4,5);
            let number = parseInt(condition.slice(6));
            canProcess = checkCondition(acc,operator,number);
        }

        if(canProcess) {
            acc = calc(num1, num2, operator);
        }
    }
    
    console.log(`p1: ${acc}`);
});