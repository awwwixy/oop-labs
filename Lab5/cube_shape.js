// cube_shape.js - каркас куба

import { RectShape, LineShape } from "./shape.js";

export class CubeShape extends RectShape {
  get name() {
    return "Куб";
  }
  draw(ctx) {
    const x1 = this.x1;
    const y1 = this.y1;
    const x2 = this.x2;
    const y2 = this.y2;

    const left = Math.min(x1, x2);
    const top = Math.min(y1, y2);
    const right = Math.max(x1, x2);
    const bottom = Math.max(y1, y2);
    const d = Math.min(right - left, bottom - top) / 3;

    this.set(left, top + d, right - d, bottom);
    super.draw(ctx);
    this.set(left + d, top, right, bottom - d);
    super.draw(ctx);

    this.#line(ctx, left, top + d, left + d, top);
    this.#line(ctx, right - d, top + d, right, top);
    this.#line(ctx, left, bottom, left + d, bottom - d);
    this.#line(ctx, right - d, bottom, right, bottom - d);

    this.set(x1, y1, x2, y2);
  }

  #line(ctx, ax, ay, bx, by) {
    this.set(ax, ay, bx, by);
    LineShape.prototype.draw.call(this, ctx);
  }
}
