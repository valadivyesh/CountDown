let target = new Date();
target.setFullYear(target.getFullYear() + 1);
target.setMonth(0);
target.setDate(1);
target.setHours(0, 0, 0, 0);

let running = false;
let timerId;

function updateCountdown() {
    let now = new Date();
    let diff = Math.floor((target - now) / 1000);
    if (diff <= 0) {
        document.getElementById('countdown').innerText = "Time’s up! The event has started!";
        clearInterval(timerId);
        running = false;
        return;
    }
    let d = Math.floor(diff / 86400);
    let h = Math.floor((diff % 86400) / 3600);
    let m = Math.floor((diff % 3600) / 60);
    let s = diff % 60;
    document.getElementById('countdown').innerText =
        `${d} Days ${format(h)} Hours ${format(m)} Minutes ${format(s)} Seconds`;
}

function format(num) {
    return num < 10 ? '0' + num : num;
}

function toggleTimer() {
    if (running) {
        clearInterval(timerId);
        running = false;
    } else {
        updateCountdown();
        timerId = setInterval(updateCountdown, 1000);
        running = true;
    }
}

updateCountdown();

const quotes = [
    "Success is not final, failure is not fatal: It is the courage to continue that counts.",
    "Believe you can and you're halfway there.",
    "Don't watch the clock; do what it does. Keep going.",
    "The future depends on what you do today.",
    "The harder you work for something, the greater you feel when you achieve it."
];
let currentQuote = 0;

function showQuote() {
    document.getElementById('quote').innerText = quotes[currentQuote];
}

function nextQuote() {
    currentQuote = (currentQuote + 1) % quotes.length;
    showQuote();
}

function prevQuote() {
    currentQuote = (currentQuote - 1 + quotes.length) % quotes.length;
    showQuote();
}

setInterval(nextQuote, 4000);
showQuote();

function showModal() {
    document.getElementById('modal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('modal').style.display = 'none';
}

setTimeout(showModal, 5000);