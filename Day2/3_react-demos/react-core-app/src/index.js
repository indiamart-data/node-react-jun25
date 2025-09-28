// import React from 'react';
// import ReactDOM from 'react-dom/client';
// import './index.css';
// import { HelloComponent } from './components/1_hello/HelloComponent';

// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(
//   <React.StrictMode>
//     <HelloComponent />
//   </React.StrictMode>
// );

// // -------------------------------------- Using Bootstrap
// // npm i bootstrap bootstrap-icons
// import 'bootstrap/dist/css/bootstrap.css'
// import 'bootstrap-icons/font/bootstrap-icons.css'
// import './index.css';

// import React from 'react';
// import ReactDOM from 'react-dom/client';
// import { HelloComponent } from './components/1_hello/HelloComponent';

// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(
//   <React.StrictMode>
//     <HelloComponent />
//   </React.StrictMode>
// );


// // -------------------------------------- Multi Component
// // npm i bootstrap bootstrap-icons
// import 'bootstrap/dist/css/bootstrap.css'
// import 'bootstrap-icons/font/bootstrap-icons.css'
// import './index.css';

// import React from 'react';
// import ReactDOM from 'react-dom/client';
// import ComponentOne from './components/2_multi-components/ComponentOne';
// import ComponentTwo from './components/2_multi-components/ComponentTwo';

// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(
//   <React.StrictMode>
//     <ComponentOne />
//     <ComponentTwo />
//   </React.StrictMode>
// );

// const root1 = ReactDOM.createRoot(document.getElementById('root1'));
// root1.render(
//   <React.StrictMode>
//     <ComponentOne />
//   </React.StrictMode>
// );

// const root2 = ReactDOM.createRoot(document.getElementById('root2'));
// root2.render(
//   <React.StrictMode>
//     <ComponentTwo />
//   </React.StrictMode>
// );

// -------------------------------------- Using Root Component
// npm i bootstrap bootstrap-icons
import 'bootstrap/dist/css/bootstrap.css'
import 'bootstrap-icons/font/bootstrap-icons.css'
import './index.css';

import React from 'react';
import ReactDOM from 'react-dom/client';
import RootComponent from './components/root/RootComponent';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <RootComponent />
  </React.StrictMode>
);


// function f1() {
//   console.log("Declaration: ", this);
// }

// const f2 = function () {
//   console.log("Expression: ", this);
// }

// const f3 = () => {
//   console.log("Arrow: ", this);
// }

// f1();
// f2();
// f3();

// let p1 = {id: 1, name: "p1"};

// // f1.call(p1);
// // f2.call(p1);
// // f3.call(p1);

// p1.f1 = f1;
// p1.f1();

// let p2 = {id: 1, name: "p1"};
// p2.f1 = f1;
// p2.f1();

// var emp1 = {
//   id: 1, name: "Manish", toJson: function () {
//     return JSON.stringify(this);
//   }
// };

// var emp2 = {
//   id: 2, name: "Abhijeet", toJson: function () {
//     return JSON.stringify(this);
//   }
// };

// console.log(emp1.toJson());
// console.log(emp2.toJson());

// var toJson = () => {
//   return JSON.stringify(this);
// }

// var emp1 = {
//   id: 1, name: "Manish"
// };

// var emp2 = {
//   id: 2, name: "Abhijeet"
// };

// console.log(toJson.call(emp1));
// console.log(toJson.call(emp2));

// // function Employee() {}

// // var e = new Employee();
// // console.log(e)
// // console.log(typeof e)