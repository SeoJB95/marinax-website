(() => {
  const video = document.querySelector('#promo');
  const overlay = document.querySelector('#film button');
  video.controls = false;

  function playFilm() {
    video.controls = true;
    overlay.hidden = true;
    video.scrollIntoView({ block: 'center' });
    video.focus({ preventScroll: true });
    video.play().catch(() => {
      overlay.hidden = false;
      video.controls = false;
    });
  }

  document.querySelector('.hero-visual .watch').addEventListener('click', playFilm);
  overlay.addEventListener('click', playFilm);
  video.addEventListener('ended', () => {
    overlay.hidden = false;
    video.controls = false;
    video.load();
  });
})();
