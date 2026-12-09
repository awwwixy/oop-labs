export class TableViewClass {
  constructor(container) {
    this.container = container;
    this.headers = [];
    this.rows = [];
  }

  setData(headers, rows) {
    this.headers = headers;
    this.rows = rows;
    this.render();
  }

  render() {
    const table = document.createElement("table");

    const headRow = document.createElement("tr");
    for (const name of this.headers) {
      const th = document.createElement("th");
      th.textContent = name;
      headRow.appendChild(th);
    }
    const thead = document.createElement("thead");
    thead.appendChild(headRow);
    table.appendChild(thead);

    const tbody = document.createElement("tbody");
    for (const row of this.rows) {
      const tr = document.createElement("tr");
      for (const value of row) {
        const td = document.createElement("td");
        td.textContent = value;
        tr.appendChild(td);
      }
      tbody.appendChild(tr);
    }
    table.appendChild(tbody);

    this.container.innerHTML = "";
    this.container.appendChild(table);
  }
}