// renderer.js - інтерфейс вікна Lab6
const statusText = document.getElementById("status");
const dialog = document.getElementById("paramsDialog");
const form = document.getElementById("paramsForm");

function showStatus(text) {
  statusText.textContent = text;
}

function onRun(params) {
  showStatus("Запуск...");
  window.api.run(params);
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const n = Number(document.getElementById("inputN").value);
  const min = Number(document.getElementById("inputMin").value);
  const max = Number(document.getElementById("inputMax").value);
  if (min >= max) {
    alert("Min має бути менше за Max");
    return;
  }
  dialog.close();
  onRun({ n, min, max });
});

document.getElementById("cancelButton").addEventListener("click", () => {
  dialog.close();
});

document.querySelector(".menu-bar").addEventListener("click", (e) => {
  switch (e.target.dataset.command) {
    case "IDM_RUN":
      dialog.showModal();
      break;
    case "IDM_EXIT":
      window.close();
      break;
    case "IDM_ABOUT":
      alert("Lab6 — менеджер програм\nСлив'юк В., ІМ-52, варіант 3");
      break;
  }
});

window.api.onStatus(showStatus);
