// npm is the world biggest code store.
// Some one some where has struggled with the same issue you are having and there for npm helps a lot.
// Helps us to reuse code in our projects.
// It contains everything starting from utility functions to larger librairies.
// There is no quality control on npm packages, so you are the one to control the garbage packages.

const http = require('http');

const server = http.createServer((req, res) => {
    if (req.url === '/') {
        res.end('Welcome to our home page');
        return;
    }
    if (req.url === '/about') {
        res.end('Welcome to our about page');
        return;
    }
    res.end(`
        <h1>Oops!</h1>
        <p>We can't seem to find the page you are looking for</p>
        <a href="/">Go back home</a>    
    `);
});

server.listen(5000);
