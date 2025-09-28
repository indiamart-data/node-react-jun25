const http = require('http');
const express = require('express');
const path = require('path');

const indexPath = path.join(__dirname, "public", "index.html");
const aboutPath = path.join(__dirname, "public", "about.html");

const app = express();

app.get("/", (req, res) => {
    res.sendFile(indexPath);
});

app.get("/about", (req, res) => {
    res.sendFile(aboutPath);
});

const server = http.createServer(app);

server.listen(3000, () => {
    console.log('Server is running on port 3000...');
});