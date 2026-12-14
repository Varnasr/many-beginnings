'use strict';
const enc=encodeURIComponent;
const {whatsappFor}=require('./essay-sharing.cjs');
function share({essay,url,where,e}) {
 const u=enc(url),t=enc(essay.title);
 return '<nav class="essay-sharing essay-sharing-'+where+'" aria-label="Share this essay '+(where==='top'?'at the start':'at the end')+'"><span>Share</span><a target="_blank" rel="noopener noreferrer" href="'+whatsappFor({essay,url})+'">WhatsApp</a><a target="_blank" rel="noopener noreferrer" href="https://www.linkedin.com/sharing/share-offsite/?url='+u+'">LinkedIn</a><a target="_blank" rel="noopener noreferrer" href="https://twitter.com/intent/tweet?text='+t+'&amp;url='+u+'">X</a><button type="button" data-essay-copy="'+e(url)+'" hidden>Copy link</button><span class="reader-sr" role="status"></span></nav>';
}
function reaction({essay,url,e,applause}) {
 return '<section class="essay-finish" id="essay-finish" aria-label="Respond to this essay">'+applause+'<div class="essay-rating" data-essay-rating hidden><div class="rating-label" id="rating-label">Rate this essay</div><div class="rating-actions" role="group" aria-labelledby="rating-label">'+[1,2,3,4,5].map(n=>'<button type="button" data-rate="'+n+'" aria-pressed="false" aria-label="'+n+' '+(n===1?'star':'stars')+'"><span aria-hidden="true">★</span></button>').join('')+'<button class="rating-clear" type="button" data-rating-clear hidden>Clear rating</button></div><p data-rating-total></p><p data-rating-status class="reader-sr" role="status"></p></div>'+share({essay,url,e,where:'end'})+'<details class="personal-highlights" id="personal-highlights" data-personal-highlights hidden><summary>Your highlights <span data-highlight-count></span></summary><p>Select a passage in the essay to highlight it. Highlights are saved in this browser only.</p><ol data-highlight-list></ol><p class="reader-sr" data-highlight-status role="status"></p></details></section>';
}
module.exports={share,reaction};
