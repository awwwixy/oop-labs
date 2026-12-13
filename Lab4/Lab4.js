// Lab4.js - Головний файл програми

import { MyEditor } from "./my_editor.js";
import { PointShape, LineShape, RectShape, EllipseShape } from "./shape.js";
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
      editor.start(new PointShape());
      toolbar.pressButton(IDM_POINT);
      break;
    case IDM_LINE:
      editor.start(new LineShape());
      toolbar.pressButton(IDM_LINE);
      break;
    case IDM_RECT:
      editor.start(new RectShape());
      toolbar.pressButton(IDM_RECT);
      break;
    case IDM_ELLIPSE:
      editor.start(new EllipseShape());
      toolbar.pressButton(IDM_ELLIPSE);
      break;
    case IDM_NEW:
      editor.clear();
      break;
    case IDM_ABOUT:
      alert("Lab4 — Редактор фігур\nСлив'юк В., ІМ-52, варіант 23");
      break;
    default:
      break;
  }
}

function main() {
  editor = new MyEditor(document.getElementById("canvas"));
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
