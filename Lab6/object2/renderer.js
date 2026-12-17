// renderer.js - вікно Object2
const info = document.getElementById("info");
const grid = document.getElementById("grid");

window.api.onShow((values) => {
  info.textContent = `n = ${values.length}`;
  grid.innerHTML = "";
  values.forEach((value, index) => {
    const cell = document.createElement("div");
    cell.className = "cell";
    cell.textContent = `[${index}] ${value.toFixed(3)}`;
    grid.append(cell);
  });
});