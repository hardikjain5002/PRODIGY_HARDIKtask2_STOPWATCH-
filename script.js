let [hours, minutes, seconds, miliseconds] = [0, 0, 0, 0];
let timer = null;
let running = false;

function updateDisplay() {
  document.getElementById('hours').innerText = String(hours).padStart(2, "0");
  document.getElementById('minute').innerText = String(minutes).padStart(2, "0");
  document.getElementById('seconds').innerText = String(seconds).padStart(2, "0");
  document.getElementById('miliseconds').innerText = String(miliseconds).padStart(2, "0");
}

function stopwatch() {
  miliseconds++;
  if (miliseconds == 100) {
    miliseconds = 0;
    seconds++;
  }
  if (seconds == 60) {
    seconds = 0;
    minutes++;
  }
  if (minutes == 60) {
    minutes = 0;
    hours++;
  }
  updateDisplay();
}

document.getElementById('start').addEventListener("click", () => {
  if (!running) {
    timer = setInterval(stopwatch, 10);
    running = true;
  }
});

document.getElementById('pause').addEventListener("click", () => {
  clearInterval(timer);
  running = false;
});

document.getElementById('reset').addEventListener("click", () => {
  clearInterval(timer);
  [hours, minutes, seconds, miliseconds] = [0, 0, 0, 0];
  running = false;
  updateDisplay();
  document.getElementById('laps-list').innerHTML = ""; // clear laps
});

document.getElementById('lap').addEventListener("click", () => {
  if (running) {
    const lapTime = `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}.${String(miliseconds).padStart(2, "0")}`;
    const lapList = document.getElementById('laps-list');
    const lapItem = document.createElement('li');
    lapItem.textContent = `Lap ${lapList.children.length + 1}: ${lapTime}`;
    lapList.appendChild(lapItem);
  }
});

updateDisplay();
