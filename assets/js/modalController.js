/*
  Modal controller: shared card modal and game victory modal.
*/
(function () {
  'use strict';

  const App = window.ChildrenDayGift || (window.ChildrenDayGift = {});

  App.ModalController = {
    init() {
      const cardModalOverlay = document.getElementById('cardModalOverlay');
      const modalImg = document.getElementById('modalImg');
      const modalTitle = document.getElementById('modalTitle');
      const modalDesc = document.getElementById('modalDesc');
      const modalClose = document.getElementById('modalClose');
      const winOverlay = document.getElementById('winOverlay');
      const btnRestartWin = document.getElementById('btnRestartWin');
      const btnNextFromWin = document.getElementById('btnNextFromWin');

      function renderMedia(data) {
        if (!modalImg || !data) return;
        const fallback = `<span style=font-size:5rem>${data.icon || '🎨'}</span>`;

        if (data.video) {
          modalImg.innerHTML =
            `<video src="${data.video}" autoplay muted loop playsinline ` +
            `onerror="this.parentElement.innerHTML='${fallback.replace(/'/g, '&apos;')}'"></video>`;
        } else if (data.img) {
          modalImg.innerHTML =
            `<img src="${data.img}" alt="${data.title || ''}" ` +
            `onerror="this.parentElement.innerHTML='${fallback.replace(/'/g, '&apos;')}'">`;
        } else {
          modalImg.innerHTML = fallback;
        }
      }

      function openCardModal(data) {
        if (!cardModalOverlay || !modalTitle || !modalDesc) return;
        modalTitle.textContent = `${data.icon || ''} ${data.title || ''}`.trim();
        modalDesc.textContent = data.desc || '';
        renderMedia(data);
        cardModalOverlay.classList.add('show');
        modalClose?.focus();
      }

      function closeCardModal() {
        cardModalOverlay?.classList.remove('show');
      }

      function showWinModal() {
        winOverlay?.classList.add('show');
        btnRestartWin?.focus();
      }

      function hideWinModal() {
        winOverlay?.classList.remove('show');
      }

      modalClose?.addEventListener('click', closeCardModal);
      cardModalOverlay?.addEventListener('click', (event) => {
        if (event.target === cardModalOverlay) closeCardModal();
      });
      winOverlay?.addEventListener('click', (event) => {
        if (event.target === winOverlay) hideWinModal();
      });
      btnRestartWin?.addEventListener('click', () => {
        App.Game?.restart();
      });
      btnNextFromWin?.addEventListener('click', () => {
        window.ChildrenDayGiftApp?.goToPage?.(5);
        hideWinModal();
      });
      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
          closeCardModal();
          hideWinModal();
        }
      });

      return {
        openCardModal,
        closeCardModal,
        showWinModal,
        hideWinModal
      };
    }
  };
})();
