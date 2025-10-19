# Copilot instructions — Tic-Tac-Toe (local)

Project purpose
- Minimal browser Tic-Tac-Toe game. Entry point: `src/tic-tac-toe.js` which exports the `Game` object.

How to run (verify locally)
- Check `package.json` for scripts. If a `start` or `dev` script exists, use those. This repo does not assume a particular bundler.

Key files and symbols
- `src/tic-tac-toe.js` — UI rendering and game logic. Important methods: `Game.init()`, `Game.handleClick()`, `isRowWin()`, `isColumnWin()`, `isDiagonalWin()`.
- `src/tic-tac-toe.css` — styles for `.board` and `.board__square`.

Current patterns (discoverable)
- Game currently reads/writes DOM squares (square.textContent) and uses element dataset `posX`/`posY`.
- Rendering is imperative (createElement + appendChild). No framework used.

Testing and CI
- No CI/workflows or test framework detected (check `package.json` and `.github/workflows` before assuming tests run).

Common hotspots / gotchas
- `checkWinConditions` must return a boolean — avoid returning the result of `console.log()`.
- When modifying source-of-truth (DOM vs boardState), update all win-check helpers (`isRowWin`, `isColumnWin`, `isDiagonalWin`).

Teaching preference (user request)
- Explain changes at a beginner level first. Provide a minimal working fix, then an optional "advanced" improvement section. Label advanced refactors clearly.

Proposals (not facts)
- Consider adding a `boardState` 2D array as the source-of-truth and an `isGameOver` flag.
- Consider converting `div` squares into `button` elements for accessibility.

Agent rules
- Only rely on files and scripts present in the repo. Do not assume additional tooling unless it's present.
- For non-trivial changes, create a small focused commit and include a one-line explanation.
- Do not push or open PRs without explicit user instruction.
