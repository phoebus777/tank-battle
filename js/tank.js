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

    // 履带
    ctx.fillStyle = '#333';
    ctx.fillRect(-s / 2, -s / 2, 5, s);
    ctx.fillRect(s / 2 - 5, -s / 2, 5, s);
    ctx.fillStyle = '#555';
    for (let i = 0; i < 4; i++) {
      ctx.fillRect(-s / 2, -s / 2 + 2 + i * 6, 5, 3);
      ctx.fillRect(s / 2 - 5, -s / 2 + 2 + i * 6, 5, 3);
    }

    // 车身
    ctx.fillStyle = this.color;
    ctx.fillRect(-s / 2 + 6, -s / 2 + 2, s - 12, s - 4);

    // 炮塔
    ctx.fillStyle = this.lighten(this.color, 20);
    ctx.fillRect(-s / 4, -s / 4, s / 2, s / 2);

    // 炮管
    ctx.fillStyle = '#444';
    ctx.fillRect(-3, -s / 2 - 6, 6, s / 2 + 2);
    ctx.fillStyle = '#666';
    ctx.fillRect(-2, -s / 2 - 6, 4, s / 2 + 2);

    ctx.restore();
  }

  lighten(hex, percent) {
    const num = parseInt(hex.replace('#', ''), 16);
    const r = Math.min(255, (num >> 16) + percent);
    const g = Math.min(255, ((num >> 8) & 0x00FF) + percent);
    const b = Math.min(255, (num & 0x0000FF) + percent);
    return `rgb(${r},${g},${b})`;
  }

  getRect() {
    return { x: this.x, y: this.y, w: this.size, h: this.size };
  }

  getFirePoint() {
    const s = this.size;
    return {
      x: this.x + s / 2 + DX[this.dir] * (s / 2 + 4),
      y: this.y + s / 2 + DY[this.dir] * (s / 2 + 4)
    };
  }
}
