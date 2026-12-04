import PokemonPicker from "./Components/PokemonPicker";
import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Header from "./Components/Header";
import LoginPage from "./Pages/Login";
import CreateAccountPage from "./Pages/Create-account";
// import GamePage from "./Pages/Game-page";
import ShowLeaderboard from "./Components/Leaderboard";
import { getCurrentUser, logoutUser } from "./utils/authStorage";
import Game from "./Pages/GamePage";
import SetupGame from "./Pages/SetupGame";

function App() {
  const [user, setUser] = useState(() => getCurrentUser());

  const handleLogout = () => {
    logoutUser();
    setUser(null);
  };
  
  return (
    <BrowserRouter>
      <Header user={user} onLogout={handleLogout} />
      <Routes>
        <Route
          path="/"
          element={<LoginPage onLoginSuccess={(loggedInUser) => setUser(loggedInUser)} />}
        />
        <Route
          path="/login"
          element={<LoginPage onLoginSuccess={(loggedInUser) => setUser(loggedInUser)} />}
        />
        <Route
          path="/create-account"
          element={<CreateAccountPage onRegisterSuccess={(newUser) => setUser(newUser)} />}
        />
        <Route path="/game" element={<Game user={user} />} />
        <Route path="/setup" element={<SetupGame user={user} />} />
        <Route path="/leaderboard" element={<ShowLeaderboard />} />
        <Route path="*" element={<Navigate to="/" replace />} />
        <Route path="/pokemon-test" element={<PokemonPicker />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
