import { useState } from "react";
import PlayGame from "../Components/PlayGame";

function Game({user}) {
  const [size, setSize] = useState(3);
  
  return ( // Display the Game module
    <>
      <h3>Pick your level</h3>
      <button onClick={() => setSize(3)}>Easy</button>
      <button onClick={() => setSize(4)}>Medium</button>
      <button onClick={() => setSize(5)}>Hard</button>
      <PlayGame key={size} size={size} />
    </>
  )
}

export default Game;
