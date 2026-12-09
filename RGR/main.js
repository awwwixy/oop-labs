import { TableViewClass } from "./TableView.js";

const container = document.getElementById("tableContainer");
const tableView = new TableViewClass(container);

const btnOpen = document.getElementById("btnOpen");
const fileInput = document.getElementById("fileInput");
const fileNameLabel = document.getElementById("fileName");

const btnSave = document.getElementById("btnSave");
const btnSaveAs = document.getElementById("btnSaveAs");

let currentFileName = "";

btnOpen.addEventListener("click", () => {
  fileInput.click();
});

fileInput.addEventListener("change", async () => {
  const file = fileInput.files[0];
  if (!file) return;

  const text = await file.text();
  if (!tableView.loadFromText(text)) return;
  fileNameLabel.textContent = file.name;
  document.title = "Таблиця — " + file.name;
  currentFileName = file.name;
  fileInput.value = "";
});

function downloadFile(name) {
  const text = tableView.toText();
  const blob = new Blob([text], { type: "text/plain" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = name;
  link.click();
}

btnSave.addEventListener("click", () => {
  if (!currentFileName) {
    alert("Спочатку відкрийте файл");
    return;
  }
  downloadFile(currentFileName);
});

btnSaveAs.addEventListener("click", () => {
  if (!currentFileName) {
    alert("Спочатку відкрийте файл");
    return;
  }
  const name = prompt("Введіть ім'я файлу:", currentFileName);
  if (!name) return;

  currentFileName = name;
  fileNameLabel.textContent = name;
  document.title = "Таблиця — " + name;
  downloadFile(name);
});

const btnAbout = document.getElementById("btnAbout");

btnAbout.addEventListener("click", () => {
  alert(
    "Програма показу таблиць\n" +
    "РГР з ООП, варіант 3\n" +
    "Виконала: Слив'юк Вікторія, ІМ-52"
  );
});