// shape_editor.js - редактор фігур

import { PointShape, LineShape, RectShape, EllipseShape } from "./shape.js";

const MAX_SHAPES = 123; // N = Ж + 100 = 23 + 100

export class ShapeObjectsEditor {
  #shapes = new Array(MAX_SHAPES);
  #count = 0;
  #ShapeType = null;
  #ctx;
  #x1 = 0;
  #y1 = 0;
  #isDrawing = false;

  constructor(canvas) {
    this.#ctx = canvas.getContext("2d");
    canvas.addEventListener("mousedown", (e) => this.#onMouseDown(e));
    canvas.addEventListener("mouseup", (e) => this.#onMouseUp(e));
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
    if (this.#ShapeType === null) return; // фігуру ще не вибрали
    this.#isDrawing = true;
    this.#x1 = e.offsetX;
    this.#y1 = e.offsetY;
  }

  #onMouseUp(e) {
    if (!this.#isDrawing) return;
    this.#isDrawing = false;
    const shape = new this.#ShapeType();
    shape.set(this.#x1, this.#y1, e.offsetX, e.offsetY);
    this.#addShape(shape);
    this.paint();
  }

  #addShape(shape) {
    if (this.#count >= MAX_SHAPES) return; // масив заповнений
    this.#shapes[this.#count] = shape;
    this.#count++;
  }

  paint() {
    this.#ctx.clearRect(0, 0, this.#ctx.canvas.width, this.#ctx.canvas.height);
    for (let i = 0; i < this.#count; i++) {
      this.#shapes[i].draw(this.#ctx);
    }
  }
}
