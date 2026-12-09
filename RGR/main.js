import { TableViewClass } from "./TableView.js";

const container = document.getElementById("tableContainer");
const tableView = new TableViewClass(container);

const btnOpen = document.getElementById("btnOpen");
const fileInput = document.getElementById("fileInput");
const fileNameLabel = document.getElementById("fileName");

btnOpen.addEventListener("click", () => {
  fileInput.click();
});

fileInput.addEventListener("change", async () => {
  const file = fileInput.files[0];
  if (!file) return;

  const text = await file.text();
  tableView.loadFromText(text);
  fileNameLabel.textContent = file.name;

  fileInput.value = "";
});
