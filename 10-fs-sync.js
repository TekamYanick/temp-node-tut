const { readFileSync, writeFileSync } = require('fs');

console.log('Start');

const first = readFileSync('./content/first.txt', 'utf-8');
const second = readFileSync('./content/second.txt', 'utf-8');

console.log(first, second);

writeFileSync(
    './content/result-sync.txt',
    `Here is the result : ${first}, ${second}`,
    { flag: 'a' }
)

console.log('Done with this task');
console.log('Starting the newt one');

// Here it is blocking, if a task takes much time, application is down.
