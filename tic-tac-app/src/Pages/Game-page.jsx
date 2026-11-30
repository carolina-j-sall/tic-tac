function GamePage({ user }) {
  return (
    <div style={{ textAlign: "center", padding: "2rem" }}>
      <h2>Game Page</h2>
      <p>Welcome{user?.username ? `, ${user.username}` : ""}! Game board coming soon.</p>
    </div>
  );
}

export default GamePage;