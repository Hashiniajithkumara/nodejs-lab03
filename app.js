// ======================
// 1. Read File
// ======================
const fs = require('fs');


fs.readFile('file.txt', 'utf8', function (err, data) {
    if (err) throw err;
    console.log("Read File Output:");
    console.log(data);
});


// ======================
// 2. Write File
// ======================


fs.writeFile('file.txt', 'Hello World!', function (err) {
    if (err) throw err;
    console.log('File saved!');
});


// ======================
// 3. Create Web Server
// ======================
const http = require('http');


http.createServer(function (req, res) {
    res.writeHead(200, {'Content-Type': 'text/html'});
    res.write('Hello World from Web Server!');
    res.end();
}).listen(8080, () => {
    console.log("Server running at http://localhost:8080");
});


// ======================
// 4. HTTP Request
// ======================
const https = require('https');


https.get('https://jsonplaceholder.typicode.com/posts/1', (resp) => {
    let data = '';
    resp.on('data', (chunk) => { data += chunk; });
    resp.on('end', () => {
        console.log("HTTP Request Output:");
        console.log(JSON.parse(data));
    });
}).on('error', (err) => { console.log("Error: " + err.message); });

// ======================
// 5. Using a Module
// ======================


const myModule = require('./my-module.js');
console.log("Module Output:");
console.log(myModule.myFunction());

// ======================
// 6. Promises
// ======================
const myPromise = new Promise((resolve, reject) => {
    let condition = true; // change to false to test reject
    if (condition) resolve('Success!');
    else reject('Failure!');
});


myPromise.then(result => {
    console.log("Promise Output:");
    console.log(result);
}).catch(error => {
    console.log(error);
});


// ======================
// 7. Async/Await
// ======================


async function myFunction() {
    try {
        const result = await myPromise;
        console.log("Async/Await Output:");
        console.log(result);
    } catch (error) {
        console.log(error);
    }
}

myFunction();

