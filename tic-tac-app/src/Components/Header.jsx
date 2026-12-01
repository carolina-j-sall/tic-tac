import React from 'react';
import './Header.css';
import { Link } from "react-router-dom";

function Header({ user }) {
  return (
    <header className="game-header">
      <div className="logo">
        <h1>POKÉ-TIC-TAC-TOE</h1>
      </div>

      <nav className="nav-links">
        <ul>
          {!user && <li><Link to="/">Login</Link></li>}
          {user && <li><Link to="/game">Game</Link></li>}
          <li><Link to="/leaderboard">Leaderboard</Link></li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;