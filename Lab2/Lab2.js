// Lab2.js - Головний файл програми

const IDM_POINT = "IDM_POINT";
const IDM_LINE = "IDM_LINE";
const IDM_RECT = "IDM_RECT";
const IDM_ELLIPSE = "IDM_ELLIPSE";

function onCommand(commandId) {
  switch (commandId) {
    case IDM_POINT:
      console.log("Вибрано: Крапка");
      break;
    case IDM_LINE:
      console.log("Вибрано: Лінія");
      break;
    case IDM_RECT:
      console.log("Вибрано: Прямокутник");
      break;
    case IDM_ELLIPSE:
      console.log("Вибрано: Еліпс");
      break;
    default:
      break;
  }
}

function main() {
  const menuBar = document.querySelector(".menu-bar");
  menuBar.addEventListener("click", (e) => {
    const commandId = e.target.dataset.command;
    onCommand(commandId);
  });
}

main();
