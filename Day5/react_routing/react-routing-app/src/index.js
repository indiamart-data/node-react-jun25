import 'bootstrap/dist/css/bootstrap.css'
import 'bootstrap-icons/font/bootstrap-icons.css'
import './index.css';

import React from 'react';
import ReactDOM from 'react-dom/client';
import RootComponent from './components/root/RootComponent';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  // <React.StrictMode>
    <RootComponent />
  // </React.StrictMode>
);

// function add(x, y) {
//   log("Add called with args,", x, y);
//   return x + y;
// }

// function log(message) {
//   console.log(message);
// }

// function add(x, y) {
//   return x + y;
// }

// function log(message) {
//   console.log(message);
// }

// function addWithLog(fn) {
//   return function (...args) {
//     log(`${fn.name}, called with args: ${[args]}`);
//     return fn(...args);
//   }
// }

// const addLogger = addWithLog(add);

// addLogger(2, 3);
// addLogger(20, 30);

// // function logger(fn) {
// //   return function (...args) {
// //     console.log(`${fn.name}, called with args: ${[args]}`);
// //     return fn(...args);
// //   }
// // }

// // @logger
// // function add(x, y) {
// //   return x + y;
// // }

// // @logger
// // function sub(x, y) {
// //   return x + y;
// // }

// // add(2, 3);
// // add(20, 30);