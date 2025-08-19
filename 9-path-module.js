const path = require('path');

// console.log(path.sep); // Return platform specific seperator

const filePath = path.join('/content', 'subfolder', 'test.txt') // Join path with platform specific seperator

console.log(filePath);

const base = path.basename(filePath); // Returns the base name of a path
console.log('Path base: ' + base);

const absolute = path.resolve(__dirname,'content', 'subfolder', 'test.txt');
console.log('Absolute path: '+ absolute);