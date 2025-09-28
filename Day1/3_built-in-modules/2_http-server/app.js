// const http = require('http');

// const handler = (req, res) => { 
//     res.write('<h1>Hello World</h1>');
//     res.end()
// };

// const server = http.createServer(handler);

// server.listen(3000, () => {
//     console.log('Server is running on port 3000...');
// });

// ----------------------------------

const http = require('http');
const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, "public", "index.html");

const handler = (req, res) => {
    fs.readFile(filePath, 'utf-8', (err, data) => {
        if (err) {
            res.statusCode = 500;
            res.write("Internal Server Error");
            res.end;
        } else {
            res.statusCode = 200;
            res.write(data);
            res.end;
        }
    })
};

const server = http.createServer(handler);

server.listen(3000, () => {
    console.log('Server is running on port 3000...');
});