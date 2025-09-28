// import React from 'react';

import { useState } from "react"

// class ComponentWithProps extends React.Component {
//     constructor(p) {
//         super(p);

//         // this.props = { name: "IndiaMART" };
//         // this.props.name = "Abhijeet";

//         // Reference Copy
//         // this.state = this.props;

//         // Shallow Copy 
//         // this.state = { ...this.props };
//         // this.state = {
//         //     id: this.props.id,
//         //     name: this.props.name,
//         //     address: this.props.address
//         // };
//         // this.state.name = "Abhijeet";
//         // this.state.address.city = "Mumbai";

//         // Deep Copy
//         this.state = JSON.parse(JSON.stringify(this.props));
//         this.state.name = "Abhijeet";
//         this.state.address.city = "Mumbai";

//         // Lodash
//         // Immtable JS
//         // Immer JS

//         console.log("Ctor, State is: ", this.state);
//         console.log("Ctor, Props is: ", this.props);
//     }

//     render() {
//         console.log("Render, State is: ", this.state);
//         console.log("Render, Props is: ", this.props);

//         return (
// <>
//     <h2 className="text-primary">Component With Props</h2>
// </>
//             
//         );
//     }
// }

// export default ComponentWithProps;


const ComponentWithProps = (props) => {
    const [data] = useState(JSON.parse(JSON.stringify(props)));

    return (
        <>
            <h2 className="text-primary">Component With Props</h2>
        </>
    );
}

export default ComponentWithProps;
