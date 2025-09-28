import React, { Component } from 'react';
import myClasses from './ComponentOne.module.css';

class ComponentOne extends Component {
    render() {
        return (
            <>
                <h1 className='text-primary'>Hello From Component One!</h1>
                <h1 className={myClasses.card}>From Component One!</h1>
            </>
        );
    }
}

export default ComponentOne;