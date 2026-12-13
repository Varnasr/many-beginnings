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
  for (const line of document.querySelectorAll('.metro-line h3 a')) {
    line.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const id = line.hash.slice(1);
      if (!known.has(id)) return;
      show(id);
      document.getElementById(id + '-heading').focus({preventScroll:true});
    });
  }
  if (known.has(location.hash.slice(1))) requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView());
  const network = document.getElementById('essay-network');
  const transfers = document.querySelector('.metro-transfer-guide');
  function openLinkedDetails() {
    if (network && location.hash === '#essay-network') network.open = true;
    if (transfers && /^#change-[a-z-]+$/.test(location.hash)) transfers.open = true;
  }
  openLinkedDetails();
  window.addEventListener('hashchange', openLinkedDetails);
  for (const transfer of document.querySelectorAll('.metro-cross a')) {
    transfer.addEventListener('click', () => { if (transfers) transfers.open = true; });
  }
  const spotlight = network?.querySelector('[data-map-focus]');
  if (spotlight) {
    const chart = network.querySelector('.net');
    const nodes = [...chart.querySelectorAll('.net-nodes a')];
    const lines = [...chart.querySelectorAll('.net-edges line')];
    const legend = [...network.querySelectorAll('.net-legend li')];
    network.querySelector('.map-controls').hidden = false;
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
  const viewport = network?.querySelector('[data-net]');
  if (viewport) {
    const zoomIn = network.querySelector('[data-map-zoom="in"]');
    const zoomOut = network.querySelector('[data-map-zoom="out"]');
    const fit = network.querySelector('[data-map-zoom="fit"]');
    const steps = [1, 1.5, 2.25, 3, 4];
    let step = 0;
    function zoom(next) {
      const chart = viewport.querySelector('.net');
      const before = chart.getBoundingClientRect();
      const x = (viewport.scrollLeft + viewport.clientWidth/2) / before.width;
      const y = (viewport.scrollTop + viewport.clientHeight/2) / before.height;
      step = Math.max(0, Math.min(next, steps.length-1));
      viewport.classList.toggle('is-zoomed', step > 0);
      viewport.style.setProperty('--network-width', steps[step]*100 + '%');
      const after = chart.getBoundingClientRect();
      if (step) {
        viewport.scrollLeft = x*after.width - viewport.clientWidth/2;
        viewport.scrollTop = y*after.height - viewport.clientHeight/2;
      } else {
        viewport.scrollLeft = 0;
        viewport.scrollTop = 0;
      }
      zoomOut.disabled = step === 0;
      zoomIn.disabled = step === steps.length - 1;
    }
    zoomOut.disabled = true;
    zoomIn.addEventListener('click', () => zoom(step + 1));
    zoomOut.addEventListener('click', () => zoom(step - 1));
    fit.addEventListener('click', () => zoom(0));
    viewport.tabIndex = 0;
  }
})();
