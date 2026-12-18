// renderer.js - вікно Object3
const info = document.getElementById("info");

window.api.onDraw((values) => {
  info.textContent = `Отримано з буфера: ${values.length} значень`;
});