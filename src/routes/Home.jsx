// import { useContext } from 'react'

// 3 - alterando valor do context

// import { CounterContext } from "../context/CounterContext.jsx";

// Components
import ChangeCounter from '../components/ChangeCounter.jsx';

// 4 - refatorando com hook o useContext custom

import { useCounterContext } from "../hooks/useCounterContext.jsx";

// 5 - contexto mais complexo 

import { useTitleColorContext } from "../hooks/useTitleColorContext.jsx";

const Home = () => {

  // const {counter} = useContext(CounterContext);
  
  const {counter} = useCounterContext();

  const { color, dispatch } = useTitleColorContext();

  const setTitleColor = (color) => {
    dispatch({type: color});
  };
  
  return (
    <div className='Home' style={{color: color}}>
      <h1>Home!</h1>
      <p>Valor do contador: {counter}</p>
      <ChangeCounter />

      {/* 6 - alterando contexto complexo */}
      <div>
        <button onClick={() => setTitleColor("RED")}>Vermelho</button>
        <button onClick={() => setTitleColor("BLUE")}>Azul</button>
      </div>
    </div>
  )
}

export default Home;