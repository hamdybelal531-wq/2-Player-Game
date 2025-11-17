let cards = document.querySelector(".Cards");
let Game = document.querySelector(".Game");
let player1 = document.querySelector(".player1");
let player2 = document.querySelector(".player2");
let lis = document.querySelectorAll(".Cards li");

let li1 = document.querySelector(".Cards li:first-child");
let li2 = document.querySelector(".Cards li:nth-child(2)");
let li3 = document.querySelector(".Cards li:nth-child(3)");
let li4 = document.querySelector(".Cards li:nth-child(4)");
let li5 = document.querySelector(".Cards li:nth-child(5)");
let li6 = document.querySelector(".Cards li:nth-child(6)");
let li7 = document.querySelector(".Cards li:nth-child(7)");
let li8 = document.querySelector(".Cards li:nth-child(8)");
let li9 = document.querySelector(".Cards li:last-child");

let endGame = document.querySelector(".End-Game");

let Reset = document.querySelector(".Reset");
Reset.addEventListener("click", function () {
  Game.style.pointerEvents = "auto";
  endGame.textContent = "";
  endGame.style.display = "none";
  player1.style.opacity = "1";
  player2.style.opacity = "0.5";
  checkforText = 1;
  lis.forEach((li) => {
    li.classList.remove("X");
    li.classList.remove("O");
    li.textContent = "";
    li.style.pointerEvents = "auto";
    li.style.opacity = "1";
  });
});

let cheackforText = 1;

lis.forEach((li) => {
  li.addEventListener("click", function (e) {
    if (cheackforText % 2 !== 0) {
      e.target.textContent = "X";
      e.target.classList.add("X");
      player1.style.opacity = "0.5";
      player2.style.opacity = "1";
    } else {
      e.target.textContent = "O";
      e.target.classList.add("O");
      player2.style.opacity = "0.5";
      player1.style.opacity = "1";
    }

    e.target.style.pointerEvents = "none";
    cheackforText++;

    // 🔹 التحقق من الفوز بعد كل نقرة
    checkWinner();
  });
});

// ✅ دالة التحقق من الفائز
function checkWinner() {
  const wins = [
    [li1, li2, li3],
    [li4, li5, li6],
    [li7, li8, li9],
    [li1, li4, li7],
    [li2, li5, li8],
    [li3, li6, li9],
    [li1, li5, li9],
    [li3, li5, li7],
  ];

  for (let combo of wins) {
    let [a, b, c] = combo;

    // لو X كسب
    if (
      a.classList.contains("X") &&
      b.classList.contains("X") &&
      c.classList.contains("X")
    ) {
      Game.style.pointerEvents = "none";
      endGame.style.display = "block";

      endGame.textContent = "Player X Wins!";
      highlightWinner(combo);
      player1.style.opacity = "1";
      player2.style.opacity = "0.5";
      lis.forEach((li) => {
        li.style.pointerEvents = "none";
      });
      return;
    }

    // لو O كسب
    if (
      a.classList.contains("O") &&
      b.classList.contains("O") &&
      c.classList.contains("O")
    ) {
      Game.style.pointerEvents = "none";
      lis.forEach((li) => {
        li.style.pointerEvents = "none";
      });
      endGame.style.display = "block";

      endGame.textContent = "Player O Wins!";
      highlightWinner(combo);
      player2.style.opacity = "1";
      player1.style.opacity = "0.5";
      return;
    }

    let allFilled = true;
    lis.forEach((box) => {
      if (box.textContent === "") {
        allFilled = false;
      }
    });

    if (allFilled) {
      Game.style.pointerEvents = "none";
      endGame.style.display = "block";

      endGame.textContent = "It's a draw!";
      player1.style.opacity = "0.5";
      player2.style.opacity = "0.5";
      lis.forEach((li) => {
        li.style.pointerEvents = "none";
      });
    }
  }
}

// ✅ دالة تجعل كل الخانات شفافة ما عدا الصف الفائز
function highlightWinner(winningCombo) {
  lis.forEach((li) => (li.style.opacity = "0.5")); // كلهم شفافية
  winningCombo.forEach((li) => (li.style.opacity = "1")); // الصف الفائز واضح
}
