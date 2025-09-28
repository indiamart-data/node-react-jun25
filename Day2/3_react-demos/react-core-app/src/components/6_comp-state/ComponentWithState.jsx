// import React from 'react';

import { useState } from "react";

// class ComponentWithState extends React.Component {
//     constructor() {
//         super();
//         this.state = { name: "IndiaMART" };
//         this.message = "Hi Everyone";
//     }

//     render() {
//         return (
//             <>
//                 <h1>Hello, {this.state.name}</h1>
//                 <h1>{this.message}</h1>
//             </>
//         );
//     }
// }

// export default ComponentWithState;


// ---------------------------------------------------

const ComponentWithState = function () {
    const [data] = useState({ name: "IndiaMART" });

    return (
        <>
            <h1>Hello, {data.name}</h1>
        </>
    );
}

export default ComponentWithState;

// Array Destructuring
// var arr = [10, 20, 30, 40, 50];

// var x = arr[0];
// var y = arr[1];
// var z = arr[2];
// var a = arr[4];
// var b = arr[5];
// var c = arr[6];

// console.log(x)

// var [x, y, z, a, b, c] = arr;

// Object Destructuring
// var obj = { id: 1, name: "Manish" };

// var id = obj.id;
// var name = obj.name;

// var {id, name} = obj;
