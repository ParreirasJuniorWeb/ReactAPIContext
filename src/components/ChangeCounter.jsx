import React, {useContext} from 'react';

import { CounterContext } from "../context/CounterContext";


// 4 - refatorando com hook o useContext custom

import { useCounterContext } from "../hooks/useCounterContext.jsx";


const ChangeCounter = () => {

    const { counter, setCounter } = useCounterContext();

  return (
    <div>
      <button onClick={() => setCounter(counter + 1)}>Incrementar</button>
    </div>
  )
}

export default ChangeCounter;