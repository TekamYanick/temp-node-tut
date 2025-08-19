// GLOBALS (Any where in your app it can be accessed)

// __dirname - path to current directory
// __filename - filename
// require - function to use modules (CommonJS)
// module - info about current module (file)
// process - info about env where the program is being executed

console.log(`Path: ` + __dirname);
setInterval(() => {
    console.log('Hello World, am learning node!');
}, 2000);