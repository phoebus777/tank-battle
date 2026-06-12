class Game {
  constructor() {
    this.canvas = document.getElementById('game-canvas');
    this.ctx = this.canvas.getContext('2d');
    this.canvas.width = CONFIG.CANVAS_WIDTH;
    this.canvas.height = CONFIG.CANVAS_HEIGHT;

    this.startScreen = document.getElementById('start-screen');
    this.gameOverScreen = document.getElementById('game-over-screen');
    this.winScreen = document.getElementById('win-screen');
    this.scoreEl = document.getElementById('score');
    this.livesEl = document.getElementById('lives');
    this.enemiesEl = document.getElementById('enemies');
    this.levelEl = document.getElementById('level');

    this.keys = {};
    this.bullets = [];
    this.enemies = [];
    this.explosions = [];
    this.score = 0;
    this.lives = CONFIG.INITIAL_LIVES;
    this.level = 1;
    this.enemiesLeft = CONFIG.INITIAL_ENEMIES;
    this.spawnTimer = 0;
    this.running = false;
    this.player = null;
    this.map = null;

    this.bindEvents();
  }

  bindEvents() {
    document.addEventListener('keydown', e => {
      this.keys[e.key] = true;
      if (['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' '].includes(e.key)) {
        e.preventDefault();
      }
    });
    document.addEventListener('keyup', e => this.keys[e.key] = false);

    document.getElementById('start-btn').addEventListener('click', () => this.start());
    document.getElementById('restart-btn').addEventListener('click', () => this.start());
    document.getElementById('next-level-btn').addEventListener('click', () => this.nextLevel());
  }

  start() {
    this.score = 0;
    this.lives = CONFIG.INITIAL_LIVES;
    this.level = 1;
    this.initLevel();
    this.startScreen.classList.add('hidden');
    this.gameOverScreen.classList.add('hidden');
    this.winScreen.classList.add('hidden');
    this.running = true;
    this.lastTime = performance.now();
    this.loop();
  }

  nextLevel() {
    this.level++;
    this.initLevel();
    this.winScreen.classList.add('hidden');
    this.running = true;
    this.lastTime = performance.now();
    this.loop();
  }

  initLevel() {
    this.map = new GameMap(this.level);
    this.player = new Player(9 * CONFIG.TILE_SIZE, 24 * CONFIG.TILE_SIZE);
    this.enemies = [];
    this.bullets = [];
    this.explosions = [];
    this.enemiesLeft = CONFIG.INITIAL_ENEMIES + (this.level - 1) * 2;
    this.spawnTimer = 0;
    this.updateHUD();
  }

  spawnEnemy() {
    if (this.enemiesLeft <= 0 || this.enemies.length >= CONFIG.MAX_ENEMIES_ON_SCREEN) return;

    const spawnPoints = [
      { x: 0, y: 0 },
      { x: 12 * CONFIG.TILE_SIZE, y: 0 },
      { x: 24 * CONFIG.TILE_SIZE, y: 0 }
    ];
    const sp = spawnPoints[randomInt(0, spawnPoints.length - 1)];
    const rect = { x: sp.x, y: sp.y, w: CONFIG.TILE_SIZE, h: CONFIG.TILE_SIZE };

    const blocked = this.enemies.some(e => rectCollision(e.getRect(), rect));
    if (!blocked) {
      this.enemies.push(new Enemy(sp.x, sp.y));
      this.enemiesLeft--;
    }
  }

  addExplosion(x, y, big) {
    this.explosions.push({ x, y, big, timer: 0, duration: big ? 30 : 15 });
  }

  update(now) {
    const dt = now - this.lastTime;
    this.lastTime = now;

    if (this.keys[' '] && this.player.alive) {
      this.player.tryFire(this.bullets, now);
    }

    if (this.player.alive) {
      this.player.update(this.keys, this.map, this.enemies);
    }

    this.spawnTimer += dt;
    if (this.spawnTimer >= CONFIG.SPAWN_INTERVAL) {
      this.spawnTimer = 0;
      this.spawnEnemy();
    }

    for (const enemy of this.enemies) {
      enemy.update(this.map, this.player, this.enemies, this.bullets, now);
    }

    for (const bullet of this.bullets) {
      bullet.update();
    }

    this.checkBulletCollisions(now);
    this.bullets = this.bullets.filter(b => b.active);

    for (const exp of this.explosions) {
      exp.timer++;
    }
    this.explosions = this.explosions.filter(e => e.timer < e.duration);

    if (!this.map.baseAlive) {
      this.gameOver(false);
    }

    if (this.enemiesLeft <= 0 && this.enemies.length === 0) {
      this.win();
    }

    this.updateHUD();
  }

  checkBulletCollisions(now) {
    for (const bullet of this.bullets) {
      if (!bullet.active) continue;

      if (this.map.bulletHit(bullet)) {
        this.addExplosion(bullet.x, bullet.y, false);
        bullet.active = false;
        continue;
      }

      if (bullet.owner === 'player') {
        for (const enemy of this.enemies) {
          if (enemy.alive && rectCollision(bullet.getRect(), enemy.getRect())) {
            enemy.alive = false;
            bullet.active = false;
            this.addExplosion(enemy.x + enemy.size / 2, enemy.y + enemy.size / 2, true);
            this.score += 100;
            break;
          }
        }
      } else if (bullet.owner === 'enemy' && this.player.alive) {
        if (rectCollision(bullet.getRect(), this.player.getRect())) {
          bullet.active = false;
          this.addExplosion(this.player.x + this.player.size / 2, this.player.y + this.player.size / 2, true);
          this.lives--;
          if (this.lives <= 0) {
            this.player.alive = false;
            this.gameOver(false);
          } else {
            this.player.x = 9 * CONFIG.TILE_SIZE;
            this.player.y = 24 * CONFIG.TILE_SIZE;
            this.player.dir = DIRECTION.UP;
          }
        }
      }
    }

    for (const bullet of this.bullets) {
      if (!bullet.active) continue;
      for (const other of this.bullets) {
        if (other === bullet || !other.active) continue;
        if (bullet.owner !== other.owner && rectCollision(bullet.getRect(), other.getRect())) {
          bullet.active = false;
          other.active = false;
        }
      }
    }

    this.enemies = this.enemies.filter(e => e.alive);
  }

  gameOver(won) {
    this.running = false;
    if (won) return;
    document.getElementById('final-score').textContent = '得分: ' + this.score;
    this.gameOverScreen.classList.remove('hidden');
  }

  win() {
    this.running = false;
    document.getElementById('win-score').textContent = '得分: ' + this.score;
    this.winScreen.classList.remove('hidden');
  }

  updateHUD() {
    this.scoreEl.textContent = '得分: ' + this.score;
    this.livesEl.textContent = '生命: ' + this.lives;
    this.enemiesEl.textContent = '敌人: ' + (this.enemiesLeft + this.enemies.length);
    this.levelEl.textContent = '关卡: ' + this.level;
  }

  draw() {
    this.ctx.clearRect(0, 0, CONFIG.CANVAS_WIDTH, CONFIG.CANVAS_HEIGHT);
    this.map.draw(this.ctx);

    for (const enemy of this.enemies) {
      enemy.draw(this.ctx);
    }

    if (this.player.alive) {
      this.player.draw(this.ctx);
    }

    for (const bullet of this.bullets) {
      bullet.draw(this.ctx);
    }

    for (const exp of this.explosions) {
      const progress = exp.timer / exp.duration;
      const radius = exp.big ? 20 : 10;
      const r = Math.floor(255 * (1 - progress));
      const g = Math.floor(200 * (1 - progress));
      this.ctx.fillStyle = `rgba(${r}, ${g}, 0, ${1 - progress})`;
      this.ctx.beginPath();
      this.ctx.arc(exp.x, exp.y, radius * progress, 0, Math.PI * 2);
      this.ctx.fill();
    }
  }

  loop() {
    if (!this.running) return;
    this.update(performance.now());
    this.draw();
    requestAnimationFrame(() => this.loop());
  }
}

const game = new Game();
