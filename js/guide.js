// The guide works without WebGL. Restore the current stamps even on a Back navigation.
import { stampBook, nameAt } from './around.js';
import { store, readSpots } from './store.js';

function show(spots) {
  const { towns, count, full } = stampBook(spots);
  const total = document.querySelector('#progress');
  total.textContent = full ? total.dataset.complete : count + ' / ' + towns.length;
  for (const { town, found, total, done } of towns) {
    const entry = document.getElementById(town);
    entry.classList.toggle('stamped', done);
    entry.querySelector('.mark').textContent = (done ? '✓ ' : '') + found.length + ' / ' + total;
    entry.querySelector('.found').textContent = found.map(nameAt).join(' · ');
  }
}
show(store.spots);
addEventListener('pageshow', e => { if (e.persisted) show(readSpots()); });
addEventListener('storage', () => show(readSpots()));
for (const link of document.querySelectorAll('.passport .lang a')) {
  link.addEventListener('click', () => { link.hash = location.hash; });
}
