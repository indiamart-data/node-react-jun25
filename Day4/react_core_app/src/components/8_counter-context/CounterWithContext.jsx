import React, { useRef, useState } from 'react';
import { Counter } from './Counter';
import { CounterSibling } from './CounterSibling';

import './CounterContext';
import { CounterProvider } from './CounterContext';

const CounterWithContext = () => {
    const counterRef = useRef(null);
    const [message, setMessage] = useState("");

    const updateMessage = (flag) => {
        if (flag) {
            setMessage("Max click reached, please reset to continue...");
        } else {
            setMessage("");
        }
    }

    const p_reset = () => {
        console.log(counterRef);
        if (counterRef.current) {
            counterRef.current.reset();
        }
    }

    return (
        <CounterProvider>
            {message && <h2 className='text-center'>{message}</h2>}
            <Counter interval={5} ref={counterRef} onMax={updateMessage} />
            <CounterSibling interval={10} />

            <div className="d-grid gap-2 mx-auto col-6 mt-4">
                <button className="btn btn-warning" onClick={p_reset}>
                    <span className='fs-4'>Parent Reset</span>
                </button>
            </div>
        </CounterProvider>
    );
}

export default CounterWithContext;