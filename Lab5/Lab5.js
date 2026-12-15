// Lab5.js - Головний файл програми

import { MyEditor } from "./my_editor.js";
import { PointShape, LineShape, RectShape, EllipseShape } from "./shape.js";
import { LineOOShape } from "./lineoo_shape.js";
import { CubeShape } from "./cube_shape.js";
import { Toolbar } from "./toolbar.js";
import { MyTable } from "./my_table.js";

const IDM_POINT = "IDM_POINT";
const IDM_LINE = "IDM_LINE";
const IDM_RECT = "IDM_RECT";
const IDM_ELLIPSE = "IDM_ELLIPSE";
const IDM_LINEOO = "IDM_LINEOO";
const IDM_CUBE = "IDM_CUBE";
const IDM_NEW = "IDM_NEW";
const IDM_ABOUT = "IDM_ABOUT";
const IDM_TABLE = "IDM_TABLE";
const IDM_SAVE = "IDM_SAVE";
const IDM_OPEN = "IDM_OPEN";

const SHAPE_CLASSES = {
  PointShape,
  LineShape,
  RectShape,
  EllipseShape,
  LineOOShape,
  CubeShape,
};

const editor = MyEditor.getInstance(document.getElementById("canvas"));
let toolbar;
let currentCommand = null;
let table;

function setCurrent(commandId) {
  currentCommand = commandId;
  toolbar.pressButton(commandId);
}

function onInitMenuPopup(menu) {
  const items = menu.querySelectorAll(".dropdown-item");
  for (const item of items) {
    item.classList.toggle("checked", item.dataset.command === currentCommand);
  }
}

function saveFile() {
  const lines = ["type,x1,y1,x2,y2"];
  for (const shape of editor.getShapes()) {
    const values = [
      shape.constructor.name,
      shape.x1,
      shape.y1,
      shape.x2,
      shape.y2,
    ];
    lines.push(values.join(","));
  }
  const blob = new Blob([lines.join("\n")], { type: "text/csv" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "shapes.csv";
  link.click();
  URL.revokeObjectURL(link.href);
}

function loadFile(file) {
  const reader = new FileReader();
  reader.onload = () => {
    const lines = reader.result.trim().split("\n");
    editor.clear();
    for (const line of lines.slice(1)) {
      const [type, x1, y1, x2, y2] = line.trim().split(",");
      const ShapeClass = SHAPE_CLASSES[type];
      if (!ShapeClass) continue;
      const shape = new ShapeClass();
      shape.set(Number(x1), Number(y1), Number(x2), Number(y2));
      editor.add(shape);
    }
  };
  reader.readAsText(file);
}

function onCommand(commandId) {
  switch (commandId) {
    case IDM_POINT:
      editor.start(new PointShape());
      setCurrent(IDM_POINT);
      break;
    case IDM_LINE:
      editor.start(new LineShape());
      setCurrent(IDM_LINE);
      break;
    case IDM_RECT:
      editor.start(new RectShape());
      setCurrent(IDM_RECT);
      break;
    case IDM_ELLIPSE:
      editor.start(new EllipseShape());
      setCurrent(IDM_ELLIPSE);
      break;
    case IDM_LINEOO:
      editor.start(new LineOOShape());
      setCurrent(IDM_LINEOO);
      break;
    case IDM_CUBE:
      editor.start(new CubeShape());
      setCurrent(IDM_CUBE);
      break;
    case IDM_NEW:
      editor.clear();
      break;
    case IDM_OPEN:
      document.getElementById("fileInput").click();
      break;
    case IDM_SAVE:
      saveFile();
      break;
    case IDM_TABLE:
      table.toggle();
      break;
    case IDM_ABOUT:
      alert("Lab5 — Редактор фігур\nСлив'юк В., ІМ-52, варіант 23");
      break;
    default:
      break;
  }
}

function main() {
  toolbar = new Toolbar(document.getElementById("toolbar"), onCommand);
  table = new MyTable(
    (index) => editor.select(index),
    (index) => editor.remove(index),
  );
  editor.subscribe((shapes) => table.update(shapes));
  window.addEventListener("pagehide", () => table.close());
  const fileInput = document.getElementById("fileInput");
  fileInput.addEventListener("change", () => {
    if (fileInput.files[0]) {
      loadFile(fileInput.files[0]);
    }
    fileInput.value = "";
  });
  const objectsMenu = document.getElementById("objectsMenu");
  const menuBar = document.querySelector(".menu-bar");
  menuBar.addEventListener("click", (e) => {
    const commandId = e.target.dataset.command;
    onCommand(commandId);
    onInitMenuPopup(objectsMenu);
  });

  objectsMenu.parentElement.addEventListener("mouseenter", () => {
    onInitMenuPopup(objectsMenu);
  });
}

main();
