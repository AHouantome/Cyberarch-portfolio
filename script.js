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

// Highlight the section currently visible beneath the sticky navigation.
(() => {
  const header = document.querySelector('.site-header');
  if (!header) return;
  const entries = Array.from(header.querySelectorAll('nav a[href^="#"]'))
    .map(link => ({ link, section: document.getElementById(link.hash.slice(1)) }))
    .filter(entry => entry.section);
  if (!entries.length) return;
  let pending = false;
  let current = null;
  const measureHeader = () => {
    document.documentElement.style.setProperty('--header-height', Math.ceil(header.getBoundingClientRect().height) + 'px');
  };
  const highlight = (active) => {
    if (current === active) return;
    current = active;
    entries.forEach(({link,section}) => {
      if (section === active) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
  };
  const update = () => {
    pending = false;
    const headerBottom = header.getBoundingClientRect().bottom;
    const marker = Math.min(window.innerHeight - 50, headerBottom + 75);
    const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3;
    let active = null;
    for (const {section} of entries) {
      if (section.getBoundingClientRect().top <= marker) active = section;
    }
    if (atBottom) active = entries[entries.length - 1].section;
    highlight(active);
  };
  const schedule = () => {
    if (!pending) {
      pending = true;
      window.requestAnimationFrame(update);
    }
  };
  const resize = () => { measureHeader(); schedule(); };
  if ('ResizeObserver' in window) new ResizeObserver(resize).observe(header);
  window.addEventListener('scroll',schedule,{passive:true});
  window.addEventListener('resize',resize,{passive:true});
  window.addEventListener('hashchange',schedule);
  window.addEventListener('load',resize,{once:true});
  resize();
})();
