class Bullet {
  constructor(x, y, dir, owner) {
    this.x = x;
    this.y = y;
    this.dir = dir;
    this.owner = owner;
    this.speed = CONFIG.BULLET_SPEED;
    this.size = 4;
    this.active = true;
  }

  update() {
    this.x += DX[this.dir] * this.speed;
    this.y += DY[this.dir] * this.speed;

    if (this.x < 0 || this.x > CONFIG.CANVAS_WIDTH ||
        this.y < 0 || this.y > CONFIG.CANVAS_HEIGHT) {
      this.active = false;
    }
  }

  draw(ctx) {
    ctx.fillStyle = this.owner === 'player' ? '#ff0' : '#f88';
    ctx.fillRect(this.x - this.size / 2, this.y - this.size / 2,
                 this.size, this.size);
  }

  getRect() {
    return { x: this.x - this.size / 2, y: this.y - this.size / 2,
             w: this.size, h: this.size };
  }
}
