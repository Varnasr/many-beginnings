"use strict";
(() => {
  const options = [...document.querySelectorAll('[data-map-choice]')];
  const threads = [...document.querySelectorAll('[data-map-thread]')];
  if (!options.length || !threads.length) return;
  const known = new Set(threads.map(el => el.id));
  function show(id) {
    for (const panel of threads) panel.hidden = panel.id !== id;
    for (const option of options) {
      if (option.dataset.mapChoice === id) option.setAttribute('aria-current', 'location');
      else option.removeAttribute('aria-current');
    }
  }
  function fromUrl() {
    const id = location.hash.slice(1);
    if (known.has(id)) show(id);
    else if (!id) show(threads[0].id);
  }
  show(known.has(location.hash.slice(1)) ? location.hash.slice(1) : threads[0].id);
  window.addEventListener('hashchange', fromUrl);
  for (const option of options) option.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const id = option.dataset.mapChoice;
    show(id);
    document.getElementById(id + '-heading').focus({preventScroll:true});
  });
  if (known.has(location.hash.slice(1))) requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView());
  const network = document.getElementById('essay-network');
  const spotlight = network?.querySelector('[data-map-focus]');
  if (spotlight) {
    const chart = network.querySelector('.net');
    const nodes = [...chart.querySelectorAll('.net-nodes a')];
    const lines = [...chart.querySelectorAll('.net-edges line')];
    const legend = [...network.querySelectorAll('.net-legend li')];
    spotlight.closest('label').hidden = false;
    spotlight.addEventListener('change', () => {
      const key = spotlight.value;
      const shown = new Set(nodes.filter(point=>!key || point.classList.contains(key)).map(point=>point.dataset.s));
      chart.classList.toggle('subject-spotlight', Boolean(key));
      for (const point of nodes) {
        const dim = !shown.has(point.dataset.s);
        point.classList.toggle('subject-outside', dim);
        if (dim) {
          point.setAttribute('tabindex','-1');
          point.setAttribute('aria-hidden','true');
        } else {
          point.removeAttribute('tabindex');
          point.removeAttribute('aria-hidden');
        }
      }
      for (const line of lines) line.classList.toggle('subject-outside', !shown.has(line.dataset.a) || !shown.has(line.dataset.b));
      for (const item of legend) item.classList.toggle('subject-outside', Boolean(key) && !item.classList.contains(key));
      chart.dispatchEvent(new Event('relayout-labels'));
    });
  }
  function openNetworkLink() {
    if (network && location.hash === '#essay-network') network.open = true;
  }
  openNetworkLink();
  window.addEventListener('hashchange', openNetworkLink);
})();
