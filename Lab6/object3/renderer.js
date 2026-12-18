// renderer.js - вікно Object3
const info = document.getElementById("info");
const canvas = document.getElementById("graph");
const ctx = canvas.getContext("2d");

const PAD_LEFT = 50;
const PAD_RIGHT = 20;
const PAD_TOP = 20;
const PAD_BOTTOM = 30;

let lastValues = [];

function drawAxes(w, h, toX, toY, n, yMin, yMax) {
  ctx.strokeStyle = "black";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(PAD_LEFT, PAD_TOP);
  ctx.lineTo(PAD_LEFT, PAD_TOP + h);
  ctx.lineTo(PAD_LEFT + w, PAD_TOP + h);
  ctx.stroke();

  ctx.fillStyle = "black";
  ctx.font = "11px sans-serif";

  ctx.textAlign = "right";
  ctx.textBaseline = "middle";
  for (let i = 0; i <= 4; i++) {
    const y = yMin + ((yMax - yMin) * i) / 4;
    const py = toY(y);
    ctx.fillText(y.toFixed(1), PAD_LEFT - 6, py);
    ctx.beginPath();
    ctx.moveTo(PAD_LEFT - 3, py);
    ctx.lineTo(PAD_LEFT, py);
    ctx.stroke();
  }

  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  const step = Math.ceil(n / 10);
  for (let x = 0; x < n; x += step) {
    const px = toX(x);
    ctx.fillText(String(x), px, PAD_TOP + h + 6);
    ctx.beginPath();
    ctx.moveTo(px, PAD_TOP + h);
    ctx.lineTo(px, PAD_TOP + h + 3);
    ctx.stroke();
  }

  ctx.textAlign = "left";
  ctx.fillText("x", PAD_LEFT + w + 6, PAD_TOP + h - 6);
  ctx.fillText("y", PAD_LEFT - 4, PAD_TOP - 16);
}

function drawLine(values, toX, toY) {
  ctx.strokeStyle = "#c2185b";
  ctx.lineWidth = 2;
  ctx.beginPath();
  values.forEach((value, index) => {
    if (index === 0) {
      ctx.moveTo(toX(index), toY(value));
    } else {
      ctx.lineTo(toX(index), toY(value));
    }
  });
  ctx.stroke();

  ctx.fillStyle = "#c2185b";
  values.forEach((value, index) => {
    ctx.beginPath();
    ctx.arc(toX(index), toY(value), 3, 0, 2 * Math.PI);
    ctx.fill();
  });
}

function drawGraph(values) {
  canvas.width = canvas.clientWidth;
  canvas.height = canvas.clientHeight;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  if (values.length === 0) return;

  const w = canvas.width - PAD_LEFT - PAD_RIGHT;
  const h = canvas.height - PAD_TOP - PAD_BOTTOM;
  let yMin = Math.min(...values);
  let yMax = Math.max(...values);
  if (yMin === yMax) {
    yMin -= 1;
    yMax += 1;
  }
  const xMax = Math.max(values.length - 1, 1);

  const toX = (x) => PAD_LEFT + (x / xMax) * w;
  const toY = (y) => PAD_TOP + (1 - (y - yMin) / (yMax - yMin)) * h;

  drawAxes(w, h, toX, toY, values.length, yMin, yMax);
  drawLine(values, toX, toY);
}

window.api.onDraw((values) => {
  lastValues = values;
  info.textContent = `Графік y = f(x), n = ${values.length}`;
  drawGraph(values);
});

window.addEventListener("resize", () => drawGraph(lastValues));