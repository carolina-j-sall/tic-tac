import { useState } from "react";
import Board from "../Components/GenerateBoard";
import calculateWinner from "../Components/CalculateWinner";
import PlayAgain from "./PlayAgain";
import { getCurrentUser, updateUserStats } from "../utils/authStorage";

function PlayGame({ size, player1, player2, onMatchEnd }) {
  const [board, setBoard] = useState(Array(size * size).fill(null));
  const [xIsNext, setXisNext] = useState(true);
  const winner = calculateWinner(board, size);

  function isFilled(square) {
    return square !== null;
  }

  const isDraw = !winner && board.every(isFilled);

  function getMessage() {
    if (winner) {
      return "Winner: " + (winner === "X" ? player1.name : player2.name);
    } else if (isDraw) {
      return "It's a draw! Nobody wins this time";
    } else {
      return "Next player: " + (xIsNext ? player1.name : player2.name);
    }
  }

  const handleClick = (i) => {
    const boardCopy = [...board];
    if (winner || boardCopy[i]) return;

    boardCopy[i] = xIsNext ? "X" : "O";
    setBoard(boardCopy);
    setXisNext(!xIsNext);

    const newWinner = calculateWinner(boardCopy, size);
    const user = getCurrentUser();
    const result = newWinner === "X" ? "win" : "loss";

    if (user) {
      if (newWinner) {
        updateUserStats(user.username, result);
      } else if (boardCopy.every(isFilled)) {
        updateUserStats(user.username, "draw");
      }
    }

    if (newWinner && onMatchEnd) {
      onMatchEnd(result);
    } else if (boardCopy.every(isFilled) && onMatchEnd) {
      onMatchEnd("draw");
    }
  };

  function restartGame() {
    console.log("restart clicked");
    setBoard(Array(size * size).fill(null));
  }

  return (
    <>
      <div className="game-div">
        <h5>{getMessage()}</h5>
        <Board
          squares={board}
          size={size}
          player1={player1}
          player2={player2}
          onClick={handleClick}
        />
        {winner || isDraw ? <PlayAgain onPlayAgain={restartGame} /> : null}
      </div>
    </>
  );
}

export default PlayGame;