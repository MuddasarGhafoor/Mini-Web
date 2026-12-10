const INTERVAL_MS = 10; // Update every 10ms for better accuracy
let timerID;
let startTime = 0;
let elapsedTime = 0;
let running = false;

// Get Elements
const timer = document.getElementById("timer");
const startButton = document.getElementById("start-button");
const stopButton = document.getElementById("stop-button");
const resetButton = document.getElementById("reset-button");

// Event Listeners
startButton.addEventListener("click", startTimer);
stopButton.addEventListener("click", stopTimer);
resetButton.addEventListener("click", resetTimer);

// Start Timer
function startTimer() {
  if (!running) {
    running = true;
    startTime = Date.now() - elapsedTime; // Resume from previous time
    timerID = setInterval(updateTimer, INTERVAL_MS);
    toggleButtons(true, false, true);
  }
}

// Stop Timer
function stopTimer() {
  if (running) {
    running = false;
    clearInterval(timerID);
    elapsedTime = Date.now() - startTime;
    toggleButtons(false, true, false);
  }
}

// Reset Timer
function resetTimer() {
  running = false;
  clearInterval(timerID);
  elapsedTime = 0;
  timer.textContent = "00:00:00";
  toggleButtons(false, true, true);
}

// Update Timer Display
function updateTimer() {
  elapsedTime = Date.now() - startTime;
  const minutes = Math.floor(elapsedTime / 60000);
  const seconds = Math.floor((elapsedTime % 60000) / 1000);
  const milliseconds = Math.floor((elapsedTime % 1000) / 10);

  timer.textContent = `${formatTime(minutes)}:${formatTime(seconds)}:${formatTime(milliseconds)}`;
}

// Format Time Values
function formatTime(value) {
  return value.toString().padStart(2, "0");
}

// Toggle Button States
function toggleButtons(startDisabled, stopDisabled, resetDisabled) {
  startButton.disabled = startDisabled;
  stopButton.disabled = stopDisabled;
  resetButton.disabled = resetDisabled;
}
