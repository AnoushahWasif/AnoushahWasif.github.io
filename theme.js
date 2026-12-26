// The page starts light. The button switches to dark and remembers it. Loaded in the head, so a dark page doesn't flash white.
const root = document.documentElement;
const storage = {
  get: () => { try { return localStorage.getItem('theme'); } catch { return null; } },
  set: (theme) => { try { localStorage.setItem('theme', theme); } catch { /* private window: the choice lasts for this page */ } },
};
if (storage.get() === 'dark') root.dataset.theme = 'dark';

addEventListener('DOMContentLoaded', () => {
  const button = document.querySelector('.theme');
  const show = () => {
    const dark = root.dataset.theme === 'dark';
    button.textContent = dark ? 'Light' : 'Dark';
    button.setAttribute('aria-label', dark ? 'Switch to light colours' : 'Switch to dark colours');
  };
  button.addEventListener('click', () => {
    const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = theme;
    storage.set(theme);
    show();
  });
  show();
  button.hidden = false;
});
