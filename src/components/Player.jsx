import { useState, useRef } from "react";
import { TimerChallenge } from "./TimerChallenge";

export default function Player() {
  const playerName = useRef();
  const [enteredPlayerName, setEnteredPlayerName] = useState(null);

  function onSubmit() {
    setEnteredPlayerName(playerName.current.value);
  }

  return (
    <section id="player">
      <h2>Welcome { enteredPlayerName ?? 'unknown entity'}</h2>
      <p>
        <input type="text" ref={playerName}/>
        <button onClick={onSubmit}>Set enteredInputName</button>
      </p>

      <TimerChallenge title="1 Second Challenge" targetTime={1} />
      <TimerChallenge title="5 Second Challenge" targetTime={5} />
      <TimerChallenge title="10 Second Challenge" targetTime={10} />
      <TimerChallenge title="15 Second Challenge" targetTime={15} />
    </section>
  );
}
