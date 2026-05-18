const fs = require('fs');
const readline = require('readline');

fs.readFile('info.txt', 'utf8', (err, data) => {
    if (!err) {
        console.log(data);
    }
});

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('', (answer) => {
    fs.appendFile('info.txt', '\n' + answer, (err) => {
        rl.close();
    });
});