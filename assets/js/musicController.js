/*
  Music controller: lazy-loads and toggles the background music.

  NOTE: Replace musicUrl below with your own audio file path or URL.
  Place your audio file in assets/audio/ and update the URL accordingly.
  Make sure you have the rights to use the audio file.
*/
(function () {
  'use strict';

  const App = window.ChildrenDayGift || (window.ChildrenDayGift = {});

  App.MusicController = {
    init() {
      const musicBtn = document.getElementById('musicBtn');
      const musicIcon = document.getElementById('musicIcon');
      const bgMusic = document.getElementById('bgMusic');
      const musicTip = document.getElementById('musicTip');

      if (!musicBtn || !bgMusic) return null;

      // Configure your own royalty-free or licensed audio URL here.
      // Example: const musicUrl = 'assets/audio/background-music.mp3';
      const musicUrl = '';
      let musicPlaying = false;
      bgMusic.volume = 0.35;

      function showTip(duration = 3000) {
        if (!musicTip) return;
        musicTip.style.opacity = '1';
        if (duration > 0) {
          window.setTimeout(() => {
            musicTip.style.opacity = '0';
          }, duration);
        }
      }

      function hideTip() {
        if (musicTip) musicTip.style.opacity = '0';
      }

      function setPlayingState(isPlaying) {
        musicPlaying = isPlaying;
        musicBtn.classList.toggle('playing', isPlaying);
        if (musicIcon) musicIcon.className = 'fa fa-music';
      }

      function toggleMusic() {
        if (!musicUrl) {
          window.alert('Music URL not configured. Please set musicUrl in assets/js/musicController.js');
          return;
        }

        if (!musicPlaying) {
          if (!bgMusic.src || bgMusic.src !== musicUrl) {
            bgMusic.src = musicUrl;
          }

          bgMusic
            .play()
            .then(() => {
              setPlayingState(true);
              showTip();
            })
            .catch(() => {
              setPlayingState(false);
              window.alert('Music playback failed. Please check the music URL.');
            });
        } else {
          bgMusic.pause();
          setPlayingState(false);
          hideTip();
        }
      }

      musicBtn.addEventListener('click', toggleMusic);
      musicBtn.addEventListener('mouseenter', () => {
        if (musicPlaying) showTip(0);
      });
      musicBtn.addEventListener('mouseleave', () => {
        if (musicPlaying) hideTip();
      });

      return {
        toggle: toggleMusic,
        isPlaying: () => musicPlaying
      };
    }
  };
})();
