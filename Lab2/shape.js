// shape.js - класи геометричних фігур

export class Shape {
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
  draw(ctx) {
    ctx.fillStyle = "black";
    ctx.fillRect(this.x1 - 1, this.y1 - 1, 3, 3);
  }
}

export class LineShape extends Shape {
  draw(ctx) {
    ctx.strokeStyle = "black";
    ctx.beginPath();
    ctx.moveTo(this.x1, this.y1);
    ctx.lineTo(this.x2, this.y2);
    ctx.stroke();
  }
}