// gilbert-breath-hold: catching the sound of breath in the dark

let isBreathing = false;
let isHolding = false;
let circle = document.getElementById('breath-circle');
let status = document.getElementById('status');

function updateCircle(radius, opacity) {
    circle.style.width = radius + 'px';
    circle.style.height = radius + 'px';
    circle.style.opacity = opacity;
}

document.getElementById('start-breath').addEventListener('click', () => {
    isBreathing = true;
    isHolding = false;
    status.textContent = 'breathing in the dark';
    updateCircle(0, 0.3);
});

document.getElementById('stop-breath').addEventListener('click', () => {
    if (!isBreathing) return;
    isBreathing = false;
    isHolding = true;
    status.textContent = 'holding steady';
    updateCircle(20, 0.6);
});

document.getElementById('release-breath').addEventListener('click', () => {
    if (!isHolding) return;
    isHolding = false;
    isBreathing = true;
    status.textContent = 'breath again';
    updateCircle(40, 0.8);
});

// ambient breathing rhythm
setInterval(() => {
    if (isBreathing && !isHolding) {
        const radius = Math.random() * 15 + 35;
        const opacity = Math.random() * 0.3 + 0.2;
        updateCircle(radius, opacity);
    }
}, 800);
