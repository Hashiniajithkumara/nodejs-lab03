// ===============================
// NodeJS Lab 03 - All Examples
// ===============================

const fs = require('fs');
const http = require('http');
const https = require('https');

// ===============================
// 1. Read File
// ===============================
function readFileExample() {
    fs.readFile('file.txt', 'utf8', function (err, data) {
        if (err) {
            console.log("Error reading file:", err.message);
            return;
        }
        console.log("Read File Output:");
        console.log(data);
    });
}

// ===============================
// 2. Write File
// ===============================
function writeFileExample() {
    fs.writeFile('file.txt', 'Hello World!', function (err) {
        if (err) {
            console.log("Error writing file:", err.message);
            return;
        }
        console.log("File saved successfully!");
    });
}

// ===============================
// 3. Create Web Server
// ===============================
function createWebServer() {
    const PORT = 3000; // Safe port

    http.createServer(function (req, res) {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.write('Hello World from Web Server!');
        res.end();
    }).listen(PORT, () => {
        console.log(`Server running at http://localhost:${PORT}`);
    });
}

// ===============================
// 4. HTTP Request
// ===============================
function httpRequestExample() {
    https.get('https://jsonplaceholder.typicode.com/posts/1', (resp) => {
        let data = '';

        resp.on('data', (chunk) => {
            data += chunk;
        });

        resp.on('end', () => {
            console.log("HTTP Request Output:");
            console.log(JSON.parse(data));
        });

    }).on('error', (err) => {
        console.log("Error:", err.message);
    });
}

// ===============================
// 5. Using a Module
// ===============================
function moduleExample() {
    const myModule = require('./my-module.js');
    console.log("Module Output:");
    console.log(myModule.myFunction());
}

// ===============================
// 6. Promises
// ===============================
function promiseExample() {
    const myPromise = new Promise((resolve, reject) => {
        let condition = true; // change to false to test reject
        if (condition) resolve('Success!');
        else reject('Failure!');
    });

    myPromise
        .then(result => {
            console.log("Promise Output:");
            console.log(result);
        })
        .catch(error => {
            console.log(error);
        });
}

// ===============================
// 7. Async/Await
// ===============================
async function asyncAwaitExample() {
    const myPromise = new Promise((resolve, reject) => {
        let condition = true;
        if (condition) resolve('Success!');
        else reject('Failure!');
    });

    try {
        const result = await myPromise;
        console.log("Async/Await Output:");
        console.log(result);
    } catch (error) {
        console.log(error);
    }
}
writeFileExample();     
readFileExample();     
promiseExample();       
asyncAwaitExample();   
httpRequestExample();   
moduleExample();        
createWebServer(); 

