// Lab3.js - Головний файл програми

import { ShapeObjectsEditor } from "./shape_editor.js";
import { Toolbar } from "./toolbar.js";

const IDM_POINT = "IDM_POINT";
const IDM_LINE = "IDM_LINE";
const IDM_RECT = "IDM_RECT";
const IDM_ELLIPSE = "IDM_ELLIPSE";
const IDM_NEW = "IDM_NEW";
const IDM_ABOUT = "IDM_ABOUT";

let editor;
let toolbar;

function onCommand(commandId) {
  switch (commandId) {
    case IDM_POINT:
      editor.startPointEditor();
      toolbar.pressButton(IDM_POINT);
      break;
    case IDM_LINE:
      editor.startLineEditor();
      toolbar.pressButton(IDM_LINE);
      break;
    case IDM_RECT:
      editor.startRectEditor();
      toolbar.pressButton(IDM_RECT);
      break;
    case IDM_ELLIPSE:
      editor.startEllipseEditor();
      toolbar.pressButton(IDM_ELLIPSE);
      break;
    case IDM_NEW:
      editor.clear();
      break;
    case IDM_ABOUT:
      alert("Lab3 — Редактор фігур\nСлив'юк В., ІМ-52, варіант 24");
      break;
    default:
      break;
  }
}

function main() {
  editor = new ShapeObjectsEditor(document.getElementById("canvas"));
  toolbar = new Toolbar(document.getElementById("toolbar"), onCommand);
  const objectsMenu = document.getElementById("objectsMenu");
  const menuBar = document.querySelector(".menu-bar");
  menuBar.addEventListener("click", (e) => {
    const commandId = e.target.dataset.command;
    onCommand(commandId);
    editor.onInitMenuPopup(objectsMenu);
  });

  objectsMenu.parentElement.addEventListener("mouseenter", () => {
    editor.onInitMenuPopup(objectsMenu);
  });
}

main();
