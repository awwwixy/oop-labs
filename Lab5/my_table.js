// my_table.js - вікно таблиці MyTable

export class MyTable {
  #window;
  #tbody;
  #selected = -1;
  #onSelect;
  #onDelete;

  constructor(onSelect, onDelete) {
    this.#onSelect = onSelect;
    this.#onDelete = onDelete;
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
      </div>
      <div class="table-buttons">
        <button class="table-delete">Видалити</button>
      </div>`;
    document.body.append(this.#window);

    this.#tbody = this.#window.querySelector("tbody");
    this.#window
      .querySelector(".table-close")
      .addEventListener("click", () => this.close());

    this.#window
      .querySelector(".table-delete")
      .addEventListener("click", () => this.#deleteSelected());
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

  update(shapes) {
    this.#tbody.innerHTML = "";
    if (this.#selected >= shapes.length) {
      this.#selected = -1;
    }
    shapes.forEach((shape, index) => {
      const row = document.createElement("tr");
      const values = [shape.name, shape.x1, shape.y1, shape.x2, shape.y2];
      for (const value of values) {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.append(cell);
      }
      row.classList.toggle("selected", index === this.#selected);
      row.addEventListener("click", () => this.#select(index));
      this.#tbody.append(row);
    });
  }

  #select(index) {
    this.#selected = index;
    const rows = this.#tbody.querySelectorAll("tr");
    rows.forEach((row, i) => row.classList.toggle("selected", i === index));
    if (this.#onSelect) {
      this.#onSelect(index);
    }
  }

  #deleteSelected() {
    if (this.#selected < 0) return;
    const index = this.#selected;
    this.#selected = -1;
    if (this.#onDelete) {
      this.#onDelete(index);
    }
  }
}
