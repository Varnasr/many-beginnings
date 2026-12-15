// The gallery shows seven essays a day. Every essay with artwork is in the pool,
// put in a fixed shuffled order (FNV-1a hash of the slug), and day d shows
// places 7d to 7d+6 of that order, so the whole pool comes round in turn.
// docs/home-gallery.js repeats the same calculation in the browser, so the
// picks change at midnight India time without a new deploy; the static HTML
// carries the build day's picks for readers without JavaScript.
const GALLERY_SIZE = 7;
const hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return h; };
const galleryOrder = slugs => slugs.slice().sort((a,b) => hash(a) - hash(b) || (a < b ? -1 : 1));
const indiaDay = now => Math.floor((now + 19800000) / 864e5);
const dailyPicks = (order, day) => Array.from({length: Math.min(GALLERY_SIZE, order.length)}, (_, k) => order[(day * GALLERY_SIZE + k) % order.length]);

module.exports = Object.assign(function renderGallery({e, A, artwork, link, fgroup, titleText}) {
  const pending = new Set(Object.keys(artwork.pending || {})); // placeholder plates stay out of the gallery until the real picture arrives
  const order = galleryOrder(Object.keys(A).filter(slug => artwork.essays[slug] && !pending.has(slug)));
  const gallerySlugs = dailyPicks(order, indiaDay(Date.now()));
  const pool = order.map(slug => [slug, A[slug].title, A[slug].deck || '', titleText(fgroup(slug)), artwork.essays[slug]]);
  const items = gallerySlugs.map(slug => {
    const essay = A[slug];
    const art = artwork.essays[slug];
    if (!essay || !art) throw Error('Missing homepage gallery entry: ' + slug);
    return {url:link(slug), title:essay.title, deck:essay.deck, subject:titleText(fgroup(slug)), art};
  });
  const first = items[0];
  const image = ([file,alt,width,height], featured) =>
    '<img src="/'+e(file)+'" alt="'+(featured ? e(alt) : '')+'" width="'+width+'" height="'+height+'" decoding="async"'+(featured ? ' fetchpriority="high"' : ' loading="lazy"')+'>';
  const frames = items.map((item,i) => '<button type="button" data-object="'+i+'" aria-label="Show '+e(item.title)+'" aria-pressed="'+(i===0)+'" title="'+e(item.title)+'" class="film-frame">'+image(item.art,false)+'</button>').join('');
  return '<div class="gallery-entrance"><section class="gallery-mast container" aria-labelledby="site-title"><div class="gallery-name"><h1 id="site-title">Many <em>Beginnings</em></h1><p class="gallery-subtitle"><em>Many Roots</em></p><p class="gallery-description">A notebook on history, religion and philosophy.</p></div><div class="gallery-links"><nav class="paper-tabs" aria-label="Start reading"><a href="#notebook" aria-label="Browse Subjects"><span class="gallery-label-wide">Browse Subjects</span><span class="gallery-label-compact" aria-hidden="true">Subjects</span></a><a href="/traditions/" aria-label="Browse by Tradition"><span class="gallery-label-wide">Browse by Tradition</span><span class="gallery-label-compact" aria-hidden="true">Traditions</span></a><a href="#about-the-notebook" aria-label="About the Notebook"><span class="gallery-label-wide">About the Notebook</span><span class="gallery-label-compact" aria-hidden="true">About</span></a></nav></div></section>'
    +'<section class="exhibit container" aria-label="Browse essays by illustration" data-object-gallery><a class="object-picture" href="'+e(first.url)+'" aria-label="'+e(first.title)+'">'+image(first.art,true)+'</a><div class="object-caption"><p class="object-subject">'+e(first.subject)+'</p><h2 class="object-title"><a href="'+e(first.url)+'">'+e(first.title)+'</a></h2><p class="object-deck">'+e(first.deck||'')+'</p><a href="'+e(first.url)+'" class="object-read">Read the Essay <span aria-hidden="true">›</span></a><div class="object-controls" hidden><button type="button" data-step="-1" aria-label="Previous illustration">‹</button><span class="object-position" aria-hidden="true">1 / '+items.length+'</span><button type="button" data-step="1" aria-label="Next illustration">›</button></div></div><div class="filmstrip" role="group" aria-label="Choose an illustration" hidden>'+frames+'</div><span class="sr object-status" role="status" aria-live="polite"></span><script type="application/json">'+JSON.stringify(items).replace(/</g,'\\u003c')+'</script><script type="application/json" data-gallery-pool>'+JSON.stringify(pool).replace(/</g,'\\u003c')+'</script></section></div>';
}, {hash, galleryOrder, dailyPicks, indiaDay});
