const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let wish=new Set(JSON.parse(localStorage.getItem('tp-wish')||'[]'));
function saveWish(){localStorage.setItem('tp-wish',JSON.stringify([...wish]));let c=$('#wishCount');if(c)c.textContent=wish.size}
function confetti(x,y){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;['🎉','✨','💖','🌈'].forEach((e,i)=>{let s=document.createElement('span');s.className='confetti';s.textContent=e;s.style.left=(x+i*16-24)+'px';s.style.top=y+'px';document.body.appendChild(s);setTimeout(()=>s.remove(),1050)})}
function paintHearts(){$$('.heart').forEach(b=>{let on=wish.has(b.dataset.id);b.classList.toggle('on',on);b.textContent=on?'♥':'♡'})}
document.addEventListener('click',e=>{let b=e.target.closest('.heart');if(!b)return;e.preventDefault();let id=b.dataset.id;
 if(wish.has(id))wish.delete(id);else{wish.add(id);confetti(e.clientX,e.clientY)}saveWish();paintHearts()});
saveWish();paintHearts();
let recent=JSON.parse(localStorage.getItem('tp-recent')||'[]');
function markRecent(v){recent=[v,...recent.filter(x=>x!==v)].slice(0,8);localStorage.setItem('tp-recent',JSON.stringify(recent))}
$$('[data-view]').forEach(a=>a.addEventListener('click',()=>markRecent(a.dataset.view)));
function apply(){let q=($('#q')?.value||'').toLowerCase(),cat=$('#fcat')?.value||'',max=parseFloat($('#fprice')?.value||'1e9'),sort=$('#sort')?.value||'new',n=0;
 let cards=$$('#grid .card');cards.forEach(c=>{let ok=(!q||c.dataset.search.includes(q))&&(!cat||c.dataset.cat===cat)&&(parseFloat(c.dataset.price||'0')<=max);c.style.display=ok?'':'none';if(ok)n++});
 let g=$('#grid');if(g){cards.sort((a,b)=>sort==='low'?a.dataset.price-b.dataset.price:sort==='high'?b.dataset.price-a.dataset.price:sort==='score'?((b.dataset.deal||0)-(a.dataset.deal||0)):sort==='deal'?(b.dataset.off-a.dataset.off):b.dataset.date.localeCompare(a.dataset.date)).forEach(c=>g.appendChild(c))}
 let r=$('#resultCount');if(r)r.textContent=n+' verified finds'}
['q','fcat','fprice','sort'].forEach(id=>{let e=document.getElementById(id);if(e)e.addEventListener('input',()=>{if(location.hash.startsWith('#/product/'))history.pushState(null,'',location.pathname+location.search),route();apply()})});
$$('.chip[data-cat]').forEach(ch=>ch.onclick=()=>{$$('.chip[data-cat]').forEach(x=>x.classList.remove('on'));ch.classList.add('on');let f=$('#fcat');if(f){f.value=ch.dataset.cat;apply()}document.getElementById('shop')?.scrollIntoView({behavior:'smooth'})});
const BYSLUG={};(window.TP_PRODUCTS||[]).forEach(p=>BYSLUG[p.slug]=p);
const money=p=>p.price==null?'See seller':p.cur+Number(p.price).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
const buyUrl=p=>/^https?:\/\//.test(p.url||'')?p.url+(p.url.includes('?')?'&':'?')+'utm_source=trendiplace&utm_medium=organic&utm_campaign='+p.slug:'#';
const imgHtml=p=>p.img?`<img src="${esc(p.img)}" alt="${esc(p.name)} product preview" loading="lazy" onerror="this.parentNode.innerHTML='<div class=noimg><b>TP</b>Preview at seller</div>'">`
 :`<div class="noimg" aria-label="No preview image yet"><b>TP</b><span>${esc(p.cat)}</span><small>Preview at seller →</small></div>`;
$$('.quick').forEach(b=>b.onclick=()=>{let card=b.closest('.card'),tpl=card.querySelector('.qv'),d=$('#quickView');
 if(tpl){$('#qvBody').innerHTML=tpl.innerHTML}
 else{let p=BYSLUG[card.querySelector('.heart')?.dataset.id];if(!p)return;
  $('#qvBody').innerHTML=`<h2>${esc(p.name)}</h2>${imgHtml(p)}<p><span class="price">${money(p)}</span></p><p class="meta">Seller: ${esc(p.seller)} · Verified ${esc(p.date)}</p><p>${esc(String(p.delivery).slice(0,240))}</p><p>${esc(String(p.returns).slice(0,240))}</p><p><a href="#/product/${esc(p.slug)}" onclick="document.getElementById('quickView').close()">Full details →</a></p><a class="btn hot" href="${esc(buyUrl(p))}" target="_blank" rel="nofollow noopener">View at seller ↗</a>`}
 d.showModal()});
let drop=new Date();drop.setDate(drop.getDate()+((1+7-drop.getDay())%7||7));drop.setHours(9,0,0,0);
function tickDrop(){let e=$('#drop');if(!e)return;let ms=drop-Date.now(),d=Math.floor(ms/864e5),h=Math.floor(ms/36e5)%24,m=Math.floor(ms/6e4)%60;e.textContent=d+'d '+h+'h '+m+'m'}tickDrop();setInterval(tickDrop,60000);
/* v2.1 hash-routed product detail: products.html#/product/<slug> */
const SHOP_TITLE=document.title;
function relCard(p){return `<article class="card"><div class="ph"><button class="heart" data-id="${esc(p.slug)}" aria-label="Add ${esc(p.name)} to wishlist">♡</button>${imgHtml(p)}</div>
<div class="cbody"><div class="seller">${esc(p.seller)}</div><h3><a href="#/product/${esc(p.slug)}">${esc(p.name)}</a></h3>
<div><span class="price">${money(p)}</span></div><div class="meta">Price checked ${esc(p.date)} · In stock when checked</div></div></article>`}
function route(){let view=$('#detailView');if(!view)return;
 let m=location.hash.match(/^#\/product\/(.+)$/);
 let shopEls=$$('#shop > *:not(#detailView)');
 if(!m){view.hidden=true;view.innerHTML='';shopEls.forEach(e=>e.style.display='');document.title=SHOP_TITLE;return}
 let p=BYSLUG[decodeURIComponent(m[1])];
 shopEls.forEach(e=>e.style.display='none');view.hidden=false;
 if(!p){view.innerHTML=`<a class="back" href="products.html">← Shop all verified finds</a><h1>That find moved 🌈</h1><p>We couldn't find that product — it may have been re-verified under a new name.</p><p><a class="btn hot" href="products.html">Browse all verified finds</a></p>`;document.title='Not found — Trendiplace';window.scrollTo(0,0);return}
 markRecent(p.slug);document.title=p.name+' — Trendiplace';
 let related=(window.TP_PRODUCTS||[]).filter(x=>x.cat===p.cat&&x.slug!==p.slug).slice(0,4);
 view.innerHTML=`<p class="meta"><a href="products.html">← Shop</a> · ${esc(p.cat)}</p><div class="detail">
<div class="ph">${imgHtml(p)}</div><div><div class="seller">${esc(p.seller)}</div><h1>${esc(p.name)}</h1>
<p><span class="badge ok">✓ Verified ${esc(p.date)}</span> ${p.sold?`<span class="badge heat">🔥 ${esc(p.sold)}</span>`:''}
<button class="heart" data-id="${esc(p.slug)}" aria-label="Add ${esc(p.name)} to wishlist">♡</button></p>
<p><span class="price" style="font-size:30px">${money(p)}</span> <span class="meta">price checked ${esc(p.date)} at seller — confirm before buying</span></p>
<h3>Availability</h3><p>${esc(p.avail)}</p><h3>Delivery</h3><p>${esc(p.delivery)}</p><h3>Returns</h3><p>${esc(p.returns)}</p>
<p class="meta">Preview image credited to seller/source; Trendiplace does not sell this product and takes no payment. No affiliate link today — see <a href="disclosure.html">disclosure</a>.</p>
<div class="stickybuy"><div><b>${money(p)}</b><div class="meta">at ${esc(p.seller)}</div></div><a class="btn hot" href="${esc(buyUrl(p))}" target="_blank" rel="nofollow noopener">View at seller ↗</a></div>
</div></div>${related.length?`<h2>You may also like</h2><div class="relgrid">${related.map(relCard).join('')}</div>`:''}`;
 paintHearts();window.scrollTo(0,0)}
window.addEventListener('hashchange',route);route();

/* v2.2 deals + brand collections */
(function(){let by={};(window.TP_PRODUCTS||[]).forEach(p=>by[p.slug]=p);
$$('#grid .card').forEach(c=>{let p=by[c.querySelector('.heart')?.dataset.id];if(!p)return;
 c.dataset.deal=p.dealScore||0;c.dataset.brand=(p.brand||'').toLowerCase().replace(/ /g,'-');
 c.dataset.eligible=p.dealEligible?'1':'';
 if(p.dealEligible){let b=c.querySelector('.badges');if(b&&!b.querySelector('.deal'))b.insertAdjacentHTML('beforeend','<span class="badge deal">Deal Score '+p.dealScore+'</span>')}});
function collection(){let t=$('#shopTitle'),s=$('#shopSub');if(!t)return;
 let deals=location.hash==='#/deals',bm=location.hash.match(/^#\/brand\/(.+)$/);
 if(location.hash.startsWith('#/product/'))return;
 $$('#grid .card').forEach(c=>{c.style.display=(!deals&&!bm)?'':deals?(c.dataset.eligible?'':'none'):(c.dataset.brand===bm[1]?'':'none')});
 if(deals){t.textContent='💸 Best Deals — verified & dated';let n=$$('#grid .card').filter(c=>c.style.display!=='none').length;
  s.innerHTML=n+' deals · Deal Score = discount vs seller-listed reg. + sourced heat + freshness · stale prices (>14d) excluded · confirm at seller';
  let so=$('#sort');if(so){so.value='score';apply();collection0()}}
 else if(bm){t.textContent='🏷️ '+bm[1].replace(/-/g,' ');s.textContent='Verified finds from this brand/store — prices dated, confirm at seller'}
 else{t.textContent='Shop verified finds 🌈';s.textContent=''}
 let r=$('#resultCount');if(r&&(deals||bm))r.textContent=$$('#grid .card').filter(c=>c.style.display!=='none').length+' verified finds'}
function collection0(){$$('#grid .card').forEach(c=>{if(!c.dataset.eligible)c.style.display='none'})}
window.addEventListener('hashchange',collection);collection();})();
