import { useMemo, useState } from 'react';
import './UseMemoPractice.css';

export default function UseMemoPractice() {
  const [number, setNumber] = useState(0);
  const [dark, setDark] = useState(false);

  const expensiveCalculation = () => {
    console.log('Calculando...');
    let result = 0;

    for (let i = 0; i < 100000000; i++) {
      result += 1;
    }

    return result + number;
  };

  const calculation = useMemo(() => {
    return expensiveCalculation();
  }, [number]);

  return (
    <div
      className={`use-memo-practice${dark ? ' use-memo-practice--dark' : ''}`}
    >
      <h2 className='use-memo-practice__title'>Práctica de useMemo</h2>
      <p className='use-memo-practice__result'>{calculation}</p>

      <button
        className='use-memo-practice__button use-memo-practice__button--increment'
        onClick={() => setNumber(number => number + 1)}
      >
        Incrementar
      </button>

      <button
        className='use-memo-practice__button use-memo-practice__button--theme'
        onClick={() => setDark(dark => !dark)}
      >
        Cambiar tema
      </button>
    </div>
  );
}
