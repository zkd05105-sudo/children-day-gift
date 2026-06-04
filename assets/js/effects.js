/*
  Effects controller: gift particles, cursor stars, balloons, bubbles and confetti.
*/
(function () {
  'use strict';

  const App = window.ChildrenDayGift || (window.ChildrenDayGift = {});

  App.Effects = {
    init({ goToPage } = {}) {
      initGiftBox(goToPage);
      initCursorStars();
      initClickBalloons();
      initBubbles();
      initAnimationToggle();
      return {
        confettiBurst
      };
    },
    confettiBurst
  };

  function initGiftBox() {
    const packageBox = document.getElementById('packageBox');
    const packageLabel = document.getElementById('packageLabel');
    const postExplode = document.getElementById('postExplode');
    const particleContainer = document.getElementById('particleContainer');

    if (!packageBox || !packageLabel || !postExplode || !particleContainer) return;

    const particleIcons = [
      'fa fa-gift',
      'fa fa-coffee',
      'fa fa-book',
      'fa fa-pencil',
      'fa fa-star',
      'fa fa-heart',
      'fa fa-smile-o',
      'fa fa-paper-plane',
      'fa fa-birthday-cake',
      'fa fa-cutlery',
      'fa fa-music',
      'fa fa-camera',
      'fa fa-sun-o',
      'fa fa-moon-o',
      'fa fa-bolt',
      'fa fa-diamond'
    ];
    let exploded = false;

    packageBox.addEventListener('click', () => {
      if (exploded) return;
      exploded = true;
      packageBox.classList.add('exploded');
      packageLabel.style.opacity = '0';
      packageLabel.style.transition = 'opacity 0.5s';

      const rect = packageBox.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      for (let i = 0; i < 40; i += 1) {
        const particle = document.createElement('span');
        const icon = document.createElement('i');
        const angle = (Math.PI * 2 * i) / 40;
        const distance = Math.random() * 300 + 100;

        icon.className = particleIcons[Math.floor(Math.random() * particleIcons.length)];
        icon.style.fontSize = `${Math.random() * 1.5 + 1}rem`;
        icon.style.color = ['#FFD700', '#FF6347', '#87CEEB', '#4CAF50', '#FF9800', '#9C27B0'][
          Math.floor(Math.random() * 6)
        ];

        particle.appendChild(icon);
        particle.className = 'explosion-particle enhanced';
        particle.style.left = `${centerX}px`;
        particle.style.top = `${centerY}px`;
        particle.style.setProperty('--dx', `${Math.cos(angle) * distance}px`);
        particle.style.setProperty('--dy', `${Math.sin(angle) * distance - 100}px`);
        particle.style.animationDuration = `${Math.random() + 1}s`;
        particleContainer.appendChild(particle);
        window.setTimeout(() => particle.remove(), 2000);
      }

      window.setTimeout(() => {
        packageBox.style.display = 'none';
        packageLabel.style.display = 'none';
        postExplode.style.display = 'block';
        requestAnimationFrame(() => {
          postExplode.querySelectorAll('h1,p,button').forEach((element) => {
            element.style.opacity = '1';
          });
        });
      }, 500);
    });
  }

  function initCursorStars() {
    document.addEventListener('mousemove', (event) => {
      const star = document.createElement('span');
      star.className = 'trail-star';
      star.textContent = '✦';
      star.style.cssText =
        `left:${event.clientX + Math.random() * 12 - 6}px;` +
        `top:${event.clientY + Math.random() * 12 - 6}px;` +
        `font-size:${Math.random() * 0.6 + 0.5}rem`;
      document.body.appendChild(star);
      window.setTimeout(() => star.remove(), 1000);
    });
  }

  function initClickBalloons() {
    document.addEventListener('click', (event) => {
      if (
        event.target.closest('button') ||
        event.target.closest('a') ||
        event.target.closest('.flip-card') ||
        event.target.closest('canvas') ||
        event.target.closest('.page-dot') ||
        event.target.closest('.memory-card') ||
        event.target.closest('.future-card') ||
        event.target.closest('.card-modal-overlay')
      ) {
        return;
      }

      const balloon = document.createElement('span');
      balloon.className = 'balloon';
      balloon.textContent = '🎈';
      balloon.style.cssText =
        `left:${event.clientX}px;top:${event.clientY}px;` +
        `font-size:${Math.random() * 1.5 + 2}rem;` +
        `animation-duration:${Math.random() + 2.5}s`;
      document.body.appendChild(balloon);
      window.setTimeout(() => balloon.remove(), 3000);
    });
  }

  function createBubble() {
    const bubble = document.createElement('div');
    const size = Math.random() * 30 + 10;
    bubble.className = 'bubble';
    bubble.style.cssText =
      `width:${size}px;height:${size}px;left:${Math.random() * 100}vw;bottom:-30px;` +
      `animation-duration:${Math.random() * 8 + 8}s`;
    document.body.appendChild(bubble);
    window.setTimeout(() => bubble.remove(), 16000);
  }

  function initBubbles() {
    window.setInterval(createBubble, 1200);
    for (let i = 0; i < 10; i += 1) {
      window.setTimeout(createBubble, i * 300);
    }
  }

  function confettiBurst() {
    const emojis = ['🎉', '🎊', '✨', '🌟', '🍬', '🍭', '🎈', '💛', '🧋', '🎓'];
    for (let i = 0; i < 50; i += 1) {
      window.setTimeout(() => {
        const element = document.createElement('span');
        element.className = 'confetti-burst';
        element.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        element.style.left = `${Math.random() * window.innerWidth}px`;
        element.style.top = `${Math.random() * window.innerHeight * 0.5}px`;
        element.style.fontSize = `${Math.random() * 2 + 1.5}rem`;
        element.style.animationDuration = `${Math.random() * 2 + 2}s`;
        document.body.appendChild(element);
        window.setTimeout(() => element.remove(), 4000);
      }, i * 30);
    }
  }

  function initAnimationToggle() {
    let toggleCount = 0;
    let toggleTimer = null;

    document.addEventListener('dblclick', (event) => {
      if (event.clientX <= window.innerWidth - 100 || event.clientY <= window.innerHeight - 100) return;

      toggleCount += 1;
      if (toggleCount >= 3) {
        document.body.classList.toggle('no-anim');
        console.log(`🎬 动画: ${document.body.classList.contains('no-anim') ? '已关闭' : '已开启'}`);
        toggleCount = 0;
      }

      window.clearTimeout(toggleTimer);
      toggleTimer = window.setTimeout(() => {
        toggleCount = 0;
      }, 2000);
    });
  }
})();
