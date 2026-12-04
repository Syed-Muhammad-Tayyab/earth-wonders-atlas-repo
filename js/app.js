/* =========================================================
   Earth Wonders Atlas v2 — app.js — 142 photographs
   Developed by Syed Muhammad Tayyab
   Three.js · GSAP (ScrollTrigger, MotionPath, Flip) · Lenis · Anime.js · Canvas · SVG
   ========================================================= */
{
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const isTouch = matchMedia('(hover: none)').matches;
const hasGSAP = typeof gsap !== 'undefined';
if (hasGSAP) gsap.registerPlugin(ScrollTrigger, MotionPathPlugin, Flip);

/* ---------------- PHOTO DATA ---------------- */
const PHOTOS = window.PHOTOS || [];
const P = Object.fromEntries(PHOTOS.map(p => [p.n, p]));
const T = n => `img/t/p${n}.jpg`, F = n => `img/p${n}.jpg`;
const byCat = c => PHOTOS.filter(p => p.c === c).map(p => p.n);
const CATS = {pk:'Pakistan', alps:'Switzerland & Alps', usa:'United States', forest:'Forests', sahara:'Sahara', ocean:'Oceans', wonders:'Seven Wonders', lakes:'Lakes', sky:'Aurora', animals:'Animals'};
const CAT_EL = {pk:'#pakistan', alps:'#alps', usa:'#usa', forest:'.forest-mosaic', sahara:'#sahara', ocean:'#ocean', wonders:'#wonders', lakes:'#lakes', sky:'.aurora', animals:'#animals'};
$$('.count[data-cat]').forEach(s => { const n = byCat(s.dataset.cat).length; s.textContent = `${n} photo${n > 1 ? 's' : ''}`; });
const imgTag = (n, cls = '', full = false, lazy = true) => `<img src="${full ? F(n) : T(n)}" alt="${esc(P[n].t)} — ${esc(P[n].d)}"${lazy ? ' loading="lazy"' : ''} draggable="false"${cls ? ` class="${cls}"` : ''}>`;

/* ---------------- RENDER ---------------- */
/* marquee */
const mqNames = [...new Set(PHOTOS.map(p => p.t))].slice(0, 26);
$('#mq').innerHTML = [...mqNames, ...mqNames].map(t => `<span>${esc(t)}</span>`).join('');

/* 1 Pakistan */
const PK = byCat('pk');
$('#pkTrack').innerHTML = PK.map((n, i) => `<article class="pk ${['w', 'n', ''][i % 3]}" id="ph-${n}" data-open="${n}" data-list="pk" tabindex="0">
  ${imgTag(n, '', i % 3 === 0)}<span class="tag">${esc(P[n].p)}</span><span class="num">#${n}</span>
  <button class="heart" data-fav="${n}" aria-label="Save ${esc(P[n].t)}">♡</button>
  <div class="pk-copy"><h3>${esc(P[n].t)}</h3><p>${esc(P[n].d)}</p></div></article>`).join('');

/* 2 Alps */
const ACC = ['041', '042', '059', '060', '083', '069', '078'];
$('#mhAcc').innerHTML = ACC.map((n, i) => `<div class="acc${i === 0 ? ' on' : ''}" id="ph-${n}" data-n="${n}" tabindex="0" role="button" aria-label="${esc(P[n].t)}: ${esc(P[n].d)}">${imgTag(n, '', true)}<div class="ac"><h4>${esc(P[n].t)}</h4><p>${esc(P[n].d)}</p></div></div>`).join('');
const COL = ['082', '058', '068', '111', '117', '135'];
$('#lbCollage').innerHTML = COL.map((n, i) => `<figure id="ph-${n}" data-open="${n}" data-list="alps" tabindex="0">${imgTag(n, '', i === 0)}<figcaption>${esc(P[n].d)}</figcaption></figure>`).join('');

/* 3 USA */
const USA = [
  {k:'Yosemite', ns:['125', '013', '023', '109', '054', '113'], txt:'Granite walls such as El Capitan rise about 900 m above the valley floor, and waterfalls pour off them every spring. Yosemite was protected in 1890.'},
  {k:'Grand Canyon', ns:['035', '075', '134'], txt:'Carved by the Colorado River, about 446 km long and more than 1.6 km deep, it exposes close to two billion years of rock.'},
  {k:'Yellowstone', ns:['095', '036', '140'], txt:'The world’s first national park (1872). Grand Prismatic Spring is about 110 m across; its colour rings come from heat-loving microbes.'},
  {k:'Alaska', ns:['080'], txt:'Tracy Arm is a deep fjord carved by glaciers, its granite walls dropping straight into icy water.'}
];
$('#usaTabs').innerHTML = USA.map((u, i) => `<button class="tab${i ? '' : ' on'}" data-i="${i}" role="tab">${esc(u.k)}<small>${u.ns.length}</small></button>`).join('');
let usaTab = 0, usaIdx = 0;
function usaShow(tab, idx, anim = true) {
  usaTab = tab; usaIdx = idx; const u = USA[tab], n = u.ns[idx];
  $$('#usaTabs .tab').forEach((b, i) => b.classList.toggle('on', i === tab));
  const im = $('#scImg');
  const swap = () => { im.src = F(n); im.alt = `${P[n].t} — ${P[n].d}`; $('#scCap').innerHTML = `<b>${esc(P[n].t)}</b>${esc(P[n].p)} · ${esc(P[n].d)}`; $('#scMain').dataset.open = n; $('#scMain').id = 'scMain'; };
  if (hasGSAP && anim && !RM) gsap.timeline().to(im, {opacity:0, scale:1.04, duration:.3, onComplete:swap}).to(im, {opacity:1, scale:1, duration:.7, ease:'power2.out'}); else swap();
  $('#scText').textContent = u.txt;
  $('#scThumbs').innerHTML = u.ns.map((m, i) => `<button class="${i === idx ? 'on' : ''}" data-j="${i}" id="ph-${m}" aria-label="${esc(P[m].t)}">${imgTag(m)}</button>`).join('');
}
$('#scMain').dataset.list = 'usa';
$('#usaTabs').addEventListener('click', e => { const b = e.target.closest('.tab'); if (b) usaShow(+b.dataset.i, 0); });
$('#scThumbs').addEventListener('click', e => { const b = e.target.closest('[data-j]'); if (b) usaShow(usaTab, +b.dataset.j); });
usaShow(0, 0, false);

/* 4 Forest columns */
const FOR = byCat('forest');
const cols = [[], [], []]; FOR.forEach((n, i) => cols[i % 3].push(n));
$('#forestCols').innerHTML = cols.map((c, ci) => `<div class="pcol" data-c="${ci}">${[...c, ...c].map((n, j) => `<figure ${j < c.length ? `id="ph-${n}"` : 'aria-hidden="true"'} data-open="${n}" data-list="forest">${imgTag(n)}<figcaption>${esc(P[n].t)}</figcaption></figure>`).join('')}</div>`).join('');

/* 5 Sahara cards */
$('#sahCards').innerHTML = ['100', '126'].map((n, i) => `<figure id="ph-${n}" data-open="${n}" data-list="sahara" style="--r:${i ? 4 : -4}deg">${imgTag(n)}</figure>`).join('');

/* 6 Ocean zones */
const ZONES = [
  {name:'Surface', range:[0, 10], ns:['012', '067', '115', '090', '102', '130'], txt:'Waves carry energy across whole oceans. The sea covers about 71% of Earth and makes much of the oxygen we breathe.'},
  {name:'Sunlight zone · turtles', range:[10, 60], ns:['024', '027', '106'], txt:'Sea turtles have glided through these waters for over 100 million years; females return to the beach where they hatched.'},
  {name:'Sunlight zone · reefs', range:[60, 200], ns:['021', '066', '040', '119', '043', '129'], txt:'Coral reefs cover less than 1% of the sea floor yet shelter about a quarter of all marine species.'},
  {name:'Twilight zone', range:[200, 1000], ns:['049', '056', '065', '104'], txt:'Light fades to blue. Humpback whales migrate up to 8,000 km and sing songs that travel far through water.'},
  {name:'Midnight zone', range:[1000, 4000], ns:['071'], txt:'No sunlight reaches here; most animals make their own light. Jellyfish have drifted through the oceans for more than 500 million years.'},
  {name:'Abyss & polar seas', range:[4000, 10935], ns:['101', '108', '141', '118', '133', '142'], txt:'The Challenger Deep plunges to about 10,935 m. Near the poles, the Arctic and Southern Oceans freeze into drifting ice.'}
];
$('#zones').innerHTML = ZONES.map((z, i) => `<article class="zone${i ? '' : ' on'}" data-z="${i}">
  <div class="zimgs">${z.ns.map((n, j) => `<img src="${F(n)}" id="ph-${n}" data-open="${n}" data-list="ocean" class="${j ? '' : 'on'}" alt="${esc(P[n].t)} — ${esc(P[n].d)}" loading="lazy">`).join('')}</div>
  <div class="zfoot"><div><h3>${esc(z.name)}</h3><small class="zcap">${esc(P[z.ns[0]].t)} · ${esc(P[z.ns[0]].d)}</small></div><div class="zdots">${z.ns.map((_, j) => `<i class="${j ? '' : 'on'}"></i>`).join('')}</div></div></article>`).join('');
$('#zoneText').textContent = ZONES[0].txt;

const SEAS = [
  {t:'North Pacific', d:'Part of the largest, deepest ocean — the Pacific covers about a third of Earth.', c:['#4facfe', '#00f2fe']},
  {t:'South Pacific', d:'Coral atolls, Polynesian islands and the Great Barrier Reef nearby.', c:['#00c9a7', '#4facfe']},
  {t:'North Atlantic', d:'Driven by the Gulf Stream, a warm current that softens European winters.', c:['#43cea2', '#185a9d']},
  {t:'South Atlantic', d:'Between South America and Africa; humpbacks breed off Brazil.', c:['#56ccf2', '#2f80ed']},
  {t:'Indian Ocean', d:'The warmest ocean, washing the coasts of Pakistan, India and East Africa.', c:['#ff9a8b', '#4facfe']},
  {t:'Arctic Ocean', d:'The smallest and shallowest, frozen over for much of the year.', c:['#a1c4fd', '#c2e9fb']},
  {t:'Southern Ocean', d:'Circles Antarctica; home of krill, penguins and the strongest current on Earth.', c:['#89f7fe', '#66a6ff']}
];
$('#seaGrid').innerHTML = SEAS.map((s, i) => `<article class="sea reveal"><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p>
  <svg viewBox="0 0 800 56" preserveAspectRatio="none"><defs><linearGradient id="sg${i}" x1="0" x2="1"><stop offset="0" stop-color="${s.c[0]}"/><stop offset="1" stop-color="${s.c[1]}"/></linearGradient></defs>
  <path fill="url(#sg${i})" d="M0 28 Q50 8 100 28 T200 28 T300 28 T400 28 T500 28 T600 28 T700 28 T800 28 V56 H0Z" style="animation-duration:${5 + i * .7}s"/></svg></article>`).join('');

/* 7 Wonders */
const WON = [
  {t:'Great Wall of China', ns:['022', '112', '116'], d:'Walls built and rebuilt over two thousand years; a 2012 survey measured all its branches at about 21,196 km.'},
  {t:'Petra', ns:['085', '091', '097', '046'], d:'A Nabataean city carved straight into rose-red sandstone in Jordan. The Treasury façade stands about 40 m high.'},
  {t:'Christ the Redeemer', ns:['088', '122'], d:'A 30 m Art Deco statue completed in 1931 on Corcovado mountain, 700 m above Rio de Janeiro.'},
  {t:'Machu Picchu', ns:['087', '003', '094', '105'], d:'A 15th-century Inca citadel at about 2,430 m in Peru, built of stones fitted so tightly no mortar was needed.'},
  {t:'Chichén Itzá', ns:['138', '029'], d:'El Castillo in Yucatán, Mexico, has 365 steps in total. At the equinox a shadow “serpent” slides down its stairs.'},
  {t:'Colosseum', ns:['131', '072'], d:'Opened in AD 80 in Rome, the largest amphitheatre ever built held around 50,000 spectators.'},
  {t:'Taj Mahal', ns:['098', '089', '099'], d:'A white-marble mausoleum in Agra, India, built by Mughal emperor Shah Jahan for Mumtaz Mahal.'}
];
$('#ring3d').innerHTML = WON.map((w, i) => `<button class="wcard" data-i="${i}" aria-label="${esc(w.t)}">${imgTag(w.ns[0])}<span>${esc(w.t)}</span></button>`).join('');

/* 8 Lakes */
const LAKES = [['019', 'am'], ['120', 'pk'], ['055', 'eu'], ['028', 'pk'], ['081', 'am'], ['048', 'pk'], ['101', 'polar'], ['038', 'am'], ['034', 'pk'], ['124', 'am'], ['057', 'pk'], ['080', 'am'], ['141', 'polar']];
$('#lakeGrid').innerHTML = LAKES.map(([n, f]) => { const h = Math.max(220, Math.min(460, Math.round(330 / P[n].r))); return `<figure class="lake" data-f="${f}" data-open="${n}" data-list="lakes" style="--span:${Math.ceil((h + 18) / 10)};--h:${h}px" tabindex="0">${imgTag(n)}<figcaption class="lk"><h3>${esc(P[n].t)}</h3><small>${esc(P[n].p)}</small></figcaption></figure>`; }).join('');

/* 9 Animals */
const AN = [
  {t:'Lion', g:'cats', ns:['011', '093', '052'], grad:'linear-gradient(140deg,#f7971e,#ffd200)', f:'The only cat that lives in groups. A lion’s roar can be heard up to 8 km away.', st:{Group:'Pride', Status:'Vulnerable'}},
  {t:'Tiger', g:'cats', ns:['051', '107', '132'], grad:'linear-gradient(140deg,#ff5f6d,#ffc371)', f:'The largest wild cat. No two tigers share a stripe pattern, and unlike most cats they enjoy swimming.', st:{Habitat:'Forest & mangrove', Status:'Endangered'}},
  {t:'Snow leopard', g:'cats', ns:['070', '047', '045'], grad:'linear-gradient(140deg,#4facfe,#00c9a7)', f:'Pakistan’s national predator. Its long, thick tail is a balance pole on cliffs and a scarf in blizzards.', st:{Habitat:'High mountains', Status:'Vulnerable'}},
  {t:'Leopard', g:'cats', ns:['025'], grad:'linear-gradient(140deg,#c79081,#dfa579)', f:'A master climber that hauls its prey up into trees, out of reach of lions and hyenas.', st:{Range:'Africa & Asia', Status:'Vulnerable'}},
  {t:'Elephant', g:'giants', ns:['139', '031', '020'], grad:'linear-gradient(140deg,#8e9eab,#5f7a8a)', f:'The largest land animal. Elephants can sense rumbles through their feet from kilometres away.', st:{Weight:'Up to ~6 t', Status:'Endangered'}},
  {t:'Bald eagle', g:'birds', ns:['127', '123', '137', '017'], grad:'linear-gradient(140deg,#56ccf2,#2f80ed)', f:'Builds some of the largest nests of any bird, adding to them year after year.', st:{Wingspan:'Up to ~2.3 m', Status:'Least concern'}},
  {t:'Scarlet macaw', g:'birds', ns:['015', '053'], grad:'linear-gradient(140deg,#ff512f,#f09819)', f:'These parrots pair for life, can live for around 50 years and eat clay from riverbanks.', st:{Habitat:'Rainforest', Status:'Least concern'}},
  {t:'Red fox', g:'small', ns:['039', '096', '128'], grad:'linear-gradient(140deg,#f857a6,#ff5858)', f:'The most widespread wild carnivore. In winter it hears mice under the snow and pounces head-first.', st:{Range:'4 continents', Status:'Least concern'}},
  {t:'Red panda', g:'small', ns:['092', '064', '121'], grad:'linear-gradient(140deg,#ff9966,#ff5e62)', f:'Lives mostly in trees, eats mainly bamboo and wraps its bushy tail round itself to sleep.', st:{Habitat:'Himalayan forest', Status:'Endangered'}}
];
$('#animalGrid').innerHTML = AN.map((a, i) => `<div class="acard reveal" data-g="${a.g}" id="an-${i}">
  <button class="heart" data-fav="${a.ns[0]}" aria-label="Save ${esc(a.t)}">♡</button>
  <div class="flip" tabindex="0" role="button" aria-label="Flip ${esc(a.t)} card">
    <div class="face front"><div class="stackimg">${a.ns.map((n, j) => `<img src="${T(n)}" id="ph-${n}" class="${j ? '' : 'on'}" alt="${esc(P[n].t)} — ${esc(P[n].d)}" loading="lazy">`).join('')}</div>
      <span class="pcount">${a.ns.length} photo${a.ns.length > 1 ? 's' : ''}</span>
      <div class="nm"><h3>${esc(a.t)}</h3><small>${esc(P[a.ns[0]].p)}</small></div></div>
    <div class="face back" style="--g:${a.grad}"><h3>${esc(a.t)}</h3><p>${esc(a.f)}</p>
      <dl>${Object.entries(a.st).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>
      <div class="gal">${a.ns.map(n => `<img src="${T(n)}" data-open="${n}" data-list="an${i}" alt="${esc(P[n].d)}" loading="lazy">`).join('')}</div></div>
  </div></div>`).join('');
const LISTS = {pk:PK, alps:['006', ...ACC, ...COL], forest:FOR, sahara:['005', '100', '126'], ocean:ZONES.flatMap(z => z.ns), lakes:LAKES.map(l => l[0]), sky:['062', '061', '073'], all:PHOTOS.map(p => p.n)};
AN.forEach((a, i) => LISTS['an' + i] = a.ns);
WON.forEach((w, i) => LISTS['w' + i] = w.ns);
LISTS.usa = USA.flatMap(u => u.ns);

/* 10 Collection */
const colCats = ['all', ...Object.keys(CATS)];
$('#colFilters').innerHTML = colCats.map((c, i) => `<button class="chip${i ? '' : ' on'}" data-c="${c}">${c === 'all' ? 'All' : esc(CATS[c])} <small>${c === 'all' ? PHOTOS.length : byCat(c).length}</small></button>`).join('');
$('#colGrid').innerHTML = PHOTOS.map(p => `<a class="ci" data-c="${p.c}" data-open="${p.n}" data-list="all" href="#collection" aria-label="${esc(p.t)}, ${esc(p.p)}">
  <img src="${T(p.n)}" width="560" height="${Math.round(560 / p.r)}" alt="${esc(p.t)} — ${esc(p.d)}" loading="lazy"><span class="no">#${p.n}</span><span class="cc"><b>${esc(p.t)}</b><small>${esc(p.p)}</small></span></a>`).join('');

const TECH = ['142 real photographs','Three.js','WebGL','Shader programming (GLSL fresnel)','Interactive 3D','Real-time rendering','Particle systems','Camera animation','Scroll-based camera movement','GSAP','ScrollTrigger','Timeline animation','Keyframe animation','Easing functions','Spring physics','Pinned scroll sections','Horizontal scrolling','Scroll scrubbing','Scrollytelling','Parallax scrolling','Parallax photo columns','3D scroll animation','Scroll progress animation','Scroll-driven animations (CSS)','Smooth scrolling (Lenis)','Infinite scroll marquee','GSAP Flip layout animation','Accordion flex animation','Crossfade slideshows','Ken Burns zoom','Bézier / MotionPath animation','Character animation (birds)','Frame-by-frame (steps)','Anime.js','SVG animation','SVG path morphing','Shape interpolation','Logo animation','Line drawing (stroke)','Kinetic typography','Motion typography','Canvas animation','Generative animation (aurora)','Procedural animation','Particle animation','Liquid effect (SVG turbulence)','Heat shimmer distortion','Volumetric light rays','Depth of field blur','Lens flare','Bloom glow','Morphing blobs','Micro-interactions','UI animation','Infographic animation','Explainer animation','Interactive storytelling','Object transformation','3D card flip','3D ring carousel','Perspective tilt + glare','CSS masonry','CSS animation','Web Animations API','Motion design','Motion graphics','2D animation','3D animation'];
$('#tech').innerHTML = TECH.map(t => `<span>${esc(t)}</span>`).join('');

/* ---------------- TOAST ---------------- */
let toastT;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2400); }

/* ---------------- FAVOURITES ---------------- */
let favs = [];
try { favs = JSON.parse(localStorage.getItem('ew2-favs') || '[]').filter(k => P[k]); } catch (e) { favs = []; }
const saveFavs = () => { try { localStorage.setItem('ew2-favs', JSON.stringify(favs)); } catch (e) {} };
function paintFavs() {
  $$('[data-fav]').forEach(b => {
    const on = favs.includes(b.dataset.fav); b.classList.toggle('on', on);
    if (b.classList.contains('heart')) b.textContent = on ? '♥' : '♡';
    else b.textContent = on ? '♥ Saved' : '♡ Save';
  });
  $('#favCount').textContent = favs.length;
  $('#favList').innerHTML = favs.map(k => `<li><img src="${T(k)}" alt=""><a data-goto="${k}">${esc(P[k].t)}<br><small>${esc(P[k].p)}</small></a><button data-unfav="${k}" aria-label="Remove ${esc(P[k].t)}">×</button></li>`).join('');
}
function toggleFav(k) {
  if (!P[k]) return;
  const i = favs.indexOf(k);
  if (i > -1) { favs.splice(i, 1); toast(`Removed ${P[k].t}`); } else { favs.push(k); toast(`Saved ${P[k].t} ♥`); }
  saveFavs(); paintFavs();
  const fb = $('#favBtn'); fb.classList.remove('bump'); void fb.offsetWidth; fb.classList.add('bump');
}
document.addEventListener('click', e => {
  const f = e.target.closest('[data-fav]'); if (f) { e.stopPropagation(); e.preventDefault(); toggleFav(f.dataset.fav); return; }
  const u = e.target.closest('[data-unfav]'); if (u) { toggleFav(u.dataset.unfav); return; }
  const g = e.target.closest('[data-goto]'); if (g) { closeDrawer(); goTo(g.dataset.goto); return; }
  const o = e.target.closest('[data-open]');
  if (o && !e.target.closest('#ring3d')) { e.preventDefault(); if (o.closest('.flip') && !o.closest('.gal')) return; e.stopPropagation(); openLB(o.dataset.open, LISTS[o.dataset.list] || [o.dataset.open]); }
}, true);
$('#favBtn').addEventListener('click', () => { $('#drawer').classList.add('open'); $('#drawer').setAttribute('aria-hidden', 'false'); });
function closeDrawer() { $('#drawer').classList.remove('open'); $('#drawer').setAttribute('aria-hidden', 'true'); }
$('#drClose').addEventListener('click', closeDrawer);

/* ---------------- LIGHTBOX ---------------- */
let lbList = [], lbIdx = 0;
function openLB(n, list) {
  if (!P[n]) return;
  lbList = list && list.length ? list : [n]; lbIdx = Math.max(0, lbList.indexOf(n));
  $('#lightbox').classList.add('open'); $('#lightbox').setAttribute('aria-hidden', 'false'); showLB(true);
  lenis && lenis.stop();
}
function showLB(first) {
  const n = lbList[lbIdx], p = P[n], im = $('#lbImg');
  im.src = F(n); im.alt = `${p.t} — ${p.d}`;
  $('#lbNo').textContent = `Photo #${n} of 142 · ${lbIdx + 1} / ${lbList.length} in this set`;
  $('#lbTitle').textContent = p.t; $('#lbPlace').textContent = p.p; $('#lbText').textContent = p.d + '.';
  $('#lbLink').href = `https://unsplash.com/photos/${encodeURIComponent(p.id)}`;
  $('#lbFav').dataset.fav = n;
  const win = lbList.length > 24 ? lbList.slice(Math.max(0, lbIdx - 8), lbIdx + 9) : lbList;
  $('#lbFilm').innerHTML = win.map(m => `<button data-lbj="${lbList.indexOf(m)}" class="${m === n ? 'on' : ''}" aria-label="${esc(P[m].t)}"><img src="${T(m)}" alt=""></button>`).join('');
  paintFavs();
  if (hasGSAP && !RM) gsap.fromTo(first ? '#lightbox figure' : '#lbImg', {opacity:0, scale:first ? .94 : 1.02}, {opacity:1, scale:1, duration:first ? .5 : .4, ease:'power3.out'});
}
$('#lbFilm').addEventListener('click', e => { const b = e.target.closest('[data-lbj]'); if (b) { lbIdx = +b.dataset.lbj; showLB(); } });
function closeLB() { $('#lightbox').classList.remove('open'); $('#lightbox').setAttribute('aria-hidden', 'true'); lenis && lenis.start(); }
$('#lightbox .lb-close').addEventListener('click', closeLB);
$('#lightbox').addEventListener('click', e => { if (e.target.id === 'lightbox') closeLB(); });
$('.lb-prev').addEventListener('click', () => { lbIdx = (lbIdx - 1 + lbList.length) % lbList.length; showLB(); });
$('.lb-next').addEventListener('click', () => { lbIdx = (lbIdx + 1) % lbList.length; showLB(); });
document.addEventListener('keydown', e => {
  if ($('#lightbox').classList.contains('open')) {
    if (e.key === 'Escape') closeLB(); if (e.key === 'ArrowLeft') $('.lb-prev').click(); if (e.key === 'ArrowRight') $('.lb-next').click();
  } else if (e.key === 'Escape') closeDrawer();
  if (e.key === 'Enter' && e.target.matches('[data-open]')) e.target.click();
});

/* ---------------- SMOOTH SCROLL ---------------- */
let lenis = null;
if (!RM && typeof Lenis !== 'undefined') {
  lenis = new Lenis({duration:1.15, easing:t => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel:true});
  window.__lenis = lenis;
  if (hasGSAP) { lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
  else { const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
}
const scrollToY = y => lenis ? lenis.scrollTo(y, {duration:1.6}) : scrollTo({top:y, behavior:RM ? 'auto' : 'smooth'});
const scrollToEl = (el, off = -90) => { if (!el) return; lenis ? lenis.scrollTo(el, {offset:off, duration:1.6}) : el.scrollIntoView({behavior:RM ? 'auto' : 'smooth'}); };
$$('[data-go]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); const h = a.getAttribute('href'); scrollToEl($(h), h === '#hero' ? 0 : -60); }));
let lastY = 0;
addEventListener('scroll', () => { const y = scrollY; $('header').classList.toggle('hide', y > 300 && y > lastY && !$('#q').matches(':focus')); lastY = y; }, {passive:true});

/* ---------------- CURSOR ---------------- */
if (!isTouch && hasGSAP) {
  const cx = gsap.quickTo('#cursor', 'x', {duration:.45, ease:'power3'}), cy = gsap.quickTo('#cursor', 'y', {duration:.45, ease:'power3'});
  const dx = gsap.quickTo('#cursor-dot', 'x', {duration:.08}), dy = gsap.quickTo('#cursor-dot', 'y', {duration:.08});
  addEventListener('pointermove', e => { document.body.classList.add('moved'); cx(e.clientX); cy(e.clientY); dx(e.clientX); dy(e.clientY); });
  document.addEventListener('pointerover', e => $('#cursor').classList.toggle('big', !!e.target.closest('a,button,[data-open],.flip,#globe,.ring-stage,.acc')));
}

/* ---------------- TEXT SPLIT ---------------- */
function split(el) {
  const words = el.textContent.trim().split(/\s+/); el.setAttribute('aria-label', el.textContent.trim());
  el.innerHTML = words.map(w => `<span class="wd" aria-hidden="true">${[...w].map(c => `<span class="ch">${esc(c)}</span>`).join('')}</span>`).join(' ');
  return $$('.ch', el);
}
const splitMap = new Map(); $$('[data-split]').forEach(el => splitMap.set(el, split(el)));
const heroH1 = $('.hero-copy h1');
(splitMap.get(heroH1) || []).forEach((c, i, a) => c.style.backgroundPosition = `${(i / a.length) * 100}% 0`);

/* ---------------- 3D GLOBE ---------------- */
const PINS = [
  {n:'K2 · Karakoram', lat:35.88, lon:76.51, go:'#pakistan'}, {n:'Hunza Valley', lat:36.32, lon:74.65, go:'#pakistan'},
  {n:'Matterhorn', lat:45.98, lon:7.66, go:'#alps'}, {n:'Yosemite', lat:37.74, lon:-119.6, go:'#usa'},
  {n:'Amazon', lat:-3.4, lon:-62.2, go:'.forest-mosaic'}, {n:'Sahara', lat:23.4, lon:13.0, go:'#sahara'},
  {n:'Pacific Ocean', lat:-8, lon:-140, go:'#ocean'}, {n:'Machu Picchu', lat:-13.16, lon:-72.54, go:'#wonders'},
  {n:'Taj Mahal', lat:27.17, lon:78.04, go:'#wonders'}, {n:'Moraine Lake', lat:51.32, lon:-116.18, go:'#lakes'},
  {n:'Tromsø aurora', lat:69.65, lon:18.96, go:'.aurora'}
];
let globeAPI = null;
(function initGlobe() {
  if (typeof THREE === 'undefined') return;
  const cv = $('#globe'); let renderer;
  try { renderer = new THREE.WebGLRenderer({canvas:cv, antialias:true, alpha:true}); } catch (e) { return; }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(40, 1, .1, 100); cam.position.set(0, 0, 3.6);
  const world = new THREE.Group(); scene.add(world); world.rotation.x = .35;
  const N = isTouch ? 3200 : 5200, pos = new Float32Array(N * 3), col = new Float32Array(N * 3);
  const stops = ['#ff5f6d', '#ffc371', '#a8e063', '#00c9a7', '#4facfe', '#ff7eb3'].map(c => new THREE.Color(c));
  const land = (x, y, z) => Math.sin(x * 4.1 + 1.3) * Math.cos(y * 3.3) + Math.sin(z * 5.2 + y * 2.1) * .7 + Math.cos(x * 7 - z * 3) * .35;
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), th = i * 2.399963, x = Math.cos(th) * r, z = Math.sin(th) * r;
    const L = land(x, y, z) > .25, R = L ? 1.004 : 1; pos.set([x * R, y * R, z * R], i * 3);
    const t = (y + 1) / 2 * (stops.length - 1), a = Math.floor(t), c = stops[a].clone().lerp(stops[Math.min(a + 1, stops.length - 1)], t - a);
    if (!L) c.lerp(new THREE.Color('#bcd7ee'), .55); col.set([c.r, c.g, c.b], i * 3);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  world.add(new THREE.Points(g, new THREE.PointsMaterial({size:.026, vertexColors:true, transparent:true, opacity:.95})));
  world.add(new THREE.Mesh(new THREE.SphereGeometry(.985, 48, 48), new THREE.MeshBasicMaterial({color:0xffffff, transparent:true, opacity:.92})));
  const atm = new THREE.Mesh(new THREE.SphereGeometry(1.16, 64, 64), new THREE.ShaderMaterial({
    transparent:true, side:THREE.BackSide, depthWrite:false,
    uniforms:{c1:{value:new THREE.Color('#4facfe')}, c2:{value:new THREE.Color('#ff7eb3')}, t:{value:0}},
    vertexShader:'varying vec3 vN; varying vec3 vP; void main(){ vN = normalize(normalMatrix*normal); vP = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0);} ',
    fragmentShader:'uniform vec3 c1; uniform vec3 c2; uniform float t; varying vec3 vN; varying vec3 vP; void main(){ float f = pow(0.72 - dot(vN, vec3(0.,0.,1.)), 3.0); vec3 c = mix(c1, c2, 0.5+0.5*sin(vP.y*2.0+t)); gl_FragColor = vec4(c, clamp(f,0.,1.)*0.9);} '
  }));
  scene.add(atm);
  const lineMat = new THREE.LineBasicMaterial({color:0x9fb6c8, transparent:true, opacity:.28});
  for (let la = -60; la <= 60; la += 30) { const pts = [], rr = Math.cos(la * Math.PI / 180), yy = Math.sin(la * Math.PI / 180); for (let a = 0; a <= 64; a++) { const th = a / 64 * Math.PI * 2; pts.push(new THREE.Vector3(Math.cos(th) * rr * 1.01, yy * 1.01, Math.sin(th) * rr * 1.01)); } world.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), lineMat)); }
  for (let lo = 0; lo < 180; lo += 30) { const pts = []; for (let a = 0; a <= 64; a++) { const th = a / 64 * Math.PI * 2; pts.push(new THREE.Vector3(Math.cos(th) * 1.01, Math.sin(th) * 1.01, 0)); } const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), lineMat); l.rotation.y = lo * Math.PI / 180; world.add(l); }
  const RN = 900, rp = new Float32Array(RN * 3);
  for (let i = 0; i < RN; i++) { const a = Math.random() * Math.PI * 2, r = 1.45 + Math.random() * .25; rp.set([Math.cos(a) * r, (Math.random() - .5) * .05, Math.sin(a) * r], i * 3); }
  const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.BufferAttribute(rp, 3));
  const ring = new THREE.Points(rg, new THREE.PointsMaterial({size:.018, color:0xffa86b, transparent:true, opacity:.8})); ring.rotation.x = 1.15; ring.rotation.y = .3; scene.add(ring);
  const pinGeo = new THREE.SphereGeometry(.028, 16, 16), haloGeo = new THREE.RingGeometry(.04, .055, 32);
  const pins = PINS.map((p, i) => {
    const phi = (90 - p.lat) * Math.PI / 180, th = (p.lon + 180) * Math.PI / 180;
    const v = new THREE.Vector3(-Math.sin(phi) * Math.cos(th), Math.cos(phi), Math.sin(phi) * Math.sin(th)).multiplyScalar(1.03);
    const m = new THREE.Mesh(pinGeo, new THREE.MeshBasicMaterial({color:i % 2 ? 0xff5f6d : 0x00b896})); m.position.copy(v); m.userData = p; world.add(m);
    const h = new THREE.Mesh(haloGeo, new THREE.MeshBasicMaterial({color:i % 2 ? 0xff5f6d : 0x00b896, transparent:true, side:THREE.DoubleSide}));
    h.position.copy(v); h.lookAt(v.clone().multiplyScalar(2)); world.add(h); m.userData.halo = h; return m;
  });
  const tip = document.createElement('div');
  tip.style.cssText = 'position:fixed;z-index:70;pointer-events:none;background:#14202b;color:#fff;padding:6px 12px;border-radius:99px;font:600 13px DM Sans,sans-serif;opacity:0;transition:opacity .2s';
  document.body.appendChild(tip);
  let drag = false, px = 0, py = 0, vx = .0022, vy = 0, tx = .35, hoverPin = null;
  const rc = new THREE.Raycaster(), mv = new THREE.Vector2(9, 9);
  cv.addEventListener('pointerdown', e => { drag = true; px = e.clientX; py = e.clientY; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointerup', e => { drag = false; if (Math.abs(e.clientX - px) < 4 && hoverPin) scrollToEl($(hoverPin.userData.go), -60); });
  cv.addEventListener('pointermove', e => {
    const r = cv.getBoundingClientRect(); mv.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1);
    if (drag) { vx = (e.clientX - px) * .0009; vy = (e.clientY - py) * .0006; px = e.clientX; py = e.clientY; }
    tip.style.left = e.clientX + 14 + 'px'; tip.style.top = e.clientY - 10 + 'px';
  });
  cv.addEventListener('pointerleave', () => { tip.style.opacity = 0; mv.set(9, 9); });
  const size = () => { const w = cv.clientWidth, h = cv.clientHeight; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); };
  size(); new ResizeObserver(size).observe(cv);
  let visible = true, scrollZ = 0; new IntersectionObserver(es => { visible = es[0].isIntersecting; }).observe(cv);
  (function loop(t) {
    requestAnimationFrame(loop); if (!visible) return;
    world.rotation.y += vx; tx = Math.max(-.6, Math.min(1.1, tx + vy)); world.rotation.x += (tx - world.rotation.x) * .08;
    if (!drag) { vx += (.0022 - vx) * .02; vy *= .9; }
    ring.rotation.z += .0012; atm.material.uniforms.t.value = t * .0008;
    pins.forEach((p, i) => { const s = 1 + Math.sin(t * .004 + i) * .5; p.userData.halo.scale.setScalar(s); p.userData.halo.material.opacity = 1 - (s - .5) / 1.2; });
    cam.position.z = 3.6 - scrollZ * 1.1; cam.position.y = scrollZ * .5; cam.lookAt(0, 0, 0);
    rc.setFromCamera(mv, cam); const hit = rc.intersectObjects(pins)[0]; hoverPin = hit ? hit.object : null;
    if (hoverPin) { tip.textContent = hoverPin.userData.n + ' →'; tip.style.opacity = 1; } else tip.style.opacity = 0;
    renderer.render(scene, cam);
  })(0);
  globeAPI = {setScroll:v => { scrollZ = v; }, spin:v => { vx = v; }};
})();

/* ---------------- TILT ---------------- */
if (!isTouch && hasGSAP) {
  $$('.tilt').forEach(el => {
    const rx = gsap.quickTo(el, 'rotationX', {duration:.6, ease:'power3'}), ry = gsap.quickTo(el, 'rotationY', {duration:.6, ease:'power3'});
    gsap.set(el, {transformPerspective:1000});
    el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height; ry((x - .5) * 10); rx((.5 - y) * 8); el.style.setProperty('--gx', x * 100 + '%'); el.style.setProperty('--gy', y * 100 + '%'); });
    el.addEventListener('pointerleave', () => { rx(0); ry(0); });
  });
}

/* ---------------- ALPS ACCORDION ---------------- */
$$('#mhAcc .acc').forEach(a => {
  const act = () => $$('#mhAcc .acc').forEach(x => x.classList.toggle('on', x === a));
  a.addEventListener(isTouch ? 'click' : 'pointerenter', act);
  a.addEventListener('click', () => { if (a.classList.contains('on')) openLB(a.dataset.n, LISTS.alps); else act(); });
  a.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); a.click(); } });
});

/* ---------------- VISIBILITY-BASED AUTO PLAY (slideshows) ---------------- */
const visible = new WeakMap();
const vio = new IntersectionObserver(es => es.forEach(e => visible.set(e.target, e.isIntersecting)), {threshold:.25});
const isVis = el => visible.get(el);
[$('#mhAcc'), $('#scMain'), ...$$('.acard')].forEach(el => vio.observe(el));
if (!RM) {
  let accI = 0;
  setInterval(() => { if (isVis($('#mhAcc')) && !$('#mhAcc').matches(':hover')) { accI = ($$('#mhAcc .acc').findIndex(a => a.classList.contains('on')) + 1) % ACC.length; $$('#mhAcc .acc').forEach((a, i) => a.classList.toggle('on', i === accI)); } }, 3200);
  setInterval(() => { if (isVis($('#scMain')) && !$('.showcase').matches(':hover') && !$('#lightbox').classList.contains('open')) { const u = USA[usaTab]; if (usaIdx + 1 < u.ns.length) usaShow(usaTab, usaIdx + 1); else usaShow((usaTab + 1) % USA.length, 0); } }, 4200);
  let tick = 0;
  setInterval(() => { tick++; $$('.acard').forEach((c, i) => { if (!isVis(c) || c.classList.contains('flipped') || (tick + i) % 2) return; const ims = $$('.stackimg img', c); if (ims.length < 2) return; const k = ims.findIndex(x => x.classList.contains('on')); ims.forEach(x => x.classList.remove('prev')); ims[k].classList.replace('on', 'prev'); ims[(k + 1) % ims.length].classList.add('on'); }); }, 1800);
}

/* ---------------- CANVAS FX ---------------- */
function canvasLoop(cv, setup, draw) {
  const ctx = cv.getContext('2d'); let W = 0, H = 0, on = false, st = {};
  const fit = () => { const d = Math.min(devicePixelRatio, 2); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0); st = setup(W, H) || st; };
  fit(); new ResizeObserver(fit).observe(cv); new IntersectionObserver(es => { on = es[0].isIntersecting; }).observe(cv);
  const f = t => { requestAnimationFrame(f); if (on && !RM) draw(ctx, W, H, st, t); }; requestAnimationFrame(f);
}
canvasLoop($('#fireflies'), (W, H) => ({p:Array.from({length:70}, () => ({x:Math.random() * W, y:Math.random() * H, a:Math.random() * 6, s:.3 + Math.random() * .8, r:1 + Math.random() * 2.4}))}),
  (c, W, H, st, t) => { c.clearRect(0, 0, W, H); st.p.forEach(p => { p.a += .01; p.x += Math.cos(p.a) * p.s; p.y += Math.sin(p.a * .7) * p.s * .6; if (p.x < 0) p.x = W; if (p.x > W) p.x = 0; if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
    const gl = .5 + .5 * Math.sin(t * .003 + p.a * 3), g = c.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 6); g.addColorStop(0, `rgba(255,240,150,${.9 * gl})`); g.addColorStop(1, 'rgba(255,240,150,0)'); c.fillStyle = g; c.beginPath(); c.arc(p.x, p.y, p.r * 6, 0, 7); c.fill(); }); });
canvasLoop($('#sand'), (W, H) => ({p:Array.from({length:240}, () => ({x:Math.random() * W, y:Math.random() * H, v:1 + Math.random() * 3, r:Math.random() * 1.6 + .4}))}),
  (c, W, H, st, t) => { c.clearRect(0, 0, W, H); c.fillStyle = 'rgba(255,230,190,.75)'; const wind = 1 + Math.sin(t * .0007) * .8;
    st.p.forEach(p => { p.x += p.v * wind; p.y += Math.sin(t * .002 + p.x * .01) * .4; if (p.x > W) { p.x = -5; p.y = Math.random() * H; } c.fillRect(p.x, p.y, p.r * 3 * wind, p.r); }); });
canvasLoop($('#bubbles'), (W, H) => ({p:Array.from({length:90}, () => ({x:Math.random() * W, y:Math.random() * H, r:2 + Math.random() * 8, v:.3 + Math.random() * 1.2, w:Math.random() * 6}))}),
  (c, W, H, st, t) => { c.clearRect(0, 0, W, H); c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 1.2;
    st.p.forEach(p => { p.y -= p.v; p.w += .03; if (p.y < -20) { p.y = H + 20; p.x = Math.random() * W; } const x = p.x + Math.sin(p.w) * 6; c.beginPath(); c.arc(x, p.y, p.r, 0, 7); c.stroke(); c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.arc(x - p.r * .35, p.y - p.r * .35, p.r * .25, 0, 7); c.fill(); });
    for (let i = 0; i < 5; i++) { const x = (i + .5) * W / 5 + Math.sin(t * .0006 + i) * 60, g = c.createLinearGradient(x, 0, x + 120, H); g.addColorStop(0, 'rgba(255,255,255,.14)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(x - 30, 0); c.lineTo(x + 40, 0); c.lineTo(x + 220, H); c.lineTo(x + 60, H); c.fill(); } });
canvasLoop($('#auroraFx'), () => ({}), (c, W, H, st, t) => {
  c.clearRect(0, 0, W, H);
  [[60, 255, 170], [120, 200, 255], [255, 110, 200]].forEach((col, k) => {
    for (let s = 0; s < 3; s++) {
      c.beginPath(); const base = H * (.18 + k * .1) + s * 10;
      for (let x = 0; x <= W; x += 12) { const y = base + Math.sin(x * .004 + t * .0005 * (k + 1) + s) * 40 + Math.sin(x * .011 - t * .0009 + k) * 18; x ? c.lineTo(x, y) : c.moveTo(x, y); }
      for (let x = W; x >= 0; x -= 12) c.lineTo(x, base + 120 + Math.sin(x * .004 + t * .0005 * (k + 1) + s) * 40 + Math.sin(x * .02 + t * .001) * 30);
      const g = c.createLinearGradient(0, base, 0, base + 150); g.addColorStop(0, `rgba(${col},0)`); g.addColorStop(.4, `rgba(${col},${.1 + .05 * Math.sin(t * .001 + k)})`); g.addColorStop(1, `rgba(${col},0)`); c.fillStyle = g; c.fill();
    }
  });
});

/* ---------------- ANIME.JS ---------------- */
if (typeof anime !== 'undefined' && !RM) {
  anime({targets:'#d1', d:[{value:'M0,150 C260,200 460,80 720,150 C980,210 1180,90 1440,150 L1440,260 L0,260 Z'}], duration:7000, direction:'alternate', loop:true, easing:'easeInOutSine'});
  anime({targets:'#d2', d:[{value:'M0,190 C240,230 460,150 720,200 C980,240 1200,160 1440,200 L1440,260 L0,260 Z'}], duration:5200, direction:'alternate', loop:true, easing:'easeInOutSine'});
  anime({targets:'#heatTurb', baseFrequency:['0.02 0.06', '0.025 0.09'], duration:2500, direction:'alternate', loop:true, easing:'easeInOutSine'});
  anime({targets:'#turb', baseFrequency:['0.012 0.04', '0.018 0.07'], duration:3500, direction:'alternate', loop:true, easing:'easeInOutQuad'});
  new IntersectionObserver((es, ob) => { if (es[0].isIntersecting) { anime({targets:'#tech span', opacity:[0, 1], translateY:[30, 0], scale:[.6, 1], delay:anime.stagger(22, {grid:[10, 7], from:'center'}), easing:'spring(1, 80, 10, 0)'}); ob.disconnect(); } }, {threshold:.2}).observe($('#tech'));
}

/* ---------------- COUNTERS + REVEALS ---------------- */
function countUp(b) {
  const end = +b.dataset.count, dec = +(b.dataset.dec || 0), o = {v:0};
  if (!hasGSAP || RM) { b.textContent = end.toLocaleString(undefined, {minimumFractionDigits:dec}); return; }
  gsap.to(o, {v:end, duration:2.2, ease:'power2.out', onUpdate:() => { b.textContent = o.v.toLocaleString(undefined, {minimumFractionDigits:dec, maximumFractionDigits:dec}); }});
}
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; const el = e.target; el.classList.add('in'); io.unobserve(el);
  if (hasGSAP && !RM && el.classList.contains('reveal')) gsap.from(el, {y:50, opacity:0, duration:1, ease:'power3.out'});
  $$('[data-count]', el).forEach(countUp);
}), {threshold:.25});
$$('.reveal,.stat,.ring').forEach(el => io.observe(el));

/* ---------------- WONDERS RING ---------------- */
{
  const stage = $('#ringStage'), ring = $('#ring3d'), cards = $$('.wcard', ring), n = cards.length, step = 360 / n;
  let angle = 0, radius = 400, cur = -1;
  const setRing = (anim) => hasGSAP ? gsap.to(ring, {z:-radius, rotationY:angle, duration:anim && !RM ? 1 : 0, ease:'expo.out', overwrite:true}) : (ring.style.transform = `translateZ(${-radius}px) rotateY(${angle}deg)`);
  function layout() {
    const cw = Math.max(170, Math.min(280, stage.clientWidth * .26)); stage.style.setProperty('--cw', cw + 'px');
    radius = Math.round(cw / 2 / Math.tan(Math.PI / n) * 1.25);
    cards.forEach((c, i) => { c.style.transform = `rotateY(${i * step}deg) translateZ(${radius}px)`; }); apply(false);
  }
  function apply(anim = true) {
    setRing(anim);
    const c = ((Math.round(-angle / step) % n) + n) % n;
    cards.forEach((el, i) => el.style.filter = i === c ? 'none' : 'saturate(.6) brightness(.9)');
    if (c === cur) return; cur = c; const w = WON[c];
    $('#rName').textContent = w.t; $('#rText').textContent = w.d;
    $('#wStrip').innerHTML = w.ns.map(m => `<button id="ph-${m}" data-open="${m}" data-list="w${c}" aria-label="${esc(P[m].t)}: ${esc(P[m].d)}">${imgTag(m)}</button>`).join('');
    if (hasGSAP && !RM) gsap.from('#wStrip button', {y:30, opacity:0, rotateX:-40, stagger:.08, duration:.6, ease:'back.out(1.6)'});
  }
  const go = d => { angle -= d * step; apply(); };
  window.__ringTo = i => { angle = -i * step; apply(); };
  $('#rPrev').addEventListener('click', () => go(-1)); $('#rNext').addEventListener('click', () => go(1));
  stage.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') go(-1); if (e.key === 'ArrowRight') go(1); });
  let sx = 0, sa = 0, moved = false, down = false;
  stage.addEventListener('pointerdown', e => { down = true; moved = false; sx = e.clientX; sa = angle; });
  addEventListener('pointermove', e => { if (!down) return; const d = e.clientX - sx; if (Math.abs(d) > 5) moved = true; angle = sa + d * .25; hasGSAP ? gsap.set(ring, {z:-radius, rotationY:angle, overwrite:true}) : (ring.style.transform = `translateZ(${-radius}px) rotateY(${angle}deg)`); });
  addEventListener('pointerup', () => { if (!down) return; down = false; if (moved) { angle = Math.round(angle / step) * step; apply(); } });
  ring.addEventListener('click', e => { const c = e.target.closest('.wcard'); if (!c || moved) return; const i = +c.dataset.i; if (i !== cur) { window.__ringTo(i); return; } openLB(WON[i].ns[0], WON[i].ns); });
  let vis = false; new IntersectionObserver(es => { vis = es[0].isIntersecting; }).observe(stage);
  if (!RM) setInterval(() => { if (vis && !down && !stage.matches(':hover') && !$('#lightbox').classList.contains('open')) go(1); }, 3600);
  new ResizeObserver(layout).observe(stage);
}

/* ---------------- FILTERS (GSAP Flip) ---------------- */
function flipFilter(items, test) {
  const state = hasGSAP ? Flip.getState(items) : null;
  items.forEach(it => it.classList.toggle('hidden', !test(it)));
  if (state && !RM) Flip.from(state, {duration:.7, ease:'power2.inOut', scale:true, absolute:true, onEnter:els => gsap.fromTo(els, {opacity:0, scale:.6}, {opacity:1, scale:1, duration:.6}), onLeave:els => gsap.to(els, {opacity:0, scale:.6, duration:.4})});
  hasGSAP && setTimeout(() => ScrollTrigger.refresh(), 800);
}
$('#lakeFilters').addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; $$('#lakeFilters .chip').forEach(x => x.classList.toggle('on', x === b)); const f = b.dataset.f; flipFilter($$('.lake'), it => f === 'all' || it.dataset.f === f); });
$('#animalFilters').addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; $$('#animalFilters .chip').forEach(x => x.classList.toggle('on', x === b)); const g = b.dataset.g; flipFilter($$('.acard'), it => g === 'all' || it.dataset.g === g); });
$('#colFilters').addEventListener('click', e => {
  const b = e.target.closest('.chip'); if (!b) return; $$('#colFilters .chip').forEach(x => x.classList.toggle('on', x === b));
  const c = b.dataset.c, items = $$('.ci'); items.forEach(it => it.classList.toggle('hidden', c !== 'all' && it.dataset.c !== c));
  const vis = items.filter(it => !it.classList.contains('hidden'));
  LISTS.all = vis.map(it => it.dataset.open); $('#colCount').textContent = vis.length;
  if (hasGSAP && !RM) gsap.fromTo(vis.slice(0, 30), {opacity:0, y:30}, {opacity:1, y:0, stagger:.02, duration:.5, ease:'power2.out'});
  hasGSAP && ScrollTrigger.refresh();
});
$$('.acard .flip').forEach(f => { const flip = e => { if (e.target.closest('.gal')) return; f.parentElement.classList.toggle('flipped'); }; f.addEventListener('click', flip); f.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f.parentElement.classList.toggle('flipped'); } }); });

/* ---------------- SEARCH ---------------- */
const q = $('#q'), res = $('#results');
q.addEventListener('input', () => {
  const v = q.value.trim().toLowerCase(); if (!v) { res.classList.remove('open'); return; }
  const hits = PHOTOS.filter(p => `${p.t} ${p.p} ${p.d} ${CATS[p.c]}`.toLowerCase().includes(v));
  res.innerHTML = hits.length ? hits.slice(0, 8).map(p => `<button data-hit="${p.n}"><img src="${T(p.n)}" alt=""><span>${esc(p.t)}<small>${esc(p.p)} · #${p.n}</small></span></button>`).join('') + (hits.length > 8 ? `<div class="none">${hits.length} matches — showing 8</div>` : '') : `<div class="none">No match for “${esc(q.value)}”. Try “lake”, “tiger” or “Hunza”.</div>`;
  res.classList.add('open');
});
res.addEventListener('click', e => { const b = e.target.closest('[data-hit]'); if (!b) return; res.classList.remove('open'); q.value = ''; goTo(b.dataset.hit); });
q.addEventListener('keydown', e => { if (e.key === 'Enter') { const b = $('[data-hit]', res); b && b.click(); } if (e.key === 'Escape') res.classList.remove('open'); });
document.addEventListener('click', e => { if (!e.target.closest('.search')) res.classList.remove('open'); });

let pkST = null;
function goTo(n) {
  const p = P[n]; if (!p) return;
  toast(`Flying to ${p.t}…`);
  if (p.c === 'pk' && pkST) {
    const el = document.getElementById('ph-' + n), track = $('#pkTrack'), dist = track.scrollWidth - innerWidth;
    scrollToY(pkST.start + Math.min(1, Math.max(0, (el.offsetLeft - innerWidth * .2) / dist)) * (pkST.end - pkST.start));
  } else scrollToEl($(CAT_EL[p.c]), -60);
  setTimeout(() => openLB(n, LISTS[p.c === 'wonders' ? 'w' + WON.findIndex(w => w.ns.includes(n)) : p.c === 'animals' ? 'an' + AN.findIndex(a => a.ns.includes(n)) : p.c] || [n]), 1700);
}
$('#surprise').addEventListener('click', () => goTo(PHOTOS[Math.floor(Math.random() * PHOTOS.length)].n));

/* ---------------- NEWSLETTER ---------------- */
$('#joinForm').addEventListener('submit', e => {
  e.preventDefault(); const v = $('#email').value.trim(), m = $('#formMsg');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) { m.textContent = 'Please enter a valid email address.'; hasGSAP && gsap.fromTo('#email', {x:-8}, {x:0, duration:.5, ease:'elastic.out(1,.3)'}); return; }
  m.textContent = 'Thanks! This is a front-end demo, so nothing was sent.'; $('#email').value = '';
});

/* ---------------- GSAP SCROLL SCENES ---------------- */
function scenes() {
  if (!hasGSAP || RM) return;
  splitMap.forEach((chars, el) => { if (el === heroH1) return; gsap.from(chars, {yPercent:120, rotateX:-90, opacity:0, transformOrigin:'50% 100%', stagger:.02, duration:.9, ease:'back.out(1.7)', scrollTrigger:{trigger:el, start:'top 85%'}}); });
  gsap.to('.hero-copy', {y:-120, opacity:.2, ease:'none', scrollTrigger:{trigger:'#hero', start:'top top', end:'bottom top', scrub:true}});
  gsap.to('.float-card', {y:i => -80 - i * 60, rotate:i => (i - 1) * 8, ease:'none', scrollTrigger:{trigger:'#hero', start:'top top', end:'bottom top', scrub:true}});
  ScrollTrigger.create({trigger:'#hero', start:'top top', end:'bottom top', scrub:true, onUpdate:s => globeAPI && globeAPI.setScroll(s.progress)});
  const sk = gsap.quickTo('#mq', 'skewX', {duration:.4}); ScrollTrigger.create({onUpdate:s => sk(Math.max(-12, Math.min(12, s.getVelocity() / -300)))});

  const mm = gsap.matchMedia();
  mm.add('(min-width:601px)', () => {
    const track = $('#pkTrack');
    const tween = gsap.to(track, {x:() => -(track.scrollWidth - innerWidth), ease:'none',
      scrollTrigger:{trigger:'#pakistan', pin:'.hpin', start:'top top', end:() => '+=' + (track.scrollWidth - innerWidth) * .9, scrub:1, invalidateOnRefresh:true, anticipatePin:1, onUpdate:s => gsap.set('.hbar span', {scaleX:s.progress})}});
    pkST = tween.scrollTrigger;
    $$('.pk img').forEach(im => gsap.fromTo(im, {xPercent:-8}, {xPercent:8, ease:'none', scrollTrigger:{trigger:im.parentElement, containerAnimation:tween, start:'left right', end:'right left', scrub:true}}));
    $$('.pk').forEach(pk => gsap.from(pk, {rotateY:-22, y:50, opacity:.25, transformPerspective:900, ease:'power2.out', scrollTrigger:{trigger:pk, containerAnimation:tween, start:'left 98%', end:'left 60%', scrub:true}}));
    return () => { pkST = null; };
  });

  gsap.to('.clip-reveal', {clipPath:'inset(0% 0% 0% 0% round 30px)', ease:'none', scrollTrigger:{trigger:'#alps', start:'top 80%', end:'top 10%', scrub:true}});
  gsap.to('.clip-reveal img', {scale:1, ease:'none', scrollTrigger:{trigger:'#alps', start:'top 80%', end:'center top', scrub:true}});
  gsap.from('#mhAcc .acc', {y:80, opacity:0, stagger:.08, duration:1, ease:'power3.out', scrollTrigger:{trigger:'#mhAcc', start:'top 85%'}});
  gsap.from('#lbCollage figure', {scale:.85, opacity:0, rotate:() => gsap.utils.random(-5, 5), stagger:.08, duration:1, ease:'back.out(1.4)', scrollTrigger:{trigger:'#lbCollage', start:'top 85%'}});
  gsap.from('.showcase', {rotateX:-25, y:120, opacity:0, transformPerspective:1200, transformOrigin:'50% 100%', duration:1.3, ease:'power3.out', scrollTrigger:{trigger:'.showcase', start:'top 85%'}});

  const ft = gsap.timeline({scrollTrigger:{trigger:'#forest', start:'top top', end:'bottom bottom', scrub:true}});
  ft.fromTo('.zoom-bg', {scale:1.35, filter:'blur(6px) saturate(1.1)'}, {scale:1, filter:'blur(0px) saturate(1.25)', ease:'none'}, 0)
    .fromTo('.forest-copy', {y:80, opacity:0}, {y:-40, opacity:1, ease:'power1.out'}, 0).fromTo('.rays', {opacity:.2}, {opacity:1, ease:'none'}, 0);
  const svg = $('.birds'), NS = 'http://www.w3.org/2000/svg';
  for (let i = 0; i < 6; i++) {
    const g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'bird');
    g.innerHTML = '<path class="wl" d="M0 0 Q-10 -12 -22 -6 Q-12 -4 0 0Z"/><path class="wr" d="M0 0 Q10 -12 22 -6 Q12 -4 0 0Z"/><ellipse cx="0" cy="0" rx="5" ry="2.4"/>';
    $$('path', g).forEach(p => p.style.animationDelay = (-i * .13) + 's'); svg.appendChild(g);
    gsap.set(g, {scale:.7 + Math.random() * .7});
    gsap.to(g, {motionPath:{path:'#flightPath', align:'#flightPath', alignOrigin:[.5, .5]}, y:(i % 3) * 26 - 26, x:i * 18, duration:12 + i * 1.3, delay:i * 1.6, repeat:-1, ease:'none'});
  }
  $$('.pcol').forEach((c, i) => gsap.fromTo(c, {yPercent:i === 1 ? -40 : 0}, {yPercent:i === 1 ? 0 : -40 + i * 6, ease:'none', scrollTrigger:{trigger:'.forest-mosaic', start:'top bottom', end:'bottom top', scrub:true}}));
  gsap.to('.sah-bg', {yPercent:12, ease:'none', scrollTrigger:{trigger:'#sahara', start:'top bottom', end:'bottom top', scrub:true}});
  gsap.from('#sahCards figure', {y:80, rotate:0, opacity:0, stagger:.15, duration:1, ease:'back.out(1.6)', scrollTrigger:{trigger:'#sahCards', start:'top 90%'}});

  /* ocean dive */
  const top = [[95, 224, 255], [40, 190, 240], [0, 145, 213], [0, 70, 135], [3, 30, 75], [2, 12, 34]];
  const bot = [[0, 145, 213], [0, 120, 190], [0, 95, 165], [0, 38, 88], [1, 12, 40], [0, 3, 12]];
  const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
  let curZ = 0; const NZ = ZONES.length;
  ScrollTrigger.create({trigger:'#ocean', start:'top top', end:'bottom bottom', scrub:true, onUpdate:s => {
    const p = s.progress * NZ, zi = Math.min(NZ - 1, Math.floor(p)), f = Math.min(1, p - zi), r = ZONES[zi].range;
    const depth = Math.round(r[0] + (r[1] - r[0]) * f);
    $('#depthVal').textContent = depth.toLocaleString(); $('#depthBar').style.width = (depth / 10935 * 100) + '%';
    const nz = Math.min(NZ - 1, zi + 1);
    $('.ocean-sticky').style.setProperty('--oc', `linear-gradient(180deg,rgb(${mix(top[zi], top[nz], f)}),rgb(${mix(bot[zi], bot[nz], f)}))`);
    if (zi !== curZ) { curZ = zi; $('#zoneName').textContent = ZONES[zi].name; $('#zoneText').textContent = ZONES[zi].txt; $$('.zone').forEach(z => z.classList.toggle('on', +z.dataset.z === zi)); }
  }});
  /* zone slideshows */
  setInterval(() => {
    const z = $(`.zone[data-z="${curZ}"]`); if (!z) return; const ims = $$('.zimgs img', z); if (ims.length < 2) return;
    const k = ims.findIndex(x => x.classList.contains('on')), nk = (k + 1) % ims.length;
    ims.forEach(x => x.classList.remove('prev')); ims[k].classList.replace('on', 'prev'); ims[nk].classList.add('on');
    $$('.zdots i', z).forEach((d, i) => d.classList.toggle('on', i === nk));
    const n = ims[nk].dataset.open; $('.zcap', z).textContent = `${P[n].t} · ${P[n].d}`;
  }, 2600);

  gsap.from('#ringStage', {rotateX:35, y:80, opacity:0, transformPerspective:1400, duration:1.4, ease:'power3.out', scrollTrigger:{trigger:'#ringStage', start:'top 80%'}});
  gsap.from('.lake', {y:80, opacity:0, rotate:() => gsap.utils.random(-4, 4), stagger:.06, duration:1, ease:'power3.out', scrollTrigger:{trigger:'#lakeGrid', start:'top 80%'}});
  gsap.fromTo('.aurora > img', {scale:1.2}, {scale:1, ease:'none', scrollTrigger:{trigger:'.aurora', start:'top bottom', end:'bottom top', scrub:true}});
  gsap.from('.aur-insets figure', {y:120, rotate:i => i ? 8 : -8, opacity:0, stagger:.15, duration:1.2, ease:'power3.out', scrollTrigger:{trigger:'.aur-insets', start:'top 95%'}});
  ScrollTrigger.batch('.ci', {start:'top 95%', batchMax:12, onEnter:b => gsap.fromTo(b, {y:40, opacity:0}, {y:0, opacity:1, stagger:.03, duration:.6, ease:'power2.out', overwrite:true})});
  $$('.links a').forEach(a => { const s = $(a.getAttribute('href')); s && ScrollTrigger.create({trigger:s, start:'top center', end:'bottom center', onToggle:st => a.classList.toggle('on', st.isActive)}); });
  if (!CSS.supports('animation-timeline:scroll()')) gsap.to('#progress', {scaleX:1, ease:'none', scrollTrigger:{start:0, end:'max', scrub:true}});
}

/* ---------------- PRELOADER → INTRO ---------------- */
function intro() {
  const heroChars = splitMap.get(heroH1) || [];
  $$('.hero-stats [data-count]').forEach(countUp);
  if (!hasGSAP || RM) { $('#loader').remove(); return; }
  gsap.timeline()
    .to('#loader', {clipPath:'circle(0% at 50% 50%)', duration:1, ease:'expo.inOut', onComplete:() => $('#loader').remove()})
    .from('#globe', {scale:.4, opacity:0, rotate:-30, duration:1.6, ease:'expo.out'}, '-=.6')
    .from(heroChars, {yPercent:130, rotateZ:12, opacity:0, stagger:.03, duration:1, ease:'back.out(2)'}, '-=1.3')
    .from('.hero-copy .kicker,.hero-copy .lead,.cta,.hero-stats li', {y:30, opacity:0, stagger:.08, duration:.8, ease:'power3.out'}, '-=.7')
    .from('.float-card', {scale:0, rotate:i => (i - 1) * 25, opacity:0, stagger:.12, duration:1, ease:'elastic.out(1,.6)'}, '-=.8');
  globeAPI && globeAPI.spin(.06);
  gsap.to(heroChars, {backgroundPosition:'100% 0', duration:6, ease:'none', repeat:-1, yoyo:true, stagger:{each:.05}});
  $('.scroll-cue').animate([{transform:'translate(-50%,0)'}, {transform:'translate(-50%,8px)'}], {duration:1200, iterations:Infinity, direction:'alternate', easing:'ease-in-out'});
}
(function preload() {
  const pre = $$('img[data-pre]'), bar = $('.ld-bar i'), pct = $('.ld-pct'); let done = 0, shown = 0; const t0 = performance.now();
  const tick = () => {
    const target = Math.min(1, (done / pre.length) * .8 + Math.min(1, (performance.now() - t0) / 1500) * .2);
    shown += (target - shown) * .15; bar.style.width = shown * 100 + '%'; pct.textContent = Math.round(shown * 100) + '%';
    if (shown > .985 || performance.now() - t0 > 4500) { bar.style.width = '100%'; pct.textContent = '100%'; setTimeout(() => { scenes(); intro(); paintFavs(); hasGSAP && ScrollTrigger.refresh(); window.__ready = true; }, 150); return; }
    requestAnimationFrame(tick);
  };
  pre.forEach(im => { if (im.complete) done++; else { im.addEventListener('load', () => done++); im.addEventListener('error', () => done++); } });
  requestAnimationFrame(tick);
})();
paintFavs();
addEventListener('load', () => hasGSAP && ScrollTrigger.refresh());
}
