import { useNavigate } from "react-router-dom";
import "./PlayAgain.css";

function PlayAgain({ onPlayAgain }) {
  const navigate = useNavigate();

  return (
    <div className="playAgainModal">
      <h6 className="playAgainTitle">
        Feeling the urge to go again? <br />
        See if you have what it takes!
      </h6>
      {onPlayAgain && (
        <button className="btn btnSecondary" onClick={onPlayAgain}>
          Play again
        </button>
      )}
      <button
        type="button"
        className="btn btnSecondary"
        onClick={() => navigate("/setup")}
      >
        Setup Game
      </button>
    </div>
  );
}

export default PlayAgain;