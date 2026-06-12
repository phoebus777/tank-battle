class Player extends Tank {
  constructor(x, y) {
    super(x, y, DIRECTION.UP, '#4ecdc4');
    this.speed = CONFIG.PLAYER_SPEED;
    this.fireRate = CONFIG.PLAYER_FIRE_RATE;
  }

  update(keys, map, enemies) {
    let moved = false;
    let newDir = this.dir;

    if (keys['ArrowUp']) { newDir = DIRECTION.UP; moved = true; }
    else if (keys['ArrowDown']) { newDir = DIRECTION.DOWN; moved = true; }
    else if (keys['ArrowLeft']) { newDir = DIRECTION.LEFT; moved = true; }
    else if (keys['ArrowRight']) { newDir = DIRECTION.RIGHT; moved = true; }

    this.dir = newDir;

    if (moved) {
      let nx = this.x + DX[this.dir] * this.speed;
      let ny = this.y + DY[this.dir] * this.speed;

      nx = clamp(nx, 0, CONFIG.CANVAS_WIDTH - this.size);
      ny = clamp(ny, 0, CONFIG.CANVAS_HEIGHT - this.size);

      const testRect = { x: nx, y: ny, w: this.size, h: this.size };
      let blocked = map.collides(testRect);

      if (!blocked && enemies) {
        for (const enemy of enemies) {
          if (enemy.alive && rectCollision(testRect, enemy.getRect())) {
            blocked = true;
            break;
          }
        }
      }

      if (!blocked) {
        this.x = nx;
        this.y = ny;
      }
    }
  }

  tryFire(bullets, now) {
    if (now - this.lastFire < this.fireRate) return;
    this.lastFire = now;
    const p = this.getFirePoint();
    bullets.push(new Bullet(p.x, p.y, this.dir, 'player'));
  }
}
