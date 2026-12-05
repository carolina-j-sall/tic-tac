import './Scoreboard.css';

function Scoreboard({ wins = 0, losses = 0, draws = 0 }) {
  return (
    <aside className="scoreboard">
      <h2>SCOREBOARD</h2>

      <div className="score-box">
        <p className="wins">Wins: <span>{wins}</span></p>
        <p className="losses">Losses: <span>{losses}</span></p>
        <p className="draws">Draws: <span>{draws}</span></p>
      </div>
    </aside>
  );
}

export default Scoreboard;