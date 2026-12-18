import { useEffect, useRef, useState } from 'react';
import './StopWatch.css';

export default function StopWatch() {
  const [seconds, setSeconds] = useState<number>(0);
  const intervalRef = useRef<number | null>(null);

  const startTimer = () => {
    if (!intervalRef.current) {
      intervalRef.current = setInterval(() => {
        setSeconds(seconds => seconds + 1);
      }, 1000);
    }
  };

  const stopTimer = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const resetTimer = () => {
    stopTimer();
    setSeconds(0);
  };

  useEffect(() => {
    return () => {
      stopTimer();
    };
  }, []);

  return (
    <div className='timer'>
      <p>{seconds}</p>
      <div className='buttons'>
        <button className='button' onClick={() => startTimer()}>
          Iniciar
        </button>
        <button className='button' onClick={() => stopTimer()}>
          Detener
        </button>
        <button className='button' onClick={() => resetTimer()}>
          Limpiar
        </button>
      </div>
    </div>
  );
}
