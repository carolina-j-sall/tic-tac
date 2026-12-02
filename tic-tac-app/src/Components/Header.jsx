import React from 'react';
import './Header.css';
import { Link, useNavigate } from "react-router-dom";

function Header({ user, onLogout }) {
  const navigate = useNavigate();

  function handleLogoutClick() {
    onLogout();
    navigate("/");
  }

  return (
    <header className="game-header">
      <div className="logo">
        <h1>POKÉ-TIC-TAC-TOE</h1>
      </div>

      <nav className="nav-links">
        <ul>
          {!user && <li><Link to="/">Login</Link></li>}
          {user && <li><Link to="/game">Game</Link></li>}
          {user && <li><Link to="/setup">Setup Game</Link></li>}
          <li><Link to="/leaderboard">Leaderboard</Link></li>
          {user && (
            <li>
              <button type="button" onClick={handleLogoutClick}>
                Log out
              </button>
            </li>
          )}
        </ul>
      </nav>
    </header>
  );
}

export default Header;
