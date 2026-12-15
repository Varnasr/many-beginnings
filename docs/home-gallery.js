"use strict";
(() => {
  const gallery = document.querySelector('[data-object-gallery]');
  if (!gallery) return;
  let items = JSON.parse(gallery.querySelector('script[type="application/json"]').textContent);
  const strip = gallery.querySelector('.filmstrip');
  const controls = gallery.querySelector('.object-controls');
  const frames = Array.from(strip.querySelectorAll('button'));
  const pictureLink = gallery.querySelector('.object-picture');
  const image = pictureLink.querySelector('img');
  const titleLink = gallery.querySelector('.object-title a');
  const readLink = gallery.querySelector('.object-read');
  const subject = gallery.querySelector('.object-subject');
  const deck = gallery.querySelector('.object-deck');
  const position = gallery.querySelector('.object-position');
  const status = gallery.querySelector('.object-status');
  const base = new URL('./', document.baseURI);
  const local = path => new URL(path.replace(/^\//, ''), base).href;
  let selected = 0;
  function select(index) {
    selected = (index + items.length) % items.length;
    const item = items[selected];
    const [path, alt, width, height] = item.art;
    image.src = local(path);
    image.alt = alt;
    image.width = width;
    image.height = height;
    pictureLink.href = titleLink.href = readLink.href = local(item.url);
    pictureLink.setAttribute('aria-label', item.title);
    titleLink.textContent = item.title;
    subject.textContent = item.subject;
    deck.textContent = item.deck || '';
    position.textContent = (selected + 1) + ' / ' + items.length;
    status.textContent = item.title + ', ' + (selected + 1) + ' of ' + items.length;
    frames.forEach((button,i) => button.setAttribute('aria-pressed', String(i === selected)));
    const frame = frames[selected].getBoundingClientRect();
    const bounds = strip.getBoundingClientRect();
    if (frame.left < bounds.left) strip.scrollLeft += frame.left - bounds.left;
    if (frame.right > bounds.right) strip.scrollLeft += frame.right - bounds.right;
  }
  // Today's seven, worked out the same way as home-gallery.cjs, so the gallery
  // changes at midnight India time without a new deploy and every reader sees
  // the same seven that day. The static HTML keeps the build day's seven.
  const poolData = gallery.querySelector('script[data-gallery-pool]');
  if (poolData) {
    const pool = JSON.parse(poolData.textContent);
    const day = Math.floor((Date.now() + 19800000) / 864e5);
    const n = Math.min(frames.length, pool.length);
    const today = Array.from({length: n}, (_, k) => pool[(day * frames.length + k) % pool.length])
      .map(([slug, title, deck, subjectName, art]) => ({url: '/essays/' + slug + '/', title, deck, subject: subjectName, art}));
    if (today.length === frames.length && today.some((item, i) => item.url !== items[i].url)) {
      items = today;
      frames.forEach((button, i) => {
        const [path, , width, height] = items[i].art;
        const thumb = button.querySelector('img');
        thumb.src = local(path);
        thumb.width = width;
        thumb.height = height;
        button.title = items[i].title;
        button.setAttribute('aria-label', 'Show ' + items[i].title);
      });
      select(0);
    }
  }
  frames.forEach((frame,i) => frame.addEventListener('click', () => select(i)));
  controls.querySelectorAll('[data-step]').forEach(button =>
    button.addEventListener('click', () => select(selected + Number(button.dataset.step))));
  strip.addEventListener('keydown', event => {
    const i = frames.indexOf(event.target);
    if (i < 0) return;
    const destination = {ArrowLeft:i-1, ArrowRight:i+1, Home:0, End:items.length-1}[event.key];
    if (destination === undefined) return;
    event.preventDefault();
    select(destination);
    frames[selected].focus({preventScroll:true});
  });
  controls.hidden = strip.hidden = false;
})();

// The subject tabs scroll sideways on a phone. Show an arrow at each end that
// still has tabs past it, so the row reads as something to swipe.
(() => {
  const nav = document.querySelector('.notebook-index > header nav.paper-tabs');
  if (!nav) return;
  const wrap = document.createElement('div');
  wrap.className = 'tab-scroll';
  nav.before(wrap);
  wrap.append(nav);
  const smooth = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
  const arrow = (cls, label, step) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'tab-arrow ' + cls;
    const chip = document.createElement('span');
    chip.textContent = label;
    b.append(chip);
    b.tabIndex = -1;                       // the links themselves are reachable by keyboard
    b.setAttribute('aria-hidden', 'true');
    b.addEventListener('click', () => nav.scrollBy({left: step * nav.clientWidth * 0.8, behavior: smooth}));
    wrap.append(b);
    return b;
  };
  const prev = arrow('tab-prev', '\u2039', -1);
  const next = arrow('tab-next', '\u203A', 1);
  const update = () => {
    const end = nav.scrollWidth - nav.clientWidth;
    prev.hidden = nav.scrollLeft <= 1;
    next.hidden = end <= 1 || nav.scrollLeft >= end - 1;
  };
  nav.addEventListener('scroll', update, {passive: true});
  // The row's width settles only once the fonts load, so watch the tabs themselves.
  if ('ResizeObserver' in window) {
    const watch = new ResizeObserver(update);
    [nav, ...nav.children].forEach(el => watch.observe(el));
  } else addEventListener('resize', update);
  if (document.fonts) document.fonts.ready.then(update);
  update();
})();
