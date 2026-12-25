// Shows only the projects in the chosen area. Without this file every project is shown and the buttons stay hidden.
const buttons = [...document.querySelectorAll('[data-area]')];
const cards = [...document.querySelectorAll('[data-areas]')];
const count = document.querySelector('#count');

for (const button of buttons) {
  button.addEventListener('click', () => {
    const { area } = button.dataset;
    for (const other of buttons) other.setAttribute('aria-pressed', String(other === button));
    for (const card of cards) card.hidden = area !== 'all' && !card.dataset.areas.split(' ').includes(area);
    count.textContent = `${cards.filter((card) => !card.hidden).length} projects shown`;
  });
}
document.querySelector('.filters').hidden = false;
