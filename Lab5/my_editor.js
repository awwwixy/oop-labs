// my_editor.js - головний клас редактора MyEditor

const MAX_SHAPES = 123; // N = Ж + 100 = 23 + 100

export class MyEditor {
  static #creating = false;
  #shapes = null;
  #count = 0;
  #ShapeType = null;
  #ctx;
  #x1 = 0;
  #y1 = 0;
  #isDrawing = false;
  #listeners = [];
  #selected = -1;

  constructor(canvas) {
    if (!MyEditor.#creating) {
      throw new Error("Використовуйте MyEditor.getInstance()");
    }
    this.#ctx = canvas.getContext("2d");
    canvas.addEventListener("mousedown", (e) => this.#onMouseDown(e));
    canvas.addEventListener("mouseup", (e) => this.#onMouseUp(e));
    canvas.addEventListener("mousemove", (e) => this.#onMouseMove(e));
    canvas.addEventListener("mouseleave", () => this.#onMouseLeave());
  }

  static getInstance(canvas) {
    if (!MyEditor.getInstance.instance) {
      MyEditor.#creating = true;
      MyEditor.getInstance.instance = new MyEditor(canvas);
      MyEditor.#creating = false;
    }
    return MyEditor.getInstance.instance;
  }

  start(shape) {
    this.#ShapeType = shape.constructor;
  }

  select(index) {
    this.#selected = index;
    this.paint();
  }

  remove(index) {
    if (index < 0 || index >= this.#count) return;
    for (let i = index; i < this.#count - 1; i++) {
      this.#shapes[i] = this.#shapes[i + 1];
    }
    this.#count--;
    this.#shapes[this.#count] = undefined;
    this.#selected = -1;
    this.#notify();
    this.paint();
  }

  add(shape) {
    this.#addShape(shape);
    this.paint();
  }

  subscribe(listener) {
    this.#listeners.push(listener);
  }

  getShapes() {
    const list = [];
    for (let i = 0; i < this.#count; i++) {
      list.push(this.#shapes[i]);
    }
    return list;
  }

  #notify() {
    const list = this.getShapes();
    for (const listener of this.#listeners) {
      listener(list);
    }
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
    this.#ctx.setLineDash([5, 5]);
    trace.draw(this.#ctx);
    this.#ctx.setLineDash([]);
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
    shape.set(this.#x1, this.#y1, x2, y2);
    return shape;
  }

  #addShape(shape) {
    if (this.#count >= MAX_SHAPES) return;
    if (this.#shapes === null) {
      this.#shapes = new Array(MAX_SHAPES);
    }
    this.#shapes[this.#count] = shape;
    this.#count++;
    this.#notify();
  }

  clear() {
    this.#count = 0;
    this.#selected = -1;
    this.#shapes = null;
    this.#notify();
    this.paint();
  }

  paint() {
    this.#ctx.clearRect(0, 0, this.#ctx.canvas.width, this.#ctx.canvas.height);
    for (let i = 0; i < this.#count; i++) {
      this.#shapes[i].draw(this.#ctx);
    }

    if (this.#selected >= 0 && this.#selected < this.#count) {
      this.#highlight(this.#shapes[this.#selected]);
    }
  }

  #highlight(shape) {
    const x = Math.min(shape.x1, shape.x2) - 4;
    const y = Math.min(shape.y1, shape.y2) - 4;
    const w = Math.abs(shape.x2 - shape.x1) + 8;
    const h = Math.abs(shape.y2 - shape.y1) + 8;
    this.#ctx.strokeStyle = "red";
    this.#ctx.setLineDash([4, 3]);
    this.#ctx.strokeRect(x, y, w, h);
    this.#ctx.setLineDash([]);
  }
}
