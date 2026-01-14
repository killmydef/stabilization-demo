const phone = document.getElementById("phone");
const phoneWrap = document.getElementById("phoneWrap");

const menu = document.getElementById("sideMenu");
document.getElementById("menuToggle").onclick = () => {
  menu.classList.toggle("open");
};

document.getElementById("reset").onclick = () => {
  rotX = 0;
  rotY = 0;
};

let dragging = false;
let px = 0;
let py = 0;

let rotX = 0;
let rotY = 0;

document.addEventListener("mousedown", e => {
  dragging = true;
  px = e.clientX;
  py = e.clientY;
});

document.addEventListener("mouseup", () => dragging = false);

document.addEventListener("mousemove", e => {
  if (!dragging) return;
  rotY += (e.clientX - px) * .4;
  rotX -= (e.clientY - py) * .4;
  px = e.clientX;
  py = e.clientY;
});

// controls
const shakeRange = document.getElementById("shakeRange");
const stabMode = document.getElementById("stabMode");

const cameraSel = document.getElementById("cameraSel");
const chipSel = document.getElementById("chipSel");

const camTag = document.getElementById("camTag");
const chipTag = document.getElementById("chipTag");

cameraSel.onchange = () => camTag.textContent = "📷 " + cameraSel.value;
chipSel.onchange = () => chipTag.textContent = "🔧 " + chipSel.value;

let t = 0;

const fpsBox = document.getElementById("fpsBox");
let last = 0;

function loop(time) {

  if (last) {
    const fps = 1000 / (time - last);
    fpsBox.textContent = Math.round(fps) + " FPS";
  }
  last = time;

  t += 0.1;
  const power = parseFloat(shakeRange.value);

  let jx = Math.sin(t) * power;
  let jy = Math.cos(t * 1.3) * power;

  if (stabMode.value === "on") {
    jx *= 0.2;
    jy *= 0.2;
  }

  phoneWrap.style.transform =
    `rotateX(${rotX}deg) rotateY(${rotY}deg) translate(${jx}px, ${jy}px)`;

  requestAnimationFrame(loop);
}

loop();
