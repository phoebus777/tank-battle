const TILE = {
  EMPTY: 0,
  BRICK: 1,
  STEEL: 2,
  WATER: 3,
  TREE: 4,
  BASE: 5
};

const LEVELS = [
  [
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,1,1,0,0,1,1,0,0,1,1,0,0,1,1,0,0,1,1,0,0,1,1,0,0],
    [0,0,1,1,0,0,1,1,0,0,1,1,0,0,1,1,0,0,1,1,0,0,1,1,0,0],
    [0,0,1,1,0,0,1,1,0,0,1,1,0,0,1,1,0,0,1,1,0,0,1,1,0,0],
    [0,0,1,1,0,0,1,1,0,0,1,1,0,0,1,1,0,0,1,1,0,0,1,1,0,0],
    [0,0,1,1,0,0,1,1,0,0,1,1,2,2,1,1,0,0,1,1,0,0,1,1,0,0],
    [0,0,1,1,0,0,1,1,0,0,1,1,2,2,1,1,0,0,1,1,0,0,1,1,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [1,1,0,0,1,1,0,0,1,1,0,0,0,0,0,0,1,1,0,0,1,1,0,0,1,1],
    [1,1,0,0,1,1,0,0,1,1,0,0,0,0,0,0,1,1,0,0,1,1,0,0,1,1],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [1,1,0,0,1,1,0,0,1,1,0,0,0,0,0,0,1,1,0,0,1,1,0,0,1,1],
    [1,1,0,0,1,1,0,0,1,1,0,0,0,0,0,0,1,1,0,0,1,1,0,0,1,1],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,1,1,0,0,1,1,0,0,1,1,0,0,1,1,0,0,1,1,0,0,1,1,0,0],
    [0,0,1,1,0,0,1,1,0,0,1,1,0,0,1,1,0,0,1,1,0,0,1,1,0,0],
    [0,0,1,1,0,0,1,1,0,0,1,1,0,0,1,1,0,0,1,1,0,0,1,1,0,0],
    [0,0,1,1,0,0,1,1,0,0,1,1,0,0,1,1,0,0,1,1,0,0,1,1,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,1,0,0,1,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]
  ],
  [
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,2,2,0,0,1,1,0,0,1,1,0,0,1,1,0,0,1,1,0,0,2,2,0,0],
    [0,0,2,2,0,0,1,1,0,0,1,1,0,0,1,1,0,0,1,1,0,0,2,2,0,0],
    [0,0,0,0,0,0,1,1,0,0,1,1,0,0,1,1,0,0,1,1,0,0,0,0,0,0],
    [0,0,0,0,0,0,1,1,0,0,1,1,0,0,1,1,0,0,1,1,0,0,0,0,0,0],
    [1,1,0,0,1,1,0,0,0,0,0,0,2,2,0,0,0,0,0,0,1,1,0,0,1,1],
    [1,1,0,0,1,1,0,0,0,0,0,0,2,2,0,0,0,0,0,0,1,1,0,0,1,1],
    [0,0,0,0,0,0,0,0,3,3,0,0,0,0,0,0,3,3,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,3,3,0,0,0,0,0,0,3,3,0,0,0,0,0,0,0,0],
    [0,0,1,1,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,1,1,0,0],
    [0,0,1,1,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,1,1,0,0],
    [2,2,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,2,2],
    [2,2,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,2,2],
    [0,0,1,1,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,1,1,0,0],
    [0,0,1,1,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,1,1,0,0],
    [0,0,0,0,0,0,0,0,3,3,0,0,0,0,0,0,3,3,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,3,3,0,0,0,0,0,0,3,3,0,0,0,0,0,0,0,0],
    [1,1,0,0,1,1,0,0,0,0,0,0,2,2,0,0,0,0,0,0,1,1,0,0,1,1],
    [1,1,0,0,1,1,0,0,0,0,0,0,2,2,0,0,0,0,0,0,1,1,0,0,1,1],
    [0,0,0,0,0,0,1,1,0,0,1,1,0,0,1,1,0,0,1,1,0,0,0,0,0,0],
    [0,0,0,0,0,0,1,1,0,0,1,1,0,0,1,1,0,0,1,1,0,0,0,0,0,0],
    [0,0,2,2,0,0,1,1,0,0,1,1,0,0,1,1,0,0,1,1,0,0,2,2,0,0],
    [0,0,2,2,0,0,1,1,0,0,1,1,0,0,1,1,0,0,1,1,0,0,2,2,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0]
  ]
];

class GameMap {
  constructor(level) {
    this.data = LEVELS[(level - 1) % LEVELS.length].map(row => [...row]);
    this.baseAlive = true;
  }

  draw(ctx) {
    const ts = CONFIG.TILE_SIZE;
    for (let r = 0; r < CONFIG.ROWS; r++) {
      for (let c = 0; c < CONFIG.COLS; c++) {
        const tile = this.data[r][c];
        const x = c * ts;
        const y = r * ts;

        switch (tile) {
          case TILE.BRICK:
            ctx.fillStyle = '#b5651d';
            ctx.fillRect(x, y, ts, ts);
            ctx.strokeStyle = '#8b4513';
            ctx.lineWidth = 1;
            ctx.strokeRect(x + 1, y + 1, ts - 2, ts / 2 - 1);
            ctx.strokeRect(x + ts / 2, y + ts / 2, ts / 2 - 1, ts / 2 - 1);
            break;
          case TILE.STEEL:
            ctx.fillStyle = '#aaa';
            ctx.fillRect(x, y, ts, ts);
            ctx.fillStyle = '#888';
            ctx.fillRect(x + 2, y + 2, ts - 4, ts - 4);
            break;
          case TILE.WATER:
            ctx.fillStyle = '#1a5276';
            ctx.fillRect(x, y, ts, ts);
            ctx.fillStyle = '#2980b9';
            for (let i = 0; i < 3; i++) {
              ctx.fillRect(x + 2 + i * 8, y + 4 + (i % 2) * 4, 6, 2);
            }
            break;
          case TILE.TREE:
            ctx.fillStyle = '#1a472a';
            ctx.fillRect(x, y, ts, ts);
            ctx.fillStyle = '#27ae60';
            ctx.fillRect(x + 2, y + 2, ts - 4, ts - 4);
            break;
          case TILE.BASE:
            ctx.fillStyle = this.baseAlive ? '#f1c40f' : '#555';
            ctx.fillRect(x, y, ts, ts);
            ctx.fillStyle = this.baseAlive ? '#f39c12' : '#333';
            ctx.fillRect(x + 3, y + 3, ts - 6, ts - 6);
            if (this.baseAlive) {
              this.drawEagle(ctx, x, y, ts);
            } else {
              this.drawBrokenEagle(ctx, x, y, ts);
            }
            break;
        }
      }
    }
  }

  collides(rect) {
    const ts = CONFIG.TILE_SIZE;
    const c1 = Math.floor(rect.x / ts);
    const r1 = Math.floor(rect.y / ts);
    const c2 = Math.floor((rect.x + rect.w - 1) / ts);
    const r2 = Math.floor((rect.y + rect.h - 1) / ts);

    for (let r = r1; r <= r2; r++) {
      for (let c = c1; c <= c2; c++) {
        if (r < 0 || r >= CONFIG.ROWS || c < 0 || c >= CONFIG.COLS) return true;
        const tile = this.data[r][c];
        if (tile === TILE.BRICK || tile === TILE.STEEL || tile === TILE.WATER || tile === TILE.BASE) {
          return true;
        }
      }
    }
    return false;
  }

  drawEagle(ctx, x, y, ts) {
    const cx = x + ts / 2;
    const cy = y + ts / 2;
    ctx.fillStyle = '#2c3e50';
    // 身体
    ctx.beginPath();
    ctx.ellipse(cx, cy + 2, 6, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    // 头部
    ctx.beginPath();
    ctx.arc(cx, cy - 6, 4, 0, Math.PI * 2);
    ctx.fill();
    // 翅膀
    ctx.fillStyle = '#34495e';
    ctx.beginPath();
    ctx.ellipse(cx - 7, cy, 4, 6, -0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(cx + 7, cy, 4, 6, 0.3, 0, Math.PI * 2);
    ctx.fill();
    // 喙
    ctx.fillStyle = '#e67e22';
    ctx.beginPath();
    ctx.moveTo(cx, cy - 8);
    ctx.lineTo(cx - 2, cy - 5);
    ctx.lineTo(cx + 2, cy - 5);
    ctx.closePath();
    ctx.fill();
  }

  drawBrokenEagle(ctx, x, y, ts) {
    const cx = x + ts / 2;
    const cy = y + ts / 2;
    ctx.strokeStyle = '#555';
    ctx.lineWidth = 2;
    // 碎裂效果
    ctx.beginPath();
    ctx.moveTo(cx - 8, cy - 8);
    ctx.lineTo(cx + 2, cy);
    ctx.lineTo(cx - 4, cy + 8);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx + 8, cy - 8);
    ctx.lineTo(cx - 2, cy + 2);
    ctx.lineTo(cx + 6, cy + 8);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx, cy - 10);
    ctx.lineTo(cx, cy + 10);
    ctx.stroke();
  }

  bulletHit(bullet) {
    const ts = CONFIG.TILE_SIZE;
    const c = Math.floor(bullet.x / ts);
    const r = Math.floor(bullet.y / ts);

    if (r < 0 || r >= CONFIG.ROWS || c < 0 || c >= CONFIG.COLS) return false;

    if (this.data[r][c] === TILE.BRICK) {
      this.data[r][c] = TILE.EMPTY;
      return true;
    }
    if (this.data[r][c] === TILE.STEEL) {
      return true;
    }
    if (this.data[r][c] === TILE.BASE) {
      this.baseAlive = false;
      return true;
    }
    return false;
  }
}
