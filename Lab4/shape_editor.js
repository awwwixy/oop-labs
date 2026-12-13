// shape_editor.js - редактор фігур

import { PointShape, LineShape, RectShape, EllipseShape } from "./shape.js";

const MAX_SHAPES = 124; // N = Ж + 100 = 24 + 100
const SHAPE_BY_COMMAND = {
  IDM_POINT: PointShape,
  IDM_LINE: LineShape,
  IDM_RECT: RectShape,
  IDM_ELLIPSE: EllipseShape,
};

export class ShapeObjectsEditor {
  #shapes;
  #count = 0;
  #ShapeType = null;
  #ctx;
  #x1 = 0;
  #y1 = 0;
  #isDrawing = false;

  constructor(canvas) {
    this.#ctx = canvas.getContext("2d");
    this.#shapes = new Array(MAX_SHAPES);
    canvas.addEventListener("mousedown", (e) => this.#onMouseDown(e));
    canvas.addEventListener("mouseup", (e) => this.#onMouseUp(e));
    canvas.addEventListener("mousemove", (e) => this.#onMouseMove(e));
    canvas.addEventListener("mouseleave", () => this.#onMouseLeave());
  }

  startPointEditor() {
    this.#ShapeType = PointShape;
  }

  startLineEditor() {
    this.#ShapeType = LineShape;
  }

  startRectEditor() {
    this.#ShapeType = RectShape;
  }

  startEllipseEditor() {
    this.#ShapeType = EllipseShape;
  }

  #onMouseDown(e) {
    if (this.#ShapeType === null) return;
    this.#isDrawing = true;
    this.#x1 = e.offsetX;
    this.#y1 = e.offsetY;
  }

  #onMouseMove(e) {
    if (!this.#isDrawing) return;
    this.paint();

    const trace = this.#makeShape(e.offsetX, e.offsetY);
    trace.draw(this.#ctx);
  }

  #onMouseUp(e) {
    if (!this.#isDrawing) return;
    this.#isDrawing = false;
    const shape = this.#makeShape(e.offsetX, e.offsetY);
    this.#addShape(shape);
    this.paint();
  }

  #onMouseLeave() {
    if (!this.#isDrawing) return;
    this.#isDrawing = false;
    this.paint();
  }

  #makeShape(x2, y2) {
    const shape = new this.#ShapeType();
    if (this.#ShapeType === EllipseShape) {
      shape.set(2 * this.#x1 - x2, 2 * this.#y1 - y2, x2, y2);
    } else {
      shape.set(this.#x1, this.#y1, x2, y2);
    }
    return shape;
  }

  #addShape(shape) {
    if (this.#count >= MAX_SHAPES) return;
    this.#shapes[this.#count] = shape;
    this.#count++;
  }

  onInitMenuPopup(menu) {
    const items = menu.querySelectorAll(".dropdown-item");
    for (const item of items) {
      const shapeClass = SHAPE_BY_COMMAND[item.dataset.command];
      item.classList.toggle("checked", shapeClass === this.#ShapeType);
    }
  }

  clear() {
    this.#count = 0;
    this.paint();
  }

  paint() {
    this.#ctx.clearRect(0, 0, this.#ctx.canvas.width, this.#ctx.canvas.height);
    for (let i = 0; i < this.#count; i++) {
      this.#shapes[i].draw(this.#ctx);
    }
  }
}
