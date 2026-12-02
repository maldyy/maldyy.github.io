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
      document.querySelector('#project-count').textContent = `${count} of ${cards.length} projects`;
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
