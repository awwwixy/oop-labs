export class TableViewClass {
  constructor(container) {
    this.container = container;
    this.headers = [];
    this.rows = [];
    this.originalRows = [];
    this.sortColumn = -1;
    this.sortState = 0;
  }

  setData(headers, rows) {
    this.headers = headers;
    this.rows = rows;
    this.originalRows = rows.slice();
    this.sortColumn = -1;
    this.sortState = 0;
    this.render();
  }

  loadFromText(text) {
    const lines = text
      .split("\n")
      .map((line) => line.replace("\r", ""))
      .filter((line) => line.trim() !== "");

    if (lines.length === 0) {
      alert("Файл порожній");
      return false;
    }

    const headers = lines[0].split("\t");
    const rows = [];
    for (let i = 1; i < lines.length; i++) {
      rows.push(lines[i].split("\t"));
    }

    this.setData(headers, rows);
    return true;
  }

  toText() {
    const lines = [this.headers.join("\t")];
    for (const row of this.rows) {
      lines.push(row.join("\t"));
    }
    return lines.join("\n");
  }

  sortBy(columnIndex) {
    if (this.sortColumn !== columnIndex) {
      this.sortColumn = columnIndex;
      this.sortState = 1;
    } else {
      this.sortState = (this.sortState + 1) % 3;
    }

    if (this.sortState === 0) {
      this.rows = this.originalRows.slice();
    } else {
      if (columnIndex === "num") {
        this.rows.sort(
          (a, b) => this.originalRows.indexOf(a) - this.originalRows.indexOf(b),
        );
      } else {
        this.rows.sort((a, b) =>
          (a[columnIndex] || "").localeCompare(b[columnIndex] || "", "uk"),
        );
      }

      if (this.sortState === 2) {
        this.rows.reverse();
      }
    }

    this.render();
  }

  editCell(row, columnIndex, value) {
    row[columnIndex] = value.replaceAll("\t", " ").replaceAll("\n", " ");
  }

  render() {
    const table = document.createElement("table");
    const headRow = document.createElement("tr");
    const numTh = document.createElement("th");
    numTh.textContent = "№";
    if (this.sortColumn === "num" && this.sortState === 1)
      numTh.textContent = "№ ▲";
    if (this.sortColumn === "num" && this.sortState === 2)
      numTh.textContent = "№ ▼";

    numTh.addEventListener("contextmenu", (event) => {
      event.preventDefault();
      this.sortBy("num");
    });

    headRow.appendChild(numTh);
    for (let i = 0; i < this.headers.length; i++) {
      const th = document.createElement("th");
      let arrow = "";
      if (i === this.sortColumn && this.sortState === 1) arrow = " ▲";
      if (i === this.sortColumn && this.sortState === 2) arrow = " ▼";
      th.textContent = this.headers[i] + arrow;

      th.addEventListener("contextmenu", (event) => {
        event.preventDefault();
        this.sortBy(i);
      });

      headRow.appendChild(th);
    }

    const thead = document.createElement("thead");
    thead.appendChild(headRow);
    table.appendChild(thead);

    const tbody = document.createElement("tbody");
    for (const row of this.rows) {
      const tr = document.createElement("tr");
      const numTd = document.createElement("td");
      numTd.textContent = this.originalRows.indexOf(row) + 1;
      tr.appendChild(numTd);
      for (let j = 0; j < row.length; j++) {
        const td = document.createElement("td");
        td.textContent = row[j];

        td.addEventListener("dblclick", () => {
          td.contentEditable = "true";
          td.focus();
        });

        td.addEventListener("blur", () => {
          td.contentEditable = "false";
          this.editCell(row, j, td.textContent);
        });

        td.addEventListener("keydown", (event) => {
          if (event.key === "Enter") {
            event.preventDefault();
            td.blur();
          }
        });

        tr.appendChild(td);
      }

      tbody.appendChild(tr);
    }
    table.appendChild(tbody);

    this.container.innerHTML = "";
    this.container.appendChild(table);
  }
}
