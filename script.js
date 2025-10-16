const Game = {
  size: 3,
  currentPlayer: "X",

  renderGameContainer() {
    const container = document.createElement("div");
    
  },

  renderBoard() {
    const board = document.createElement("div");
    board.classList.add("board");
    document.querySelector(".container").appendChild(board);
  },

  renderSquares() {
    const board = document.querySelector(".board");
    for (let y = 0; y < this.size; y++) {
      for (let x = 0; x < this.size; x++) {
        const square = document.createElement("div");
        square.classList.add("board__square");
        square.dataset.posY = y;
        square.dataset.posX = x;
        board.appendChild(square);
      }
    }
  },

  attachListeners() {
    const squares = document.querySelectorAll(".board__square");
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
    this.currentPlayer = this.currentPlayer === "X" ? "0" : "X";
  },

  init() {
    this.renderBoard();
    this.renderSquares();
    this.attachListeners();
  },
};

Game.init();
