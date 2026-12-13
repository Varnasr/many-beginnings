'use strict';
const {model}=require('./unified-map-data.cjs');

function render({e,link,E,groups,trails}) {
 const {articles,routes,annotations,connections,relationTypes,legacy}=model({E,groups});
 const routeByArticle=new Map(E.map(x=>[x.slug,[]]));
 routes.forEach(r=>r.stops.forEach(s=>routeByArticle.get(s).push(r)));
 const connectionsFor=new Map(E.map(x=>[x.slug,[]]));
 connections.forEach(c=>{connectionsFor.get(c[1]).push(c);connectionsFor.get(c[2]).push(c)});
 const stepCount=n=>n===1?'1 essay':n+' essays';
 const routeLink=r=>'<a href="#'+r.id+'" data-line-link data-view="'+r.view+'">'+e(r.title)+'</a>';
 const essayLink=slug=>'<a href="'+link(slug)+'">'+e(articles.get(slug).title)+'</a>';
 const stops=(slugs,route)=>'<ol class="atlas-rail">'+slugs.map(slug=>{
   const article=articles.get(slug);
   const aliases=[article.title,article.short||'',article.searchTerms||'',route.title].join(' ');
   const transfer=connectionsFor.get(slug).length>0||routeByArticle.get(slug).filter(r=>r.view===route.view).length>1;
   return '<li class="atlas-stop'+(transfer?' atlas-junction':'')+'" data-stop data-terms="'+e(aliases)+'"><a href="#stop-'+slug+'" data-stop-link="'+slug+'"><span class="atlas-ring" aria-hidden="true"></span><span>'+e(article.title)+'</span>'+(transfer?'<span class="atlas-visually-hidden">, with connections</span>':'')+'</a></li>';
 }).join('')+'</ol>';
 const routeHtml=(r,i)=>{
   const first=r.stops.slice(0,4),rest=r.stops.slice(4);
   return '<section class="atlas-line atlas-colour-'+(i%6)+'" id="'+r.id+'" data-line="'+r.id+'" data-view="'+r.view+'" aria-labelledby="title-'+r.id+'"><header><div><h3 id="title-'+r.id+'" tabindex="-1">'+e(r.title)+'</h3><span class="atlas-badge">'+stepCount(r.stops.length)+'</span></div><p>'+e(r.intro)+'</p></header><div class="atlas-band-essays">'+stops(first,r)+(rest.length?'<details class="atlas-more" data-extra><summary>Show '+rest.length+' more '+(rest.length===1?'essay':'essays')+'</summary>'+stops(rest,r)+'</details>':'')+'</div></section>';
 };
 const cards=routes.map(routeHtml).join('');
 const sources=connections.map(([id,a,b,type,note,source,href])=>'<li id="connection-'+id+'" data-connection="'+id+'"><span class="atlas-type" data-kind="'+type+'">'+relationTypes[type][0]+'</span><h4>'+essayLink(a)+' <span aria-hidden="true">↔</span> '+essayLink(b)+'</h4><p>'+e(note)+'</p><p class="atlas-source">Source: <a href="'+e(href)+'">'+e(source)+'</a></p></li>').join('');
 const stopNotes=E.map(x=>{
   const list=annotations.get(x.slug)||[];
   const junctions=connectionsFor.get(x.slug);
   const related=[...new Set(x.links||[])].filter(y=>articles.has(y)&&y!==x.slug);
   const trailsFor=trails.filter(t=>t[2].includes(x.slug));
   const knownSource=x.sources?.find(a=>/^https:\/\//.test(a[1]||''));
   return '<details id="stop-'+x.slug+'" data-stop-record="'+x.slug+'"><summary>'+e(x.title)+'</summary><div data-stop-content><p>'+e(x.deck||'')+'</p><p><a class="atlas-read" href="'+link(x.slug)+'">Read the essay <span aria-hidden="true">→</span></a></p>'+
   (list.length?'<div class="atlas-notes">'+list.map(n=>'<div><h4>'+e(n.label)+'</h4><p>'+e(n.note)+'</p><p class="atlas-source">Source: <a href="'+e(n.href)+'">'+e(n.source)+'</a></p></div>').join('')+'</div>':'')+
   (!list.length&&knownSource?'<p class="atlas-source">Source from the essay: <a href="'+e(knownSource[1])+'">'+e(knownSource[0])+'</a></p>':'')+
   (junctions.length?'<h4>Connections and Evidence</h4><ul class="atlas-links">'+junctions.map(([id,a,b,type])=>'<li><a href="#connection-'+id+'" data-connection-link><span class="atlas-type" data-kind="'+type+'">'+relationTypes[type][0]+'</span> '+e(articles.get(a===x.slug?b:a).title)+'</a></li>').join('')+'</ul>':'')+
   (routeByArticle.get(x.slug).length?'<h4>Also Listed Under</h4><ul class="atlas-links">'+routeByArticle.get(x.slug).map(r=>'<li>'+routeLink(r)+'</li>').join('')+'</ul>':'')+
   (trailsFor.length?'<p>In '+trailsFor.map(t=>'<a href="#reading-routes">'+e(t[0])+'</a>').join(', ')+'</p>':'')+
   (related.length?'<h4>Continue Reading</h4><ul class="atlas-links">'+related.map(slug=>'<li>'+essayLink(slug)+'</li>').join('')+'</ul>':'')+
   '</div></details>';
 }).join('');
 return '<section class="atlas" id="essay-network" aria-labelledby="atlas-heading"><header class="atlas-intro"><h2 id="atlas-heading">Schools and Questions</h2><p>Select an essay to see its sources and how it connects to other readings. Grouping essays together does not imply historical descent.</p></header>'+
   '<span class="atlas-legacy" id="start-with-a-question"></span><div class="atlas-tools" data-atlas-tools hidden><fieldset><legend>View the map</legend><div class="atlas-toggle"><label><input name="atlas-view" type="radio" value="school" checked> <span>By School</span></label><label><input name="atlas-view" type="radio" value="question"> <span>By Question</span></label></div></fieldset><div class="atlas-filter"><label for="atlas-search">Find an essay</label><input id="atlas-search" type="search" placeholder="Try Nāgārjuna or land" autocomplete="off"></div><div class="atlas-zoom" role="group" aria-label="Map zoom"><button type="button" data-atlas-zoom="less" aria-label="Zoom out">−</button><output data-atlas-zoom-value>100%</output><button type="button" data-atlas-zoom="more" aria-label="Zoom in">+</button></div></div>'+
   '<noscript><nav class="atlas-fallback" aria-label="Map views"><a href="#school-nyaya">By School</a><a href="#what-counts-as-evidence">By Question</a><a href="#compact-map-heading">All Essays</a></nav></noscript>'+
   '<p class="atlas-status" data-atlas-status role="status"></p>'+
   '<div class="atlas-sheet"><div class="atlas-sheet-key" aria-hidden="true"><span data-atlas-column>Philosophical Schools</span><span>Essays and Connections</span></div><div class="atlas-grid" data-atlas-grid>'+cards+'</div></div>'+
   '<p data-atlas-empty hidden>No matching essays in this view. Clear the search or switch views.</p>'+
   '<section class="atlas-connections" id="map-connections" aria-labelledby="atlas-connections-heading"><h3 id="atlas-connections-heading">Connections and Their Sources</h3><ul class="atlas-legend">'+Object.entries(relationTypes).map(([type,[label,description]])=>'<li><span class="atlas-type" data-kind="'+type+'">'+label+'</span><span>'+e(description)+'</span></li>').join('')+'</ul><details><summary>Read the connections and their sources</summary><ul>'+sources+'</ul></details>'+Object.entries(legacy).map(([old,id])=>'<span class="atlas-legacy" id="'+old+'" data-jump-to="connection-'+id+'"></span>').join('')+'</section>'+
   require('./knowledge-atlas.cjs').render({e,link,E})+
   '<section class="atlas-index compact-map" aria-labelledby="compact-map-heading"><h3 id="compact-map-heading">All '+E.length+' Essays</h3><details data-atlas-directory><summary>Browse the full list of '+E.length+' essays</summary>'+stopNotes+'</details></section>'+
   '<dialog class="atlas-drawer" data-atlas-dialog aria-labelledby="atlas-dialog-title"><form method="dialog"><button type="submit">Close<span class="atlas-visually-hidden"> essay details</span></button></form><h3 id="atlas-dialog-title"></h3><div data-dialog-content></div></dialog>'+
   '</section>';
}
module.exports={render};
