import React, { Component } from 'react';

import myClasses from './ComponentTwo.module.css';

class ComponentTwo extends Component {
    render() {
        return (
            <>
                <h1 className='text-success'>Hello from Component Two </h1>
                <h1 className={myClasses.card}>From Component Two </h1>
            </>
        );
    }
}

export default ComponentTwo;