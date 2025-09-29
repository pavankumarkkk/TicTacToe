const boxes = document.querySelectorAll(".box");
const msgContainer = document.querySelector(".msg-container");
const msg = document.querySelector("#msg");
const newBtn = document.querySelector("#new-btn");
const resetBtn = document.querySelector("#reset-btn");
const winnerPhoto = document.querySelector("#winner-photo");
const winSound = document.getElementById("win-sound");


let turnO = true; // true = O's turn, false = X's turn

const winPatterns = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (turnO) {
      box.innerText = "O";
      turnO = false;
    } else {
      box.innerText = "X";
      turnO = true;
    }
    box.disabled = true;

    // ✅ Check winner or draw
    checkWinner();
  });
});

function checkWinner() {
  let winnerFound = false;

  for (let pattern of winPatterns) {
    const [a,b,c] = pattern;
    const val1 = boxes[a].innerText;
    const val2 = boxes[b].innerText;
    const val3 = boxes[c].innerText;

    if (val1 !== "" && val1 === val2 && val2 === val3) {
      showWinner(val1);
      winnerFound = true;
      break;
    }
  }

  // ✅ If no winner and all boxes filled → Draw
  if (!winnerFound && isDraw()) {
    showDraw();
  }
}

function isDraw() {
  // every box has text
  return [...boxes].every(box => box.innerText !== "");
}

function showWinner(winner) {
  msg.innerText = `Winner is Player ${winner}`;
  winnerPhoto.src = (winner === "X")
    ? "playerx.jpg"
    : "playero.png";

  winnerPhoto.classList.remove("hidden");
  winSound.play();
  msgContainer.classList.remove("hide");
  disableBoxes();
}

function showDraw() {
  msg.innerText = "Game Draw!";
  winnerPhoto.classList.add("hidden");  // hide photo completely
  msgContainer.classList.remove("hide");
  disableBoxes();
}

function disableBoxes() {
  boxes.forEach(box => box.disabled = true);
}

function enableBoxes() {
  boxes.forEach(box => {
    box.disabled = false;
    box.innerText = "";
  });
  winnerPhoto.classList.add("hidden");    // reset hidden state
}

function resetGame() {
  enableBoxes();
  msgContainer.classList.add("hide");
  turnO = true;
}

newBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);
