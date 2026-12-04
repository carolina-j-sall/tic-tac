import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";


function PokemonList () { // SetPokemon, Set error message in case, set Player1/Player2 picks
  const [pokemons, setPokemons] = useState([]);
  const [error, setError] = useState(null);
  const [player1, setPlayer1] = useState(null);
  const [player2, setPlayer2] = useState(null);
  const navigate = useNavigate();

  function startGame () {
    navigate("/game", { state: { player1: player1, player2: player2 } });
  }

  function handlePick (pokemon) { // Handle which player picks which pokemon
    const id = getId(pokemon.url);
    const image = "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/" + id + ".png";
    const picked = { name: pokemon.name, image: image};

    if (player1 === null) {
      setPlayer1(picked);
    } else if (player2 === null && pokemon.name !== player1.name) {
      setPlayer2(picked);
    }
  }

  useEffect(() => {
    async function getPokemons () { // API call from PokeAPI
      try {
        const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=12");

        if (response.ok) {
          const data = await response.json();
          // console.log(data); // Trouble shooting in the console, can be commented out
          setPokemons(data.results);
        } else {
          setError("Could not load the Pokémon"); // In case of error loading specific Pokemon
        }
      } catch (err) {
        setError("Could not reach the server"); // In case of 500 server internal error
      }
    }

    getPokemons();
  }, []);

  function getId (url) { // Split the PokeAPI url to get the ID to each pokemon
    const parts = url.split("/");
    return parts[parts.length - 2];
  }

  function showPokemon (pokemon) { // GET ID from PokeAPI + image small size
    const id = getId(pokemon.url);
    const image = "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/" + id + ".png";
    return ( 
      <li key={pokemon.name}>
        <button onClick={() => handlePick(pokemon)}>
          <img src={image} alt={pokemon.name} />
          {pokemon.name}
        </button>
      </li>
    );
  }

  return ( // If player 1 has not picked, player 2 can't pick + show error message in case needed
    <>
      <p>Player 1: {player1 ? player1.name : "Not picked player yet"}</p>
      <p>Player 2: {player2 ? player2.name : "Not picked player yet"}</p>
      {player1 && player2 ? <button onClick={startGame}>Start Game</button> : null}
      {error ? <p>{error}</p> : <ul>{pokemons.map(showPokemon)}</ul>}
    </>
  )
}

export default PokemonList;
