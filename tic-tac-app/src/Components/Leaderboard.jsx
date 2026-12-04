import "./Leaderboard.css";
import trophyIcon from "../assets/trophy.svg";
import PlayAgain from "../Components/PlayAgain";
import { getCurrentUser } from "../utils/authStorage";

function Leaderboard () {
    const placeholders = [
    {username: "pokeMoon", score: 4},
    {username: "venusaur", score: 3},
    {username: "AshK", score: 1},
  ]

  const user = getCurrentUser();
  const activePlayers = [];

  if (user) {
    activePlayers.push({ username: user.username, score: user.wins});
  }

  const players = activePlayers.concat(placeholders);

  function createRow (row) {
    return (
      <div className="rowContainer" key={row.username}>
        <img src={trophyIcon} alt="" className="rowContainer_img"/>
        <h6 className="rowContainer_username">{row.username}</h6>
        <h6 className="rowContainer_score">Score: {row.score}</h6>
      </div>
    )
  }
  return (
    <div className="leaderboardContainer">
      <h1 className="leaderboardTitle">Leaderboard POKÉ-TAC</h1>
      <p>Let's see who's the leader in our game! Might it be you?</p>
      <>{players.map(createRow)}</>
       <PlayAgain />
    </div>
  )
}

export default Leaderboard;
