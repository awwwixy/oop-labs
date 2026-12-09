import { TableViewClass } from "./TableView.js";

const container = document.getElementById("tableContainer");
const tableView = new TableViewClass(container);

tableView.loadFromText("Прізвище\tІм'я\tГрупа\tОцінка\nСеменюк\tЛіліана\tІМ-52\t100\nСінельник\tВладислав\tІП-52\t95\nДмитрієнко\tІрина\tІМ-52\t82\nЗотова\tАнастасія\tІМ-53\t68");