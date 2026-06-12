class Tank {
  constructor(x, y, dir, color) {
    this.x = x;
    this.y = y;
    this.dir = dir;
    this.color = color;
    this.size = CONFIG.TILE_SIZE;
    this.speed = CONFIG.PLAYER_SPEED;
    this.lastFire = 0;
    this.fireRate = CONFIG.PLAYER_FIRE_RATE;
    this.alive = true;
  }

  draw(ctx) {
    const s = this.size;
    const cx = this.x + s / 2;
    const cy = this.y + s / 2;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(this.dir * Math.PI / 2);

    ctx.fillStyle = this.color;
    ctx.fillRect(-s / 2, -s / 2, s, s);

    ctx.fillStyle = '#333';
    ctx.fillRect(-s / 4, -s / 2 - 4, s / 2, 6);

    ctx.fillStyle = '#555';
    ctx.fillRect(-s / 2, -s / 2, 4, s);
    ctx.fillRect(s / 2 - 4, -s / 2, 4, s);

    ctx.restore();
  }

  getRect() {
    return { x: this.x, y: this.y, w: this.size, h: this.size };
  }

  getFirePoint() {
    const s = this.size;
    return {
      x: this.x + s / 2 + DX[this.dir] * (s / 2 + 2),
      y: this.y + s / 2 + DY[this.dir] * (s / 2 + 2)
    };
  }
}
