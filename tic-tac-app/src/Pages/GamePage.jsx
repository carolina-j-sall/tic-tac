import { useState } from "react";
import { useLocation } from "react-router-dom";
import PlayGame from "../Components/PlayGame";
import Scoreboard from "../Components/Scoreboard";
import "../game-page.css";

function Game() {
  const location = useLocation();
  const player1 = location.state ? location.state.player1 : null;
  const player2 = location.state ? location.state.player2 : null;
  const [size, setSize] = useState(3);
  const [wins, setWins] = useState(0);
  const [losses, setLosses] = useState(0);
  const [draws, setDraws] = useState(0);

  function handleMatchEnd(result) {
    if (result === "win") {
      setWins((prev) => prev + 1);
    } else if (result === "loss") {
      setLosses((prev) => prev + 1);
    } else if (result === "draw") {
      setDraws((prev) => prev + 1);
    }
  }

  return (
    <>
      <div className="display-game">
        <div className="play-game">
          <h3>Pick your level</h3>
          {player1 && player2 ? <p>{player1.name} vs {player2.name}</p> : <p>Pick your players</p>}
          <button onClick={() => setSize(3)}>Easy</button>
          <button onClick={() => setSize(4)}>Medium</button>
          <button onClick={() => setSize(5)}>Hard</button>
          {player1 && player2 ? (
            <PlayGame
              key={size}
              size={size}
              player1={player1}
              player2={player2}
              onMatchEnd={handleMatchEnd}
            />
          ) : null}
        </div>

        <aside className="player-info">
          <div className="player-card">
            <h5>Player 1</h5>
            <p>Name: {player1 ? player1.name : ""}</p>
            {player1 && <img src={player1.image} alt={player1.name} />}
          </div>
          <div className="player-card">
            <h5>Player 2</h5>
            <p>Name: {player2 ? player2.name : ""}</p>
            {player2 && <img src={player2.image} alt={player2.name} />}
          </div>

          <Scoreboard wins={wins} losses={losses} draws={draws} />
        </aside>
      </div>
    </>
  );
}

export default Game;