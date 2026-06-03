let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector(".reset-btn");

let turn0 = true;
let gameover = false;

const winpatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (box.innerText != "" || gameover) return;

    if (turn0) {
      box.innerText = "O";
      turn0 = false;
    } else {
      box.innerText = "X";
      turn0 = true;
    }
    box.disabled = true;
    checkWinner();
  });
});

resetbtn.addEventListener("click", () => {
  gameover = false;
  turn0 = true;
  boxes.forEach((box) => {
    box.innerText = "";
    box.disabled = false;
  });
});

const checkWinner = () => {
  for (let pattern of winpatterns) {
    let pos1 = boxes[pattern[0]].innerText;
    let pos2 = boxes[pattern[1]].innerText;
    let pos3 = boxes[pattern[2]].innerText;

    if (pos1 != "" && pos2 != "" && pos3 != "") {
      if (pos1 === pos2 && pos2 === pos3) {
        gameover = true;
        alert("Winner is: " + pos1);
        return;
      }
    }
  }
};