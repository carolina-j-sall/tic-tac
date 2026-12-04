# Poké-tac game
A tic-tac-toe game developed by Denis, Dash, Carro and Carolina from Sundsgården folkhögskola from the courses Front-end developer and Tech for Women.

The game is a tic-tac-toe game logic but instead of X and O you get to pick you're own Pokémon.
One user has two players active, Player 1 and Player 2. So grab a buddy and let's see who wins this! 

## Documentation tech stack
**Front end**
- **React 19** with function components and hooks (`useState`, `useEffect`)
- **JavaScript (ES6+)** and **JSX**
- **React Router 7** (`react-router-dom`) for navigation between the login, create account, setup, game and leaderboard pages. The chosen players are passed to the game page with `useNavigate` and `useLocation`.
- **CSS** with one stylesheet per component, CSS variables for the theme, and Flexbox and Grid for layout. The pages are responsive, with media queries for desktop, tablet and mobile.

**Tooling**
- **Vite 8** as the build tool and development server, with `@vitejs/plugin-react`
- **ESLint 10** for linting, with `eslint-plugin-react-hooks` (checks the rules of hooks) and `eslint-plugin-react-refresh`

**Data and APIs**
- **PokeAPI** (https://pokeapi.co): a REST API called with `fetch` and `async/await` to get the Pokémon the players choose from. The Pokémon images are sprites from the PokeAPI sprites repository on GitHub.
- **localStorage** for user accounts, login state and each user's wins and draws. There is no backend or database.

**Game logic**
- The board size is controlled by one `size` value (3x3, 4x4 or 5x5), and the winning lines are generated with loops, so all three levels share the same code.
- Win and draw detection, a Play again function, and a leaderboard that reads the logged-in user's wins.

## Getting started
```bash
npm install     # install dependencies
npm run dev     # start the development server
npm run build   # build for production
npm run preview # preview the production build locally
npm run lint    # check the code with ESLint
```

## Local storage

The app has no backend or database. All user data is saved in the browser's `localStorage`, which keeps text under a name and survives page reloads. Since `localStorage` can only hold text, objects are converted with `JSON.stringify` when saving and `JSON.parse` when reading.

The data is handled in one place, `utils/authStorage.js`, which stores two things:

| Key | Contains |
| --- | --- |
| `tictac_users` | A list of all registered users |
| `tictac_current_user` | The username of the logged-in user |

Each user in the list has this shape:

```json
{
  "id": "1733300000000",
  "username": "example",
  "password": "...",
  "wins": 0,
  "losses": 0,
  "draws": 0
}
```

**What it is used for**
- **Accounts and login:** `registerUser` and `loginUser` create and check accounts, `getCurrentUser` keeps the user logged in when the page is reloaded, and `logoutUser` ends the session.
- **Results:** `updateUserStats` adds a win, loss or draw to a user. The game records the result when a round ends, and the leaderboard reads the logged-in user's wins.

**Limitations**
- Data is saved per browser and per device, so an account created in one browser doesn't exist in another.
- Passwords are stored as plain text and anyone with access to the browser can read them. This is fine for a learning project, but it is not secure and shouldn't be used for real accounts.
- Clearing the browser's site data deletes all users and scores.
