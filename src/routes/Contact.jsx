import React, { useContext } from 'react';

import {CounterContext} from "../context/CounterContext";

// 4 - refatorando com hook o useContext custom

import { useCounterContext } from "../hooks/useCounterContext.jsx";

// 5 - contexto mais complexo 

import { useTitleColorContext } from "../hooks/useTitleColorContext.jsx"

const Contact = () => {

    const {counter} = useCounterContext();

    const { color } = useTitleColorContext();

  return (
    <div className='Contact' style={{color: color}}>
      <h1>Contact!</h1>
      <p>Valor do contador: {counter}</p>
    </div>
  )
}

export default Contact;