// DealBeacon main: hash routing, filter wiring, save buttons. The whole
// finder is one page; the hash holds the filter state so any view is a link.

import { parseHash, render, toHash, toggleSaved } from './views.js';

const app = document.getElementById('app');

function currentState() {
  return parseHash();
}

function draw() {
  const state = currentState();
  app.innerHTML = render(state);
  wire(state);
}

function wire(state) {
  const q = document.getElementById('q');
  const cat = document.getElementById('cat');
  const store = document.getElementById('store');
  const min = document.getElementById('min');
  const sort = document.getElementById('sort');
  const savedOnly = document.getElementById('savedOnly');

  // Typing searches live but only rewrites the hash when you pause, so the
  // back button does not fill up with every keystroke.
  let timer = 0;
  if (q) {
    q.addEventListener('input', () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        location.hash = toHash({ ...state, q: q.value });
      }, 350);
    });
    q.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        clearTimeout(timer);
        location.hash = toHash({ ...state, q: q.value });
      }
    });
  }
  if (cat) cat.addEventListener('change', () => { location.hash = toHash({ ...state, cat: cat.value }); });
  if (store) store.addEventListener('change', () => { location.hash = toHash({ ...state, store: store.value }); });
  if (min) min.addEventListener('change', () => { location.hash = toHash({ ...state, min: Number(min.value) }); });
  if (sort) sort.addEventListener('change', () => { location.hash = toHash({ ...state, sort: sort.value }); });
  if (savedOnly) savedOnly.addEventListener('change', () => { location.hash = toHash({ ...state, savedOnly: savedOnly.checked }); });

  app.querySelectorAll('[data-save]').forEach((btn) => {
    btn.addEventListener('click', () => {
      toggleSaved(btn.dataset.save);
      draw();
    });
  });
}

window.addEventListener('hashchange', draw);
draw();

// Keep the saved count honest: another tab saving a deal updates this one.
window.addEventListener('storage', (e) => {
  if (e.key === 'dealbeacon-saved-v1') draw();
});
