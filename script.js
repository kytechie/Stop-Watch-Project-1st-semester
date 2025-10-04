// ==== Select DOM elements ====
const display = document.getElementById("display");
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const resetBtn = document.getElementById("resetBtn");
const themeToggle = document.getElementById("themeToggle");

// ==== Time variables ====
let hours = 0;
let minutes = 0;
let seconds = 0;
let timer = null;
let isRunning = false;

// ==== Update the display ====
function updateDisplay() {
  const h = String(hours).padStart(2, "0");
  const m = String(minutes).padStart(2, "0");
  const s = String(seconds).padStart(2, "0");
  display.textContent = `${h}:${m}:${s}`;
}

// ==== Start the timer ====
function startTimer() {
  if (isRunning) return; // Prevent multiple intervals
  isRunning = true;

  timer = setInterval(() => {
    seconds++;
    if (seconds === 60) {
      seconds = 0;
      minutes++;
    }
    if (minutes === 60) {
      minutes = 0;
      hours++;
    }
    updateDisplay();
  }, 1000); // Update every second
}

// ==== Stop the timer ====
function stopTimer() {
  clearInterval(timer);
  isRunning = false;
}

// ==== Reset the timer ====
function resetTimer() {
  clearInterval(timer);
  isRunning = false;
  hours = 0;
  minutes = 0;
  seconds = 0;
  updateDisplay();
}

// ==== Button event listeners ====
startBtn.addEventListener("click", startTimer);
stopBtn.addEventListener("click", stopTimer);
resetBtn.addEventListener("click", resetTimer);

// ==== Initialize display ====
updateDisplay();
