/**
 * PokemonPicker Component
 * Built by Dash
 *
 * Fetches character sprites and data from PokéAPI so Player 1 and Player 2
 * can select custom Pokémon fighters for the Tic-Tac-Toe match.
 * (Kept in the repository as an alternative implementation; the team merged
 * PickPlayer.jsx into the active /setup route to avoid merge conflicts.)
 */
import { useEffect, useState } from "react";
import "./PokemonPicker.css";

const ROSTER_IDS = [1, 4, 7, 25, 39, 52, 94, 133, 143, 150];

export default function PokemonPicker({ onSelectCharacters }) {
  const [roster, setRoster] = useState([]);
  const [player1, setPlayer1] = useState(null);
  const [player2, setPlayer2] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setError(null);

    Promise.all(
      ROSTER_IDS.map((id) =>
        fetch(`https://pokeapi.co/api/v2/pokemon/${id}`).then((res) => {
          if (!res.ok) throw new Error(`Failed to fetch Pokémon #${id}`);
          return res.json();
        })
      )
    )
      .then((results) => {
        if (!isMounted) return;

        const formatted = results.map((p) => ({
          id: p.id,
          name: p.name,
          sprite:
            p.sprites?.other?.["official-artwork"]?.front_default ||
            p.sprites?.front_default,
        }));

        setRoster(formatted);
        setPlayer1(formatted[3]); // Default P1: Pikachu
        setPlayer2(formatted[6]); // Default P2: Gengar
        setLoading(false);
      })
      .catch((err) => {
        if (!isMounted) return;
        setError(err.message);
        setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (player1 && player2 && onSelectCharacters) {
      onSelectCharacters({ player1, player2 });
    }
  }, [player1, player2, onSelectCharacters]);

  if (loading) {
    return (
      <div className="pokemon-picker">
        <p>Loading Pokémon fighters from PokéAPI...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="pokemon-picker">
        <p>Could not load Pokémon: {error}</p>
      </div>
    );
  }

  return (
    <section className="pokemon-picker">
      <h2>Choose Your Fighters</h2>

      {/* Player 1 Selection */}
      <div className="picker-group">
        <p className="picker-label">
          Player 1 (X): <span className="picker-name">{player1?.name}</span>
        </p>
        <div className="roster-grid">
          {roster.map((p) => (
            <button
              key={`p1-${p.id}`}
              type="button"
              onClick={() => setPlayer1(p)}
              disabled={player2?.id === p.id}
              className={`roster-btn ${
                player1?.id === p.id ? "selected-p1" : ""
              }`}
              title={p.name}
            >
              <img src={p.sprite} alt={p.name} />
            </button>
          ))}
        </div>
      </div>

      {/* Player 2 Selection */}
      <div className="picker-group">
        <p className="picker-label">
          Player 2 / CPU (O):{" "}
          <span className="picker-name">{player2?.name}</span>
        </p>
        <div className="roster-grid">
          {roster.map((p) => (
            <button
              key={`p2-${p.id}`}
              type="button"
              onClick={() => setPlayer2(p)}
              disabled={player1?.id === p.id}
              className={`roster-btn ${
                player2?.id === p.id ? "selected-p2" : ""
              }`}
              title={p.name}
            >
              <img src={p.sprite} alt={p.name} />
            </button>
          ))}
        </div>
      </div>

      {/* Live Square Preview */}
      <div className="preview-strip">
        <p className="picker-label">Board Square Preview</p>
        <div className="preview-squares">
          <div className="preview-cell">
            {player1?.sprite && (
              <img src={player1.sprite} alt={player1.name} />
            )}
          </div>
          <div className="preview-cell" />
          <div className="preview-cell">
            {player2?.sprite && (
              <img src={player2.sprite} alt={player2.name} />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}