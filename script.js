let seconds = 0, minutes = 0, hours = 0;
let timer = null;

function updateDisplay() {
    let h = hours.toString().padStart(2, '0');
    let m = minutes.toString().padStart(2, '0');
    let s = seconds.toString().padStart(2, '0');
    document.getElementById("display").innerText = `${h}:${m}:${s}`;
}

function start() {
    if (timer !== null) return; 
    timer = setInterval(() => {
        seconds++;
        if (seconds == 60) {
            seconds = 0; minutes++;
        }
        if (minutes == 60) {
            minutes = 0; hours++;
        }
        updateDisplay();
    }, 1000);
}

function pause() {
    clearInterval(timer);
    timer = null;
}

function reset() {
    clearInterval(timer);
    timer = null;
    seconds = minutes = hours = 0;
    updateDisplay();
}


document.getElementById("start").addEventListener("click", start);
document.getElementById("pause").addEventListener("click", pause);
document.getElementById("reset").addEventListener("click", reset);


updateDisplay();
