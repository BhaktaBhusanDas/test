const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
<<<<<<< HEAD
    res.send('<h1>Hello world from dockerized Node.js App Version: 3.1 (Updated the Docker file to install curl command.)</h1>');
=======
    res.send('<h1>Hello world from dockerized Node.js App Version: 3.0 (Updated the Docker file to install curl command.)</h1>');
    res.send('<h1>Adding a new line in the code.</h1>');
>>>>>>> test2
});

app.listen(port, () => {
    console.log(`App listning at http:localhost:${port}`);
});