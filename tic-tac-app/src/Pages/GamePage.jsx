import { useState } from "react";
import { useLocation } from "react-router-dom";
import PlayGame from "../Components/PlayGame";
import "../game-page.css";

function Game({user}) {
  const location = useLocation();
  const player1 = location.state ? location.state.player1 : null;
  const player2 = location.state ? location.state.player2 : null;
  const [size, setSize] = useState(3);
  
  return ( // Display the Game module
    <>
      <h3>Pick your level</h3>
      {player1 && player2 ? <p>{player1.name} vs {player2.name}</p> : <p>Pick your players first</p>}
      <button onClick={() => setSize(3)}>Easy</button>
      <button onClick={() => setSize(4)}>Medium</button>
      <button onClick={() => setSize(5)}>Hard</button>
      {player1 && player2 ? <PlayGame key={size} size={size} player1={player1} player2={player2} /> : null}
    </>
  )
}

export default Game;
