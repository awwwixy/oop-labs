export class Toolbar {
  #element;
  #onCommand;

  constructor(element, onCommand) {
    this.#element = element;
    this.#onCommand = onCommand;
    element.addEventListener("click", (e) => this.#onClick(e));
  }

  #onClick(e) {
    const button = e.target.closest(".tool-btn");
    if (!button) return;
    this.#onCommand(button.dataset.command);
  }
}