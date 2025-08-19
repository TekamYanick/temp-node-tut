const { readFile, writeFile } = require('fs');

console.log('Start')

readFile('./content/first.txt', 'utf-8', (err, result) => {
    if (err) {
        console.log(err);
        return;
    }
    const first = result;
    readFile('./content/second.txt', 'utf-8', (err, result) => {
        if (err) {
            console.log(err);
            return;
        }

        const second = result;
        writeFile('./content/result-async.txt',
            `Here is the result : ${first}, ${second}`,
            (err, result) => {
                if (err) {
                    console.log(err);
                    return;
                }
                console.log('Done with this task!');
            }
        )
    })
}) // Work asynchronously so take as param the path, encoding and a call back (that contains err and result)

console.log('Strating next task...')

//Node offload the current running task and continue running the code, so that it shouldn't block the entire system.