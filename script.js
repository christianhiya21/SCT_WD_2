
// Selecting HTML Elements
const display = document.getElementById("display");

const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");
const lapBtn = document.getElementById("lapBtn");

const laps = document.getElementById("laps");

// Stopwatch Variables
let startTime = 0;
let elapsedTime = 0;
let timerInterval = null;
let running = false;
let lapCount = 0;

// Format Time
function formatTime(time) {

    let hours = Math.floor(time / 3600000);
    let minutes = Math.floor((time % 3600000) / 60000);
    let seconds = Math.floor((time % 60000) / 1000);

    return (
        String(hours).padStart(2, "0") + ":" +
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0")
    );
}

// Update Display
function updateDisplay() {

    let currentTime = elapsedTime;

    if (running) {
        currentTime += Date.now() - startTime;
    }

    display.textContent = formatTime(currentTime);
}

// Start Button
startBtn.addEventListener("click", function() {

    if (!running) {

        startTime = Date.now();
        running = true;

        timerInterval = setInterval(updateDisplay, 50);
    }

});

// Pause Button
pauseBtn.addEventListener("click", function() {

    if (running) {

        elapsedTime += Date.now() - startTime;

        clearInterval(timerInterval);

        running = false;

        updateDisplay();
    }

});

// Reset Button
resetBtn.addEventListener("click", function() {

    clearInterval(timerInterval);

    elapsedTime = 0;
    startTime = 0;
    running = false;
    lapCount = 0;

    display.textContent = "00:00:00";

    laps.innerHTML = "";

});

// Lap Button
lapBtn.addEventListener("click", function() {

    if (running) {

        let currentTime = elapsedTime + (Date.now() - startTime);

        lapCount++;

        const li = document.createElement("li");

        li.innerHTML =
            "<span>Lap " + lapCount + "</span>" +
            "<span>" + formatTime(currentTime) + "</span>";

        laps.prepend(li);
    }

});
