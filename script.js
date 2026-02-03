const display = document.getElementById('display');
const startStopBtn = document.getElementById('startStopBtn');
const resetBtn = document.getElementById('resetBtn');
let startTime = 0;
let elapsedTime = 0;
let timerInterval;
let isRunning = false;
function updateDisplay() {
    const totalMilliseconds = elapsedTime;
    const totalSeconds = Math.floor(totalMilliseconds / 1000);
    const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
    const seconds = String(totalSeconds % 60).padStart(2, '0');
    const milliseconds = String(totalMilliseconds % 1000).padStart(3, '0').substring(0, 2);
    display.textContent = `${minutes}:${seconds}:${milliseconds}`;
}
function startStopTimer() {
    if (!isRunning) {
        startTime = Date.now() - elapsedTime;   
        timerInterval = setInterval(() => {
            elapsedTime = Date.now() - startTime;
            updateDisplay();
        }, 10);
        startStopBtn.textContent = 'Stop';
        isRunning = true;
    } else {
        clearInterval(timerInterval);
        startStopBtn.textContent = 'Start';
        isRunning = false;
    }   
}
function resetTimer() {
    clearInterval(timerInterval);
    elapsedTime = 0;
    updateDisplay();
    startStopBtn.textContent = 'Start';
    isRunning = false;
}
startStopBtn.addEventListener('click', startStopTimer);
resetBtn.addEventListener('click', resetTimer);
updateDisplay();

// je veux que le display du chronometre fasse un zoom quand il est activer
startStopBtn.addEventListener('click', () => {
    if (isRunning) {
        display.style.transform = 'scale(1.2)';
        display.style.transition = 'transform 0.3s ease';
        display.style.animation = 'zoomIn 0.3s forwards';
        display.classList.add('zoom');
    } else {
        display.classList.remove('zoom');
        display.style.transform = 'scale(1)';
        display.style.animation = '';
    }
});