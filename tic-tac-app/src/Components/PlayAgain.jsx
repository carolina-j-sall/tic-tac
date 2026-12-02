import "./PlayAgain.css";

function PlayAgain ({onPlayAgain}) {
  return (
    <div className="playAgainModal">
      <h6 className="playAgainTitle">Feeling the urge to go again? <br />See if you have what it takes to end up on the leaderboard!</h6>
      <button className="btn btnSecondary" onClick={onPlayAgain}>
        Play again
      </button>
    </div>
  )
};

export default PlayAgain
