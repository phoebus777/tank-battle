class Enemy extends Tank {
  constructor(x, y) {
    super(x, y, DIRECTION.DOWN, '#e94560');
    this.speed = CONFIG.ENEMY_SPEED;
    this.fireRate = CONFIG.ENEMY_FIRE_RATE;
    this.moveTimer = 0;
    this.moveInterval = randomInt(800, 2000);
    this.dir = [DIRECTION.UP, DIRECTION.DOWN, DIRECTION.LEFT, DIRECTION.RIGHT][randomInt(0, 3)];
  }

  update(map, player, enemies, bullets, now) {
    this.moveTimer += 16;

    if (this.moveTimer >= this.moveInterval) {
      this.moveTimer = 0;
      this.moveInterval = randomInt(800, 2000);

      if (Math.random() < 0.4 && player.alive) {
        const dx = player.x - this.x;
        const dy = player.y - this.y;
        if (Math.abs(dx) > Math.abs(dy)) {
          this.dir = dx > 0 ? DIRECTION.RIGHT : DIRECTION.LEFT;
        } else {
          this.dir = dy > 0 ? DIRECTION.DOWN : DIRECTION.UP;
        }
      } else {
        this.dir = randomInt(0, 3);
      }
    }

    let nx = this.x + DX[this.dir] * this.speed;
    let ny = this.y + DY[this.dir] * this.speed;

    nx = clamp(nx, 0, CONFIG.CANVAS_WIDTH - this.size);
    ny = clamp(ny, 0, CONFIG.CANVAS_HEIGHT - this.size);

    const testRect = { x: nx, y: ny, w: this.size, h: this.size };
    let blocked = map.collides(testRect);

    if (!blocked) {
      for (const other of enemies) {
        if (other !== this && other.alive && rectCollision(testRect, other.getRect())) {
          blocked = true;
          break;
        }
      }
    }

    if (!blocked && player.alive && rectCollision(testRect, player.getRect())) {
      blocked = true;
    }

    if (!blocked) {
      this.x = nx;
      this.y = ny;
    } else {
      this.dir = randomInt(0, 3);
    }

    if (now - this.lastFire >= this.fireRate && Math.random() < 0.02) {
      this.lastFire = now;
      const p = this.getFirePoint();
      bullets.push(new Bullet(p.x, p.y, this.dir, 'enemy'));
    }
  }
}
