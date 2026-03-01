// 2 - criar provider
import { useState } from "react";
import { CounterContext } from "./CounterContext";

export const CounterContextProvider = ({ children }) => {

    const [counter, setCounter] = useState(5);

    return (
        <CounterContext.Provider value={{ counter, setCounter}}>
            {children}
        </CounterContext.Provider>
    );
};