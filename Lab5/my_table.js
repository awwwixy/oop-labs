// my_table.js - вікно таблиці MyTable

export class MyTable {
  #window;
  #tbody;

  constructor() {
    this.#window = document.createElement("div");
    this.#window.className = "table-window";
    this.#window.innerHTML = `
      <div class="table-title">
        <span>Таблиця об'єктів</span>
        <button class="table-close">✕</button>
      </div>
      <div class="table-body">
        <table>
          <thead>
            <tr><th>Назва</th><th>x1</th><th>y1</th><th>x2</th><th>y2</th></tr>
          </thead>
          <tbody></tbody>
        </table>
      </div>`;
    document.body.append(this.#window);

    this.#tbody = this.#window.querySelector("tbody");
    this.#window
      .querySelector(".table-close")
      .addEventListener("click", () => this.close());
  }

  open() {
    this.#window.classList.add("open");
  }

  close() {
    this.#window.classList.remove("open");
  }

  toggle() {
    this.#window.classList.toggle("open");
  }
}