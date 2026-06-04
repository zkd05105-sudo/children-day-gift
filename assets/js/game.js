/*
  Canvas candy game: movement, spawning, scoring and victory.
*/
(function () {
  'use strict';

  const App = window.ChildrenDayGift || (window.ChildrenDayGift = {});

  App.Game = {
    init({ onWin } = {}) {
      const canvas = document.getElementById('gameCanvas');
      const scoreDisplay = document.getElementById('scoreDisplay');
      const winOverlay = document.getElementById('winOverlay');
      const gameStartOverlay = document.getElementById('gameStartOverlay');
      const btnStartGame = document.getElementById('btnStartGame');
      const btnRestartGame = document.getElementById('btnRestartGame');

      if (!canvas || !scoreDisplay || !gameStartOverlay) return null;
      const ctx = canvas.getContext('2d');
      if (!ctx) return null;

      const itemTypes = [
        { emoji: '🍬', points: 10 },
        { emoji: '🍭', points: 15 },
        { emoji: '🍫', points: 20 },
        { emoji: '🍪', points: 10 },
        { emoji: '🧁', points: 25 },
        { emoji: '💣', points: -20 }
      ];

      const keys = {};
      let basketX = 260;
      let basketWidth = 80;
      let basketHeight = 40;
      let items = [];
      let score = 0;
      let gameRunning = false;
      let gameLoopId = null;
      let spawnIntervalId = null;
      let gameStarted = false;
      let touchX = null;

      function resizeCanvas() {
        const maxWidth = Math.min(window.innerWidth - 32, 600);
        const ratio = maxWidth / 600;
        canvas.style.width = `${maxWidth}px`;
        canvas.style.height = `${450 * ratio}px`;
      }

      function updateBasket() {
        if (keys.ArrowLeft || keys.a || keys.A) basketX -= 6;
        if (keys.ArrowRight || keys.d || keys.D) basketX += 6;
        basketX = Math.max(0, Math.min(600 - basketWidth, basketX));
      }

      function spawnItem() {
        const type = Math.random() < 0.85
          ? itemTypes[Math.floor(Math.random() * 5)]
          : itemTypes[5];

        items.push({
          x: Math.random() * (600 - 30) + 15,
          y: -30,
          type,
          speed: Math.random() * 1.5 + 1.5,
          w: 30,
          h: 30
        });
      }

      function drawBasket() {
        ctx.fillStyle = '#8B4513';
        ctx.beginPath();
        ctx.moveTo(basketX, 410);
        ctx.lineTo(basketX + basketWidth, 410);
        ctx.lineTo(basketX + basketWidth - 12, 410 + basketHeight);
        ctx.lineTo(basketX + 12, 410 + basketHeight);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#5D2E0C';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.strokeStyle = '#A0522D';
        ctx.lineWidth = 1;
        for (let i = 0; i < 4; i += 1) {
          ctx.beginPath();
          ctx.moveTo(basketX + 20 * i + 15, 410);
          ctx.lineTo(basketX + 20 * i + 10, 410 + basketHeight);
          ctx.stroke();
        }
      }

      function drawItem(item) {
        ctx.font = '28px serif';
        ctx.textAlign = 'center';
        ctx.fillText(item.type.emoji, item.x, item.y);
        if (item.type.emoji === '💣') {
          ctx.strokeStyle = '#FF000044';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(item.x, item.y - 5, 20, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      function spawnCatchEffect(x, y, isGood) {
        const rect = canvas.getBoundingClientRect();
        const baseX = rect.left + x * (rect.width / 600);
        const baseY = rect.top + y * (rect.height / 450);

        for (let i = 0; i < 8; i += 1) {
          const particle = document.createElement('span');
          const angle = (Math.PI * 2 * i) / 8;
          particle.className = 'catch-particle';
          particle.textContent = isGood ? '✨' : '💥';
          particle.style.cssText =
            `left:${baseX}px;top:${baseY}px;font-size:${Math.random() * 0.6 + 0.8}rem;` +
            `--cx:${Math.cos(angle) * 50}px;--cy:${Math.sin(angle) * 50 - 15}px`;
          document.body.appendChild(particle);
          window.setTimeout(() => particle.remove(), 700);
        }

        const glow = document.createElement('div');
        glow.className = isGood ? 'catch-glow catch-glow-good' : 'catch-glow catch-glow-bad';
        glow.style.left = `${baseX - 25}px`;
        glow.style.top = `${baseY - 25}px`;
        document.body.appendChild(glow);
        window.setTimeout(() => glow.remove(), 500);
      }

      function updateItems() {
        for (let i = items.length - 1; i >= 0; i -= 1) {
          const item = items[i];
          item.y += item.speed;

          const caught =
            item.y + item.h / 2 >= 410 &&
            item.y - item.h / 2 <= 410 + basketHeight &&
            item.x + item.w / 2 >= basketX &&
            item.x - item.w / 2 <= basketX + basketWidth;

          if (caught) {
            score += item.type.points;
            if (score < 0) score = 0;
            scoreDisplay.textContent = score;
            spawnCatchEffect(item.x, item.y, item.type.points > 0);
            items.splice(i, 1);

            if (score >= 100 && gameRunning) {
              gameRunning = false;
              scoreDisplay.textContent = '100';
              winOverlay?.classList.add('show');
              onWin?.();
            }
            continue;
          }

          if (item.y > 500) items.splice(i, 1);
        }
      }

      function drawBackground() {
        const gradient = ctx.createLinearGradient(0, 0, 0, 450);
        gradient.addColorStop(0, '#e8f4f8');
        gradient.addColorStop(1, '#f5f7fa');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 600, 450);
      }

      function drawScoreUI() {
        ctx.fillStyle = '#333';
        ctx.font = 'bold 16px "PingFang SC","Microsoft YaHei",sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(`分数: ${score} / 100`, 16, 32);
      }

      function gameLoop() {
        ctx.clearRect(0, 0, 600, 450);
        if (gameRunning) {
          updateBasket();
          updateItems();
        }
        drawBackground();
        items.forEach(drawItem);
        drawBasket();
        drawScoreUI();
        gameLoopId = requestAnimationFrame(gameLoop);
      }

      function start() {
        gameStarted = true;
        gameStartOverlay.classList.add('hidden');
        score = 0;
        items = [];
        gameRunning = true;
        scoreDisplay.textContent = '0';
        winOverlay?.classList.remove('show');
        basketX = 260;

        if (gameLoopId) cancelAnimationFrame(gameLoopId);
        if (spawnIntervalId) window.clearInterval(spawnIntervalId);

        gameLoopId = requestAnimationFrame(gameLoop);
        spawnIntervalId = window.setInterval(() => {
          if (gameRunning) spawnItem();
        }, 800);
      }

      function restart() {
        start();
      }

      function pause() {
        gameRunning = false;
      }

      function prepareIntro() {
        if (!gameStarted) {
          gameStartOverlay.classList.remove('hidden');
          gameRunning = false;
          score = 0;
          items = [];
          scoreDisplay.textContent = '0';
        }
      }

      window.addEventListener('resize', resizeCanvas);
      window.addEventListener('keydown', (event) => {
        if (event.key.startsWith('Arrow')) event.preventDefault();
        keys[event.key] = true;
      });
      window.addEventListener('keyup', (event) => {
        keys[event.key] = false;
      });

      canvas.addEventListener('touchstart', (event) => {
        event.preventDefault();
        touchX = event.touches[0].clientX;
      });
      canvas.addEventListener('touchmove', (event) => {
        event.preventDefault();
        if (touchX === null) return;
        const rect = canvas.getBoundingClientRect();
        const scaleX = 600 / rect.width;
        basketX = Math.max(
          0,
          Math.min(600 - basketWidth, (event.touches[0].clientX - rect.left) * scaleX - basketWidth / 2)
        );
        touchX = event.touches[0].clientX;
      });
      canvas.addEventListener('touchend', () => {
        touchX = null;
      });

      btnStartGame?.addEventListener('click', start);
      btnRestartGame?.addEventListener('click', restart);

      resizeCanvas();
      gameLoopId = requestAnimationFrame(gameLoop);

      App.Game.start = start;
      App.Game.restart = restart;
      App.Game.pause = pause;
      App.Game.prepareIntro = prepareIntro;

      return {
        start,
        restart,
        pause,
        prepareIntro
      };
    },
    start() {},
    restart() {},
    pause() {},
    prepareIntro() {}
  };
})();
