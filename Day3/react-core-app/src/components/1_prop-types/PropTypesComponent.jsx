import React, { Component } from 'react';
import PropTypes from 'prop-types';

// class PropTypesComponent extends Component {
//     render() {
//         return (
//             <div>
//                 <h2 className="text-primary">Hello, {this.props.name.toUpperCase()} </h2>
//                 <h2 className="text-primary">You are from, {this.props.city}</h2>
//             </div>
//         );
//     }

//     // static get defaultProps() {
//     //     return {
//     //         name: "Manish",
//     //         city: "Pune"
//     //     };
//     // }

//     static get propTypes() {
//         return {
//             name: PropTypes.string.isRequired,
//             city: PropTypes.string.isRequired
//         };
//     }
// }

const PropTypesComponent = (props) => {
    return (
        <div>
            <h2 className="text-primary">Hello, {props.name.toUpperCase()} </h2>
            <h2 className="text-primary">You are from, {props.city}</h2>
        </div>
    );
}

PropTypesComponent.propTypes = {
    name: PropTypes.string.isRequired,
    city: PropTypes.string.isRequired,
    // products: PropTypes.arrayOf(PropTypes.shape({
    //     id: PropTypes.number.isRequired,
    //     name: PropTypes.string.isRequired,
    // }))
};

class PropTypesRoot extends Component {
    render() {
        return (
            <>
                {/* <PropTypesComponent /> */}
                {/* <hr />
                <PropTypesComponent name={"abhijeet"}/> */}
                <hr />
                <PropTypesComponent name={"abhijeet"} city={"Mumbai"}/>
            </>
        );
    }
}

export default PropTypesRoot;

function add(x = 0, y = 0) {
    if(typeof x === "number")
    return x + y;
}

add(2, 3);
add(2);
add();
add(2, 3, 4);

add("abc", "xyz");
