"use strict";
(() => {
  const gallery = document.querySelector('[data-object-gallery]');
  if (!gallery) return;
  const items = JSON.parse(gallery.querySelector('script[type="application/json"]').textContent);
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
