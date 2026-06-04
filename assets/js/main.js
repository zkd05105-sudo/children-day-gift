/*
  Children's Day Interactive Greeting Page
  App entry: initializes controllers in dependency order.
*/
(function () {
  'use strict';

  const App = window.ChildrenDayGift || (window.ChildrenDayGift = {});

  function initApp() {
    const modalController = App.ModalController?.init();
    const typewriter = App.Typewriter?.init();

    const pageController = App.PageController?.init({
      onBeforeChange(oldPage) {
        if (oldPage === 4) App.Game?.pause();
        if (oldPage === 3) typewriter?.pause();
      },
      onAfterChange(newPage) {
        if (newPage === 3) {
          window.setTimeout(() => typewriter?.start(), 800);
        }
        if (newPage === 4) {
          App.Game?.prepareIntro();
        }
      }
    });

    App.MusicController?.init();
    App.CardController?.init({
      openModal: modalController?.openCardModal
    });
    App.Game?.init({
      onWin() {
        modalController?.showWinModal();
        App.Effects?.confettiBurst();
      }
    });
    App.Effects?.init({
      goToPage: pageController?.goToPage
    });

    window.ChildrenDayGiftApp = {
      goToPage: pageController?.goToPage,
      restartGame: App.Game?.restart
    };

    console.log("🎈 Children's Day Interactive Greeting Page 已启动");
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }
})();
