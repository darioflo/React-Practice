import { useRef, useState } from 'react';
import './UseRefPractice.css';

export default function UseRefPractice() {
  const [count, setCount] = useState<number>(0);
  const countRef = useRef(0);

  return (
    <div className='floating-panel use-ref-practice'>
      <div className='count'>
        <p>{count}</p>
        <button
          onClick={() => {
            setCount(count => (count += 1));
          }}
        >
          Aumentar State
        </button>
      </div>
      <div className='countRef'>
        <p>{countRef.current}</p>
        <button onClick={() => (countRef.current += 1)}>
          Aumentar countRef
        </button>
      </div>
      <button onClick={() => setCount(count => count + 1)}>
        Aumentar y renderizar
      </button>
    </div>
  );
}
