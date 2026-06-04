/*
  Page controller: page transition, progress, dots, nav buttons, wheel/touch/keyboard paging.
*/
(function () {
  'use strict';

  const App = window.ChildrenDayGift || (window.ChildrenDayGift = {});

  App.PageController = {
    init(options = {}) {
      const pageWrapper = document.getElementById('pageWrapper');
      const sections = Array.from(document.querySelectorAll('.section'));
      const pageProgress = document.getElementById('pageProgress');
      const pageDots = Array.from(document.querySelectorAll('.page-dot'));
      const navPrev = document.getElementById('navPrev');
      const navNext = document.getElementById('navNext');
      const navHint = document.getElementById('navHint');
      const btnOpenJourney = document.getElementById('btnOpenJourney');

      if (!pageWrapper || !sections.length || !pageProgress) {
        return null;
      }

      let currentPage = 0;
      let isTransitioning = false;
      let wheelAcc = 0;
      let wheelTimer = null;
      let touchStartY = 0;
      const totalPages = sections.length;

      function updateNavButtons() {
        navPrev?.classList.toggle('disabled', currentPage === 0);
        navNext?.classList.toggle('disabled', currentPage === totalPages - 1);

        if (!navHint) return;
        if (currentPage === 0) {
          navHint.textContent = '点击/下滑翻页';
        } else if (currentPage === totalPages - 1) {
          navHint.textContent = '已到最后一页';
        } else {
          navHint.textContent = '点击翻页';
        }
      }

      function updateProgress() {
        pageProgress.style.width = `${((currentPage + 1) / totalPages) * 100}%`;
        pageDots.forEach((dot, index) => {
          dot.classList.toggle('active', index === currentPage);
          if (index === currentPage) {
            dot.setAttribute('aria-current', 'page');
          } else {
            dot.removeAttribute('aria-current');
          }
        });
        updateNavButtons();
      }

      function normalizeSections() {
        sections.forEach((section, index) => {
          section.classList.remove(
            'sliding-out-left',
            'sliding-out-right',
            'sliding-in',
            'sliding-in-right',
            'sliding-in-from-left',
            'flip-out',
            'flip-in'
          );

          if (index === currentPage) {
            section.classList.add('active');
            section.classList.remove('next', 'prev');
          } else if (index < currentPage) {
            section.classList.add('prev');
            section.classList.remove('active', 'next');
          } else {
            section.classList.add('next');
            section.classList.remove('active', 'prev');
          }
        });
      }

      function goToPage(index) {
        if (isTransitioning || index === currentPage) return;
        if (index < 0 || index >= totalPages) return;

        const oldPage = currentPage;
        const goingForward = index > oldPage;
        const oldSection = sections[oldPage];
        const newSection = sections[index];

        isTransitioning = true;
        options.onBeforeChange?.(oldPage, index);
        currentPage = index;
        updateProgress();

        sections.forEach((section) => {
          section.classList.remove(
            'active',
            'next',
            'prev',
            'sliding-out-left',
            'sliding-out-right',
            'sliding-in',
            'sliding-in-right',
            'sliding-in-from-left',
            'flip-out',
            'flip-in'
          );
        });

        if (goingForward) {
          oldSection.classList.add('active', 'sliding-out-left');
          if (index === 2 || oldPage === 2) {
            newSection.classList.add('active', 'flip-in');
            oldSection.classList.remove('sliding-out-left');
            oldSection.classList.add('flip-out');
          } else {
            newSection.classList.add('active');
            requestAnimationFrame(() => {
              requestAnimationFrame(() => {
                oldSection.classList.add('sliding-out-left');
                newSection.classList.add('sliding-in');
              });
            });
          }
        } else {
          oldSection.classList.add('active', 'sliding-out-right');
          newSection.classList.add('active');
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              oldSection.classList.add('sliding-out-right');
              newSection.classList.add('sliding-in-from-left');
            });
          });
        }

        window.setTimeout(() => {
          normalizeSections();
          isTransitioning = false;
          options.onAfterChange?.(currentPage, oldPage);
        }, 700);
      }

      function getActiveSection() {
        return sections[currentPage];
      }

      navPrev?.addEventListener('click', () => goToPage(currentPage - 1));
      navNext?.addEventListener('click', () => goToPage(currentPage + 1));
      btnOpenJourney?.addEventListener('click', () => goToPage(1));

      pageDots.forEach((dot) => {
        dot.addEventListener('click', () => {
          goToPage(Number.parseInt(dot.dataset.page, 10));
        });
      });

      pageWrapper.addEventListener(
        'wheel',
        (event) => {
          event.preventDefault();
          if (isTransitioning) return;

          const activeSection = getActiveSection();
          const atTop = activeSection.scrollTop <= 2;
          const atBottom =
            activeSection.scrollTop + activeSection.clientHeight >=
            activeSection.scrollHeight - 2;

          wheelAcc += event.deltaY;
          window.clearTimeout(wheelTimer);

          if (Math.abs(wheelAcc) > 50) {
            if (wheelAcc > 0 && atBottom) goToPage(currentPage + 1);
            if (wheelAcc < 0 && atTop) goToPage(currentPage - 1);
            wheelAcc = 0;
          }

          wheelTimer = window.setTimeout(() => {
            wheelAcc = 0;
          }, 300);
        },
        { passive: false }
      );

      pageWrapper.addEventListener(
        'touchstart',
        (event) => {
          touchStartY = event.touches[0].clientY;
        },
        { passive: true }
      );

      pageWrapper.addEventListener('touchend', (event) => {
        if (isTransitioning) return;

        const diff = touchStartY - event.changedTouches[0].clientY;
        const activeSection = getActiveSection();
        const atTop = activeSection.scrollTop <= 2;
        const atBottom =
          activeSection.scrollTop + activeSection.clientHeight >=
          activeSection.scrollHeight - 2;

        if (diff > 60 && atBottom) goToPage(currentPage + 1);
        if (diff < -60 && atTop) goToPage(currentPage - 1);
      });

      document.addEventListener('keydown', (event) => {
        if (event.key !== 'ArrowDown' && event.key !== 'PageDown' && event.key !== 'ArrowUp' && event.key !== 'PageUp') {
          return;
        }

        const activeSection = getActiveSection();
        const atTop = activeSection.scrollTop <= 2;
        const atBottom =
          activeSection.scrollTop + activeSection.clientHeight >=
          activeSection.scrollHeight - 2;

        if ((event.key === 'ArrowDown' || event.key === 'PageDown') && atBottom) {
          event.preventDefault();
          goToPage(currentPage + 1);
        }

        if ((event.key === 'ArrowUp' || event.key === 'PageUp') && atTop) {
          event.preventDefault();
          goToPage(currentPage - 1);
        }
      });

      updateProgress();

      return {
        goToPage,
        getCurrentPage: () => currentPage
      };
    }
  };
})();
