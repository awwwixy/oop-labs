import { TableViewClass } from "./TableView.js";

const container = document.getElementById("tableContainer");
const tableView = new TableViewClass(container);

tableView.setData(
  ["Прізвище", "Ім'я", "Група", "Оцінка"],
  [
    ["Семенюк", "Ліліана", "ІМ-52", "100"],
    ["Сінельник", "Владислав", "ІП-52", "95"],
    ["Дмитрієнко", "Ірина", "ІМ-52", "82"],
    ["Зотова", "Анастасія", "ІМ-53", "68"]
  ]
);