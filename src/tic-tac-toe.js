import "./tic-tac-toe.css";

export const Game = {
  size: 3,
  currentPlayer: "X",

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
    for (let y = 0; y < this.size; y++) {
      for (let x = 0; x < this.size; x++) {
        const square = document.createElement("div");
        square.classList.add("board__square");
        square.dataset.posY = y;
        square.dataset.posX = x;
        this.board.appendChild(square);
      }
    }
  },

  attachListeners() {
    const squares = this.board.querySelectorAll(".board__square");
    squares.forEach((square) => {
      square.addEventListener("click", () => {
        this.handleClick(square);
      });
    });
  },

  handleClick(square) {
    if (square.textContent !== "") {
      return;
    }
    square.textContent = this.currentPlayer;
    // MARK: TODO: Separate player switching from handleClick (implement SRP)
    this.currentPlayer = this.currentPlayer === "X" ? "O" : "X";
  },

  init() {
    this.renderGameContainer();
    this.renderTitle();
    this.renderBoard();
    this.renderSquares();
    this.attachListeners();
  },
};


