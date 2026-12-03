import {useState} from "react";
import Board from "../Components/GenerateBoard";
import calculateWinner from "../Components/CalculateWinner";
import PlayAgain from "./PlayAgain";
import { getCurrentUser, updateUserStats } from "../utils/authStorage";

function PlayGame ({size, player1, player2}) {
  const [board, setBoard] = useState(Array(size * size).fill(null)); // Usestate to set the board of 9 to null
  const [xIsNext, setXisNext] = useState(true); // Set X next useState
  const winner = calculateWinner(board, size); // Call the function CalculateWinner in helpers.js

  function isFilled (square) { // If every square is used on the board
    return square !== null;
  }

  const isDraw = !winner && board.every(isFilled); // If it's a draw and every square on the board is used

  function getMessage () {
    if (winner) {
      return "Winner: " + (winner === "X" ? player1.name : player2.name);
    } else if (isDraw) {
      return "It's a draw! Nobody wins this time";
    } else {
      return "Next player: " + (xIsNext ? player1.name : player2.name);
    }
  }

  const handleClick = i => { // Calculate the clicks on the squares
    const boardCopy = [...board]; // A copy of the board using the spread operator
    // If user click on occupied square or if the game is won, then return = stop
    if (winner || boardCopy[i]) return;
    // Put an X or O in the clicked square
      boardCopy[i] = xIsNext ? "X" : "O";
      setBoard(boardCopy);
      setXisNext(!xIsNext); // !xisNext equals to boolean opposite value
      const newWinner = calculateWinner(boardCopy, size);
      const user = getCurrentUser();

      if (user) {
        if (newWinner) {
          updateUserStats(user.username, "win");
        } else if (boardCopy.every(isFilled)) {
          updateUserStats(user.username, "draw");
        }
      }
  }

  function restartGame () { // logic to restart the game
    console.log("restart clicked");
    setBoard(Array(size * size).fill(null));
  }

  const renderMoves = () => { // Create a button that will restart the game
    return <button onClick={restartGame}>Restart game</button>
  }

  return ( // Show the board + Who won or lost + A restart button from renderMoves arrow function
    <>
      <div className="game-div">
        <h5>{getMessage()}</h5>
          <Board squares={board} size={size} player1={player1} player2={player2} onClick={handleClick}/>
        {/* {renderMoves()} Commented out the restart button for now, might not need it */}
        {winner || isDraw ? <PlayAgain onPlayAgain={restartGame} /> : null}
      </div>
    </>
  )
}

export default PlayGame;
