'use strict';
const sample = document.querySelector('#bite');
const film = document.querySelector('video');
const snacks = document.querySelectorAll('[data-sound]');
function reset() {
  for (const snack of snacks) snack.setAttribute('aria-pressed','false');
}
for (const snack of snacks) {
  snack.addEventListener('click', () => {
    film.pause();
    reset();
    sample.src = snack.dataset.sound;
    snack.setAttribute('aria-pressed', 'true');
    sample.play().catch(() => {
      if (sample.src === new URL(snack.dataset.sound, document.baseURI).href) reset();
    });
  });
}
sample.addEventListener('ended',reset);
film.addEventListener('play', () => { sample.pause(); reset(); });
