const board = document.querySelector(".board");
const size = 3;

for (let y = 0; y < size; y++) {
  for (let x = 0; x < size; x++) {
    const square = document.createElement("div");
    square.classList.add("board__square");
    square.dataset.posY = y;
    square.dataset.posX = x;
    board.appendChild(square);
  }
}
