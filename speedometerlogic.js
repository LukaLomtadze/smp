let speed = 0;
let accelerating = false;
const maxSpeed = 300;
const arc = document.querySelector('.arcc');
const speedDisplay = document.querySelector('.speed-display');

function updateArc() {
  const progress = (speed / maxSpeed) * 300;
  arc.style.setProperty('--p', progress);

  // sichqaris gazomva
  speedDisplay.textContent = `${Math.round(speed)} კმ/სთ`;

  // ferebis cvla
  if (speed >= maxSpeed) {
    arc.style.setProperty('--arc-color', '#ff3333'); // red
  } else if (speed > 250) {
    arc.style.setProperty('--arc-color', '#ffa500'); // orange
  } else {
    arc.style.setProperty('--arc-color', '#55e2e9'); // yellow
  }

  requestAnimationFrame(updateArc);
}
updateArc();

window.addEventListener('keydown', (e) => {
  if (e.key.toLowerCase() === 'w') accelerating = true;
});

window.addEventListener('keyup', (e) => {
  if (e.key.toLowerCase() === 'w') accelerating = false;
});

setInterval(() => {
  if (accelerating && speed < maxSpeed) {
    speed += 3; // amateba siswrafis
  } else if (!accelerating && speed > 0) {
    speed -= 2; // mokleba
  }

  speed = Math.max(0, Math.min(speed, maxSpeed));
}, 30);


//gazi
let gas = 120; // 120 savseze
const gasArc = document.querySelector('.gas-arc');

function burnGas() {
  gas -= 1;
  if (gas < 0) gas = 0;

  gasArc.style.setProperty('--gas-fill', (120 - gas) + 'deg');
}

setInterval(burnGas, 1000);
