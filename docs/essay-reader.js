/* Page view and private per-essay Cornell notes. No network calls. */
(() => {
  'use strict';
  const essay = document.querySelector('[data-essay-reader]');
  if (!essay) return;
  const rail = essay.parentElement.querySelector('.rail');
  const title = document.querySelector('.essay-hero h1')?.textContent.trim() || 'Many Beginnings';
  const slug = essay.dataset.essayReader;
  const noteKey = 'mb-cornell-v1:' + slug;
  const sectionHeading = el => el.matches('h2') ? el : el.matches('.essay-diagram,.self-check,.refs') ? el.querySelector('h2') : null;
  const pages = [];
  for (const el of [...essay.children]) {
    const heading = sectionHeading(el);
    if (!pages.length || heading) {
      pages.push({ title: heading?.textContent.trim() || 'Opening', anchor: heading || el, elements: [] });
    }
    pages[pages.length - 1].elements.push(el);
  }
  if (!pages.length) return;
  // Content-based keys keep notes with a section if a different section is added.
  const seen = new Map();
  pages.forEach((p, i) => {
    const base = i === 0 && p.title === 'Opening' ? 'opening' : p.title.toLowerCase();
    const occurrence = (seen.get(base) || 0) + 1;
    seen.set(base, occurrence);
    p.key = base + '|' + occurrence;
  });
  let saved = { sections: {}, summary: '' };
  let available = true;
  try {
    const raw = localStorage.getItem(noteKey);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed.sections === 'object' && parsed.sections !== null) {
        saved = { sections: parsed.sections, summary: typeof parsed.summary === 'string' ? parsed.summary : '' };
      }
    }
  } catch {
    available = false;
  }

  const toolbar = document.createElement('div');
  toolbar.className = 'essay-reader-tools';
  toolbar.innerHTML = '<div class="essay-reader-top"><fieldset><legend>Reading View</legend><button type="button" data-mode="scroll" aria-pressed="true">Scroll</button><button type="button" data-mode="pages" aria-pressed="false">Turn Pages</button></fieldset><button class="reader-open-notes" type="button" aria-controls="cornell-notes" aria-expanded="false">Click to Take Notes</button></div>';
  const navigation = () => {
    const nav = document.createElement('nav');
    nav.className = 'essay-page-nav';
    nav.setAttribute('aria-label', 'Essay Pages');
    nav.hidden = true;
    nav.innerHTML = '<button type="button" data-page-step="-1" aria-label="Previous page">← Previous</button><span class="essay-page-count"></span><button type="button" data-page-step="1" aria-label="Next page">Next →</button>';
    return nav;
  };
  const top = navigation();
  const bottom = navigation();
  const contents = document.createElement('label');
  contents.className = 'reader-page-menu';
  contents.hidden = true;
  contents.innerHTML = '<span>Go to Section</span><select aria-label="Go to Section"></select>';
  const pagePicker = contents.querySelector('select');
  pages.forEach((p, i) => pagePicker.append(new Option(i === 0 && essay.querySelector('.takeaways,.inbrief') ? p.title + ' and Highlights' : p.title, String(i))));
  const pageAnnounce = document.createElement('span');
  pageAnnounce.className = 'reader-sr';
  pageAnnounce.setAttribute('role', 'status');
  toolbar.append(top, contents, pageAnnounce);
  essay.prepend(toolbar);
  essay.append(bottom);
  if (pages.length < 2) toolbar.querySelector('fieldset').hidden = true;

  const notebook = document.createElement('details');
  notebook.className = 'cornell-notes';
  notebook.id = 'cornell-notes';
  notebook.innerHTML = '<summary>Your Notes</summary><div class="cornell-sheet"><p class="cornell-privacy">Notes stay in this browser. They are not sent to the site or synced across devices.</p><label for="cornell-section">Essay Section</label><select id="cornell-section"></select><div class="cornell-columns"><label>Cues and Questions<textarea id="cornell-cues" rows="4" maxlength="8000" placeholder="What should I come back to?"></textarea></label><label>Notes<textarea id="cornell-writing" rows="6" maxlength="16000" placeholder="Arguments, passages or questions in your own words"></textarea></label></div><button type="button" data-cornell-quote hidden>Add Selected Passage</button><label class="cornell-summary">Essay Summary<textarea id="cornell-summary" rows="4" maxlength="8000" placeholder="How would I explain the essay to someone else?"></textarea></label><div class="cornell-actions"><button type="button" data-cornell-save>Save Notes</button><button type="button" data-cornell-download>Download Notes</button></div><p class="cornell-status" role="status"></p></div>';
  const media = matchMedia('(min-width: 900px)');
  const positionNotebook = () => {
    if (media.matches && rail) rail.prepend(notebook);
    else toolbar.after(notebook);
  };
  positionNotebook();
  media.addEventListener?.('change', positionNotebook);

  const reveal = toolbar.querySelector('.reader-open-notes');
  const selector = notebook.querySelector('#cornell-section');
  const fields = {
    cues: notebook.querySelector('#cornell-cues'),
    notes: notebook.querySelector('#cornell-writing'),
    summary: notebook.querySelector('#cornell-summary'),
  };
  const status = notebook.querySelector('.cornell-status');
  const quoteButton = notebook.querySelector('[data-cornell-quote]');
  const privacyLine = notebook.querySelector('.cornell-privacy');
  pages.forEach((p, i) => selector.append(new Option(p.title, String(i))));

  let noteIdx = 0;
  let index = 0;
  let inPages = false;
  let selected = null;
  let saveTimer = 0;
  const safeValue = value => typeof value === 'string' ? value : '';
  const showStorageMessage = message => {
    status.textContent = message;
    if (!available) privacyLine.textContent = 'This browser is blocking storage. Download a copy of your notes before closing the page.';
  };
  if (!available) showStorageMessage('');
  function stage() {
    const p = pages[noteIdx];
    const current = { cues: fields.cues.value, notes: fields.notes.value };
    if (current.cues || current.notes) {
      saved.sections[p.key] = { title: p.title, ...current };
    } else {
      delete saved.sections[p.key];
    }
    saved.summary = fields.summary.value;
  }
  function persist(explicit = false) {
    clearTimeout(saveTimer);
    stage();
    try {
      if (Object.keys(saved.sections).length || saved.summary) localStorage.setItem(noteKey, JSON.stringify(saved));
      else localStorage.removeItem(noteKey);
      available = true;
      if (explicit) showStorageMessage('Notes saved in this browser.');
    } catch {
      available = false;
      showStorageMessage('Notes could not be saved. Download a copy to keep them.');
    }
  }
  function selectNote(i) {
    stage();
    noteIdx = i;
    selector.value = String(i);
    const old = saved.sections[pages[i].key] || {};
    fields.cues.value = safeValue(old.cues);
    fields.notes.value = safeValue(old.notes);
  }
  // Initialise without staging empty fields over the first saved section.
  fields.summary.value = saved.summary;
  fields.cues.value = safeValue(saved.sections[pages[0].key]?.cues);
  fields.notes.value = safeValue(saved.sections[pages[0].key]?.notes);
  selector.addEventListener('change', () => { selectNote(Number(selector.value)); });
  Object.values(fields).forEach(field => field.addEventListener('input', () => {
    stage();
    status.textContent = '';
    clearTimeout(saveTimer);
    saveTimer = setTimeout(persist, 250);
  }));
  window.addEventListener('pagehide', () => { if (saveTimer) persist(); });
  notebook.querySelector('[data-cornell-save]').addEventListener('click', () => persist(true));
  notebook.querySelector('[data-cornell-download]').addEventListener('click', () => {
    stage();
    const lines = [title, 'Reading Notes', location.origin + location.pathname, ''];
    const keys = new Set(pages.map(p => p.key));
    const ordered = pages.map(p => saved.sections[p.key]).filter(Boolean);
    for (const [key, entry] of Object.entries(saved.sections)) {
      if (!keys.has(key) && entry) ordered.push(entry);
    }
    ordered.forEach(n => lines.push(safeValue(n.title), 'Cues and Questions', safeValue(n.cues), '', 'Notes', safeValue(n.notes), ''));
    lines.push('Essay Summary', saved.summary, '');
    const link = document.createElement('a');
    const url = URL.createObjectURL(new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' }));
    link.href = url;
    link.download = 'many-beginnings-' + slug + '-notes.txt';
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
    showStorageMessage('Your notes file is ready.');
  });

  function pageFor(target) {
    if (!target) return -1;
    return pages.findIndex(p => p.elements.some(el => el === target || el.contains(target)));
  }
  function hashedTarget(hash = location.hash) {
    try { return hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null; }
    catch { return null; }
  }
  const jump = target => target.scrollIntoView({block: 'start', behavior: 'auto'});
  const focusPage = () => {
    const anchor = pages[index].anchor;
    if (!anchor.hasAttribute('tabindex')) anchor.tabIndex = -1;
    anchor.focus({ preventScroll: true });
    jump(anchor);
  };
  const quoteVisibility = () => { quoteButton.hidden = !selected; };
  const setActive = (i, navigate = false) => {
    index = Math.max(0, Math.min(i, pages.length - 1));
    pages.forEach((p, at) => p.elements.forEach(el => { el.hidden = inPages && index !== at; }));
    [top, bottom].forEach(nav => {
      nav.hidden = !inPages;
      nav.querySelector('.essay-page-count').textContent = String(index + 1) + ' / ' + pages.length;
      nav.querySelector('[data-page-step="-1"]').disabled = index === 0;
      nav.querySelector('[data-page-step="1"]').disabled = index === pages.length - 1;
    });
    contents.hidden = !inPages;
    pagePicker.value = String(index);
    if (inPages) {
      selectNote(index);
      pageAnnounce.textContent = 'Page ' + (index + 1) + ' of ' + pages.length + ': ' + pages[index].title;
    }
    if (navigate) focusPage();
  };
  const pageAtViewport = () => {
    const threshold = toolbar.getBoundingClientRect().bottom + 12;
    let best = 0;
    for (let i = 0; i < pages.length; i++) {
      if (pages[i].elements[0].getBoundingClientRect().top <= Math.max(145, threshold)) best = i;
      else break;
    }
    return best;
  };
  const controls = toolbar.querySelectorAll('button[data-mode]');
  controls.forEach(button => button.addEventListener('click', () => {
    const wantPages = button.dataset.mode === 'pages';
    if (wantPages === inPages) return;
    if (wantPages) {
      const inHash = pageFor(hashedTarget());
      index = inHash >= 0 ? inHash : pageAtViewport();
    }
    inPages = wantPages;
    controls.forEach(control => control.setAttribute('aria-pressed', String((control.dataset.mode === 'pages') === inPages)));
    setActive(index);
    if (!inPages) pageAnnounce.textContent = 'Scroll view.';
  }));
  pagePicker.addEventListener('change', () => setActive(Number(pagePicker.value), true));
  function step(delta) {
    if (!inPages || index + delta < 0 || index + delta >= pages.length) return;
    setActive(index + delta, true);
    if (document.documentElement.classList.contains('still') || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    for(const element of pages[index].elements) element.animate?.(
      [{opacity:.65,transform:'translateX('+ (delta*8) +'px)'},{opacity:1,transform:'none'}],
      {duration:170,easing:'ease-out'}
    );
  }
  [top, bottom].forEach(nav => {
    nav.querySelectorAll('[data-page-step]').forEach(button => button.addEventListener('click', () => step(Number(button.dataset.pageStep))));
    nav.addEventListener('keydown', event => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      step(event.key === 'ArrowLeft' ? -1 : 1);
    });
  });
  // Reveal cross-page anchors before the browser scrolls. Hashchange also covers Back and Forward.
  document.addEventListener('click', event => {
    if (!inPages || event.defaultPrevented || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const link = event.target.closest?.('a[href^="#"]');
    if (!link) return;
    const at = pageFor(hashedTarget(link.getAttribute('href')));
    if (at >= 0 && at !== index) setActive(at);
  });
  window.addEventListener('hashchange', () => {
    const target = hashedTarget();
    const at = pageFor(target);
    if (at >= 0 && inPages) {
      setActive(at);
      jump(target);
    }
  });
  window.addEventListener('beforeprint', () => {
    if (inPages) pages.forEach(p => p.elements.forEach(el => { el.hidden = false; }));
  });
  window.addEventListener('afterprint', () => { if (inPages) setActive(index); });

  notebook.addEventListener('toggle', () => reveal.setAttribute('aria-expanded', String(notebook.open)));
  reveal.addEventListener('click', () => {
    if (selected) selectNote(selected.at);
    else if (!inPages) selectNote(pageAtViewport());
    notebook.open = true;
    notebook.querySelector('summary').focus({preventScroll: true});
    jump(notebook);
  });
  document.addEventListener('selectionchange', () => {
    const s = getSelection();
    if (!s || s.isCollapsed) return; // Keep the selection when the reader taps a control.
    const at = pageFor(s.anchorNode);
    if (at < 0 || at !== pageFor(s.focusNode)) {
      selected = null;
    } else {
      const text = s.toString().replace(/\s+/g, ' ').trim();
      selected = text ? { at, text: text.slice(0, 1000) } : null;
    }
    quoteVisibility();
  });
  quoteButton.addEventListener('click', () => {
    if (!selected) return;
    selectNote(selected.at);
    fields.notes.value = (fields.notes.value + (fields.notes.value ? '\n\n' : '') + '“' + selected.text + '”\n').slice(0, fields.notes.maxLength);
    selected = null;
    quoteVisibility();
    persist(true);
    fields.notes.focus();
  });
})();
