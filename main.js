const square = document.querySelectorAll(".square");
const mole = document.querySelectorAll(".mole");
const timeLeft = document.querySelector("#time-left");
const score = document.querySelector("#score");

let result = 0;
let hitPosition;
let currentTime = 60;
let timeId = null;

function randomSquare() {
  square.forEach((item) => {
    item.classList.remove("mole");
  });

  let randomSquare = square[Math.floor(Math.random() * 9)];
  randomSquare.classList.add("mole");

  hitPosition = randomSquare.id;
}

square.forEach((item) => {
  item.addEventListener("mousedown", () => {
    if (item.id == hitPosition) {
      result++;
      score.textContent = result;
      hitPosition = null;
    }
  });
});

function moveMole() {
  timeId = setInterval(randomSquare, 500);
}

moveMole();

function countDown() {
  currentTime--;
  timeLeft.textContent = currentTime;
  if (currentTime == 0) {
    clearInterval(countDownTimerId);
    clearInterval(timeId);
    alert("Game over " + result);
  }
}

let countDownTimerId = setInterval(countDown, 1000);
