import { useState } from "react";

export default function Player() {
  const [enteredInputName, setEnteredInputName] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  function onInputChange(e) {
    setSubmitted(false);
    setEnteredInputName(e.target.value);
  }

  function onSubmit() {
    setSubmitted(true);
  }

  return (
    <section id="player">
      <h2>Welcome { submitted ? enteredInputName : 'unknown entity'}</h2>
      <p>
        <input type="text" onChange={onInputChange} value={enteredInputName}/>
        <button onClick={onSubmit}>Set enteredInputName</button>
      </p>
    </section>
  );
}
