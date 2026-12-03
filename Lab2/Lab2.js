// Lab2.js - Головний файл програми

import { ShapeObjectsEditor } from "./shape_editor.js";

const IDM_POINT = "IDM_POINT";
const IDM_LINE = "IDM_LINE";
const IDM_RECT = "IDM_RECT";
const IDM_ELLIPSE = "IDM_ELLIPSE";
const IDM_NEW = "IDM_NEW";
const IDM_ABOUT = "IDM_ABOUT";

let editor;

function setTitle(shapeName) {
  const titleBar = document.getElementById("titleBar");
  titleBar.textContent = "Lab2 — " + shapeName;
}

function onCommand(commandId) {
  switch (commandId) {
    case IDM_POINT:
      editor.startPointEditor();
      setTitle("Крапка");
      break;
    case IDM_LINE:
      editor.startLineEditor();
      setTitle("Лінія");
      break;
    case IDM_RECT:
      editor.startRectEditor();
      setTitle("Прямокутник");
      break;
    case IDM_ELLIPSE:
      editor.startEllipseEditor();
      setTitle("Еліпс");
      break;
    case IDM_NEW:
      editor.clear();
      break;
    case IDM_ABOUT:
      alert("Lab2 — Редактор фігур\nСлив'юк В., ІМ-52, варіант 23");
      break;
    default:
      break;
  }
}

function main() {
  editor = new ShapeObjectsEditor(document.getElementById("canvas"));
  const menuBar = document.querySelector(".menu-bar");
  menuBar.addEventListener("click", (e) => {
    const commandId = e.target.dataset.command;
    onCommand(commandId);
  });
}

main();
