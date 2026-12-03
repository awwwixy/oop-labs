// Lab2.js - Головний файл програми

import { ShapeObjectsEditor } from "./shape_editor.js";

const IDM_POINT = "IDM_POINT";
const IDM_LINE = "IDM_LINE";
const IDM_RECT = "IDM_RECT";
const IDM_ELLIPSE = "IDM_ELLIPSE";

let editor;

function onCommand(commandId) {
  switch (commandId) {
    case IDM_POINT:
      editor.startPointEditor();
      break;
    case IDM_LINE:
      editor.startLineEditor();
      break;
    case IDM_RECT:
      editor.startRectEditor();
      break;
    case IDM_ELLIPSE:
      editor.startEllipseEditor();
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
