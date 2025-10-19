import "./tic-tac-toe.css";

export const Game = {
  size: 3,
  currentPlayer: "X",

  // #region ----- Rendering Methods -----
  renderGameContainer() {
    this.container = document.createElement("div");
    this.container.id = "tic-tac-toe";
    document.body.appendChild(this.container);
  },

  renderTitle() {
    this.title = document.createElement("div");
    this.title.classList.add("board__title");
    this.title.textContent = "Tic-Tac-Toe";
    this.container.appendChild(this.title);
  },

  renderBoard() {
    this.board = document.createElement("div");
    this.board.classList.add("board");
    this.container.appendChild(this.board);
  },

  renderSquares() {
    this.squares = [];
    
    for (let y = 0; y < this.size; y++) {
      const row = [];
      for (let x = 0; x < this.size; x++) {
        const square = document.createElement("div");
        square.classList.add("board__square");
        square.dataset.posY = y;
        square.dataset.posX = x;
        this.board.appendChild(square);
        row.push(square);
      }
      this.squares.push(row);
    }
  },
  // #endregion

  // #region ----- Event Handlers -----
  attachListeners() {
    const squares = this.board.querySelectorAll(".board__square");
    squares.forEach((square) => {
      square.addEventListener("click", () => {
        this.handleClick(square);
      });
    });
  },

  handleClick(square) {
    if (square.textContent !== "") return;

    square.textContent = this.currentPlayer;

    this.checkWinCondition(square);

    // MARK: TODO: Separate player switching from handleClick (implement SRP)
    this.currentPlayer = this.currentPlayer === "X" ? "O" : "X";
  },
  // #endregion

  // region ----- Game Logic -----
  checkWinCondition(clickedSquare) {
    const posX = Number(clickedSquare.dataset.posX);
    const posY = Number(clickedSquare.dataset.posY);

    // returns true when the given square belongs to the current player
    const squareBelongsToPlayer = (square) =>
      square.textContent === this.currentPlayer;

    const rowWin = this.squares[posY].every(squareBelongsToPlayer);
    const columnWin = this.squares.every((row) =>
      squareBelongsToPlayer(row[posX])
    );

    const diagonalWin = this.diagonals.some((diagonal) =>
      diagonal.every((pos) =>
        squareBelongsToPlayer(this.squares[pos.y][pos.x])
      )
    );

    return console.log(rowWin || columnWin || diagonalWin);
  },

  defineDiagonals() {
    this.diagonals = [];

    const diagonal1 = [];
    const diagonal2 = [];

    for (let i = 0; i < this.size; i++) {
      diagonal1.push({ x: i, y: i });
      diagonal2.push({ x: this.size - 1 - i, y: i });
    }
    this.diagonals.push(diagonal1, diagonal2);
  },

  // endregion

  init() {
    this.renderGameContainer();
    this.renderTitle();
    this.renderBoard();
    this.renderSquares();
    this.attachListeners();
    this.defineDiagonals();
  },
};
