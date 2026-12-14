// toolbar.js - панель інструментів

export class Toolbar {
  #element;
  #onCommand;
  #tooltip;

  constructor(element, onCommand) {
    this.#element = element;
    this.#onCommand = onCommand;
    element.addEventListener("click", (e) => this.#onClick(e));
    this.#tooltip = document.createElement("div");
    this.#tooltip.className = "tooltip";
    document.body.append(this.#tooltip);

    element.addEventListener("mouseover", (e) => this.#onNotify(e));
    element.addEventListener("mouseout", () => this.#hideTooltip());
  }

  #onClick(e) {
    const button = e.target.closest(".tool-btn");
    if (!button) return;
    this.#onCommand(button.dataset.command);
  }

  #onNotify(e) {
    const button = e.target.closest(".tool-btn");
    if (!button) return;

    let text;
    switch (button.dataset.command) {
      case "IDM_POINT":
        text = "Крапка";
        break;
      case "IDM_LINE":
        text = "Лінія";
        break;
      case "IDM_RECT":
        text = "Прямокутник";
        break;
      case "IDM_ELLIPSE":
        text = "Еліпс";
        break;
      case "IDM_LINEOO":
        text = "Лінія з кружечками";
        break;
      case "IDM_CUBE":
        text = "Куб";
        break;
      default:
        text = "Щось невідоме";
    }

    const rect = button.getBoundingClientRect();
    this.#tooltip.textContent = text;
    this.#tooltip.style.left = rect.left + "px";
    this.#tooltip.style.top = rect.bottom + 4 + "px";
    this.#tooltip.style.display = "block";
  }

  #hideTooltip() {
    this.#tooltip.style.display = "none";
  }

  pressButton(commandId) {
    const buttons = this.#element.querySelectorAll(".tool-btn");
    for (const button of buttons) {
      button.classList.toggle("pressed", button.dataset.command === commandId);
    }
  }
}