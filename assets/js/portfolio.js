(() => {
  const filters = document.querySelector('.filters');
  if (filters) {
    const cards = [...document.querySelectorAll('.card[data-category]')];
    const buttons = [...filters.querySelectorAll('button[data-filter]')];
    const state = {category: 'all', context: 'all'};
    const update = () => {
      let count = 0;
      cards.forEach(card => {
        card.hidden = !Object.keys(state).every(key => state[key] === 'all' || card.dataset[key] === state[key]);
        if (!card.hidden) count++;
      });
      buttons.forEach(button => button.setAttribute('aria-pressed', String(state[button.dataset.filter] === button.dataset.value)));
      document.querySelector('#project-count').textContent = document.documentElement.lang === 'fr' ? `${count} projet(s) sur ${cards.length}` : `${count} of ${cards.length} projects`;
      document.querySelector('#no-projects').hidden = count !== 0;
    };
    buttons.forEach(button => button.addEventListener('click', () => { state[button.dataset.filter] = button.dataset.value; update(); }));
    filters.hidden = false;
    update();
  }
  const dialog = document.querySelector('#lightbox');
  if (dialog && typeof dialog.showModal === 'function') {
    let opener;
    document.querySelectorAll('.gallery-link').forEach(link => link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault(); opener = link;
      const img = dialog.querySelector('img');
      img.src = link.href; img.alt = link.querySelector('img').alt;
      dialog.querySelector('#lightbox-caption').textContent = link.dataset.caption || img.alt;
      dialog.showModal();
    }));
    dialog.querySelector('button').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
    dialog.addEventListener('close', () => { if (opener) opener.focus(); });
  }
})();

// Remember an explicit language choice. Explicit page URLs remain authoritative.
(() => {
  const key = 'portfolio-language';
  try {
    document.querySelectorAll('[data-language]').forEach(link => link.addEventListener('click', () => localStorage.setItem(key, link.dataset.language)));
    const nav = performance.getEntriesByType('navigation')[0];
    if (location.pathname === '/' && !location.hash && !document.referrer && nav?.type === 'navigate' && localStorage.getItem(key) === 'fr') {
      location.replace('/fr/');
    }
  } catch (_) { /* Language links still work without storage. */ }
})();
