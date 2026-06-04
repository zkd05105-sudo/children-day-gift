/*
  Typewriter controller: starts on the greeting page and pauses when leaving it.
*/
(function () {
  'use strict';

  const App = window.ChildrenDayGift || (window.ChildrenDayGift = {});

  App.Typewriter = {
    init() {
      const typewriterLineEl = document.getElementById('typewriterLine');
      if (!typewriterLineEl) return null;

      const typewriterLines = [
        '认识你这么久，一直觉得你是个特别可爱的人。',
        '虽然我们都已经 20 岁了，但希望你永远保持这份童心，永远对生活充满热情。',
        '愿你每天都开开心心，没有烦恼。不管遇到什么事，我都会是你坚强的后盾。',
        '六一快乐，下次一定！🎉'
      ];
      const specialLine = '我....哎😔';

      let active = false;
      let loopCount = 0;

      function typeLine(text, speed) {
        return new Promise((resolve) => {
          typewriterLineEl.textContent = '';
          typewriterLineEl.classList.remove('done');

          let index = 0;
          const timer = window.setInterval(() => {
            if (!active) {
              window.clearInterval(timer);
              resolve();
              return;
            }

            if (index < text.length) {
              typewriterLineEl.textContent += text[index];
              index += 1;
            } else {
              window.clearInterval(timer);
              typewriterLineEl.classList.add('done');
              window.setTimeout(resolve, 800);
            }
          }, speed);
        });
      }

      async function start() {
        if (active) return;

        active = true;
        loopCount = 0;
        let specialUnlocked = false;
        typewriterLineEl.style.color = '';
        typewriterLineEl.style.fontSize = '';

        while (active) {
          typewriterLineEl.style.color = '';
          typewriterLineEl.style.fontSize = '';

          for (const line of typewriterLines) {
            if (!active) break;
            await typeLine(line, 108);
          }

          if (!active) break;
          loopCount += 1;
          if (loopCount >= 3) specialUnlocked = true;

          if (specialUnlocked) {
            await typeLine(specialLine, 180);
            typewriterLineEl.style.color = '#ff9999';
            typewriterLineEl.style.fontSize = '1.5rem';
          }

          if (!active) break;
          await new Promise((resolve) => window.setTimeout(resolve, 2000));
        }
      }

      function pause() {
        active = false;
      }

      return {
        start,
        pause,
        isActive: () => active
      };
    }
  };
})();
