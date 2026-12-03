// shape_editor.js - редактор фігур

import { PointShape, LineShape, RectShape, EllipseShape } from "./shape.js";

const MAX_SHAPES = 123; // N = Ж + 100 = 23 + 100

export class ShapeObjectsEditor {
  #shapes = new Array(MAX_SHAPES);
  #count = 0;
  #ShapeType = null;
  #ctx;

  constructor(canvas) {
    this.#ctx = canvas.getContext("2d");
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
}
