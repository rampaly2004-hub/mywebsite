// const http = require('http');

// const server = http.createServer((req, res) => {
//   if (req.url === '/hello') {
//     res.writeHead(200, { 'Content-Type': 'text/plain' });
//     res.end('Hello Rampal!');
//   }
// });

// server.listen(3000, () => console.log('Server running on port 3000'));


// const jsonStr = '{"name":"Rampal","age":21}';
// const obj = JSON.parse(jsonStr);   // Convert JSON → Object
// console.log(obj.name);             // Output: Rampal

// const backToJson = JSON.stringify(obj); // Convert Object → JSON
// console.log(backToJson);           // Output: {"name":"Rampal","age":21}



import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);