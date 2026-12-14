// lineoo_shape.js - лінія з кружечками на кінцях

import { LineShape, EllipseShape } from "./shape.js";

const R = 5;

export class LineOOShape extends LineShape {
  get name() {
    return "Лінія з кружечками";
  }
  draw(ctx) {
    const x1 = this.x1;
    const y1 = this.y1;
    const x2 = this.x2;
    const y2 = this.y2;

    super.draw(ctx);

    this.#circle(ctx, x1, y1);
    this.#circle(ctx, x2, y2);

    this.set(x1, y1, x2, y2);
  }

  #circle(ctx, x, y) {
    this.set(x - R, y - R, x + R, y + R);
    EllipseShape.prototype.draw.call(this, ctx);
  }
}
