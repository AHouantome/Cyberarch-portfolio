// Project filtering is progressive enhancement: all projects remain visible if JS is disabled.
(() => {
  const controls = document.querySelector('.filters');
  const buttons = Array.from(document.querySelectorAll('.filter'));
  const cards = Array.from(document.querySelectorAll('.project'));
  const status = document.querySelector('#filter-status');
  if (controls && buttons.length && cards.length) {
    controls.hidden = false;
    buttons.forEach(button => button.addEventListener('click', () => {
      const category = button.dataset.filter;
      buttons.forEach(item => {
        const active = item === button;
        item.classList.toggle('active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      let count = 0;
      cards.forEach(card => {
        card.hidden = category !== 'all' && card.dataset.category !== category;
        if (!card.hidden) count += 1;
      });
      if (status) status.textContent = count + (count === 1 ? ' project shown.' : ' projects shown.');
    }));
  }
  const photo = document.querySelector('.profile-photo');
  if (photo) {
    const hidePhoto = () => { photo.hidden = true; };
    photo.addEventListener('error', hidePhoto);
    if (photo.complete && !photo.naturalWidth) hidePhoto();
  }
})();
