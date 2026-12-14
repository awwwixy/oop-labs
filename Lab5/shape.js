// shape.js - класи геометричних фігур

export class Shape {
  get name() {
    return "Фігура";
  }
  set(x1, y1, x2, y2) {
    this.x1 = x1;
    this.y1 = y1;
    this.x2 = x2;
    this.y2 = y2;
  }

  draw(ctx) {
    throw new Error("draw() треба перевизначити в класі-нащадку");
  }
}

export class PointShape extends Shape {
  get name() {
    return "Крапка";
  }
  draw(ctx) {
    ctx.fillStyle = "black";
    ctx.fillRect(this.x1 - 1, this.y1 - 1, 3, 3);
  }
}

export class LineShape extends Shape {
  get name() {
    return "Лінія";
  }
  draw(ctx) {
    ctx.strokeStyle = "black";
    ctx.beginPath();
    ctx.moveTo(this.x1, this.y1);
    ctx.lineTo(this.x2, this.y2);
    ctx.stroke();
  }
}

export class RectShape extends Shape {
  get name() {
    return "Прямокутник";
  }
  draw(ctx) {
    const x = Math.min(this.x1, this.x2);
    const y = Math.min(this.y1, this.y2);
    const w = Math.abs(this.x2 - this.x1);
    const h = Math.abs(this.y2 - this.y1);
    ctx.strokeStyle = "black";
    ctx.strokeRect(x, y, w, h);
  }
}

export class EllipseShape extends Shape {
  get name() {
    return "Еліпс";
  }
  draw(ctx) {
    const cx = (this.x1 + this.x2) / 2;
    const cy = (this.y1 + this.y2) / 2;
    const rx = Math.abs(this.x2 - this.x1) / 2;
    const ry = Math.abs(this.y2 - this.y1) / 2;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, 2 * Math.PI);
    ctx.fillStyle = "#c0c0c0";
    ctx.fill();
    ctx.strokeStyle = "black";
    ctx.stroke();
  }
}
