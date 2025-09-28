import React, { useContext, useReducer } from "react"
import { counterReducer, initialState } from "./counter-reducer";

export const CounterContext = React.createContext();

export const CounterProvider = ({ children }) => {
    const [state, dispatch] = useReducer(counterReducer, initialState);

    return (
        <CounterContext.Provider value={{ state, dispatch }}>
            {children}
        </CounterContext.Provider>
    );
}

export const useCounter = () => {
    const context = useContext(CounterContext);

    if (context === undefined) {
        throw new Error('useCounter must be used wuth CounterProvider');
    }

    return context;
}