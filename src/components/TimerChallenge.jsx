import { useState, useRef } from 'react';
import ResultModal from './ResultModal.jsx';

export function TimerChallenge({title, targetTime}) {
  const [timeRemaining, setTimeRemaining] = useState(targetTime * 1000);
  const timer = useRef();
  const dialog = useRef();

  const timerisActive = timeRemaining < targetTime * 1000 && timeRemaining > 0;

  if (timeRemaining <= 0) {
    clearInterval(timer.current);
    setTimeRemaining(targetTime * 1000);
    dialog.current.open();
  }

  function handleStart() {
    timer.current = setInterval(() => {
      setTimeRemaining((prevTime) => prevTime - 10);
    }, 10);
  }

  function handleStop() {
    dialog.current.open();
    clearInterval(timer.current);
  }

  return (
    <>
      {<ResultModal ref={dialog} targetTime={targetTime} result="lost" />}
      <section className='challenge'>
        <h2>{title}</h2>
        <p className='challenge-time'>
          {targetTime} second{targetTime > `1` ? 's' : ''}
        </p>
        <p>
          <button onClick={timerisActive ? handleStop : handleStart}>
            {timerisActive ? 'Stop' : 'Start'} Challenge
          </button>
        </p>
        <p className={ timerisActive ? 'active' : undefined }>
          {timerisActive ? 'Time is running...' : 'Timer inactive'}
        </p>
      </section>
    </>
  );
}
