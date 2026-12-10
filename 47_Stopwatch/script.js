const timerDisplay = document.querySelector('.timerDisplay');
const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const resetBtn = document.getElementById('resetBtn');

let [milliseconds, seconds, minutes] = [0, 0, 0];
let timerId = null;

startBtn.addEventListener('click', () => {
    if (!timerId) {
        timerId = setInterval(updateTimer, 10);
    }
});

stopBtn.addEventListener('click', () => {
    clearInterval(timerId);
    timerId = null;
});

resetBtn.addEventListener('click', () => {
    clearInterval(timerId);
    timerId = null;
    [milliseconds, seconds, minutes] = [0, 0, 0];
    updateDisplay();
});

function updateTimer() {
    milliseconds += 10;
    if (milliseconds >= 1000) {
        milliseconds = 0;
        seconds++;
        if (seconds >= 60) {
            seconds = 0;
            minutes++;
        }
    }
    updateDisplay();
}

function updateDisplay() {
    timerDisplay.innerHTML = 
        `${String(minutes).padStart(2, '0')} : ${String(seconds).padStart(2, '0')} : ${String(milliseconds / 10).padStart(2, '0')}`;
}
