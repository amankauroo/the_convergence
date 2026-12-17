import { initTree } from './tree.js';
import { initChatbot } from './chatbot.js';

const D = window.MARVEL_DATA;
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const isMobile = () => innerWidth < 900;

const PAL = ['#38bdf8', '#fb923c', '#a855f7', '#fb7185', '#facc15', '#2dd4bf', '#818cf8', '#f472b6'];
const TRUNK = '#3ae68c', MCU = 'mcu-sacred';
const X0 = 1984, X1 = 2029, DOOM_X = 2026.96;
const CORE = [MCU, 'fox-xmen', 'ff-first-steps', 'raimi-spider', 'webb-spider', 'spider-verse', 'sony-spider-adjacent'];
const MCU_KEY_EVENTS = ['iron-man', 'avengers-2012', 'civil-war', 'infinity-war', 'endgame', 'loki-s1', 'no-way-home', 'multiverse-madness', 'loki-s2', 'deadpool-wolverine', 'thunderbolts', 'visionquest'];
const SHORT = {
  'mcu-sacred': 'Earth-616 / MCU',
  'fox-xmen': 'Fox X-Men · 10005',
  'ff-first-steps': 'Fantastic Four · 828',
  'raimi-spider': 'Raimi Spider-Man',
  'webb-spider': 'Webb Spider-Man',
  'sony-spider-adjacent': 'Sony SSU',
  'spider-verse': 'Spider-Verse · 1610B',
  'xmen-97-animated': "X-Men '97 · 92131"
};

const films = D.films;
const filmById = Object.fromEntries(films.map(f => [f.id, f]));
const used = new Set(films.map(f => f.universe_id));
const unis = D.universes.filter(u => used.has(u.id))
  .map(u => ({ ...u, films: films.filter(f => f.universe_id === u.id).sort((a, b) => a.release_year - b.release_year || a.title.localeCompare(b.title)) }))
  .sort((a, b) => {
    const r = u => { const k = CORE.indexOf(u.id); return k < 0 ? 99 : k; };
    return r(a) - r(b) || b.films.length - a.films.length;
  })
  .map((u, i) => ({ ...u, i, color: u.id === MCU ? TRUNK : PAL[(i - 1) % PAL.length] }));
const byId = Object.fromEntries(unis.map(u => [u.id, u]));
const uname = u => (u?.name || '').replace(/\s*\(.*?\)/g, '');

const LINK = {
  crossover: 'Crossover',
  tease_or_cameo: 'Tease / Cameo',
  intra_franchise_multiverse: 'Multiverse Web',
  doomsday_convergence: 'Doomsday Apex'
};
const STATUS = { high: 'Stable', medium: 'Variant', low: 'Ambiguous' };
const R = window.RECAPS || {}, UNI = window.UNIABOUT || {};
const POSTERS = window.POSTERS || {}, ACTORS = window.ACTORS || {};
const KB = window.KNOWLEDGE_BASE || null;
const ESSENTIAL_IDS = new Set(KB?.watchlist_tiers?.find(t => t.tier === 'essential')?.items || []);
const doomsdayConvs = D.doomsday_convergences || [];
const allConvs = [...D.connections, ...doomsdayConvs];
const convById = Object.fromEntries(allConvs.map(c => [c.id, c]));

const state = {
  uid: null, fid: null, cid: null, branchExpanded: false, branchScrollLeft: 0,
  era: 'all', med: 'all', conv: true, twig: true, doom: false,
  set: 'core', year: X1, allEv: false, tlFilter: 'all', tlUni: ''
};
let three = null;
let chatbot = null;
const navigationHistory = [];

/* ---------- Media Helpers (Official Posters + Wikimedia Commons Actor Photos) ---------- */
const posterUrl = id => (POSTERS[id] ? `./${POSTERS[id]}` : '');
function actorPhotoUrl(actorName) {
  if (!actorName) return '';
  if (ACTORS[actorName]) return `./${ACTORS[actorName]}`;
  for (const part of String(actorName).split(/\s*&\s*|\s*,\s*/)) {
    const clean = part.replace(/\s*\(.*?\)/g, '').trim();
    if (ACTORS[clean]) return `./${ACTORS[clean]}`;
  }
  return '';
}
const initials = name => esc(String(name || '?').split(/[ \/(]/).filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase());

function fallbackPosterSvg(title, year) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="360" viewBox="0 0 240 360"><rect width="240" height="360" fill="#082821"/><text x="120" y="170" fill="#7effc5" font-family="Arial,sans-serif" font-size="16" font-weight="700" text-anchor="middle">${esc(title.slice(0, 22))}</text><text x="120" y="200" fill="#f0c25b" font-family="Arial,sans-serif" font-size="14" text-anchor="middle">${year || ''}</text></svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}
function posterImgTag(id, title, year, cls = '', loading = 'lazy') {
  const src = posterUrl(id), fb = fallbackPosterSvg(title, year);
  return `<img class="${cls}" src="${src || fb}" data-fb="${fb}" alt="${esc(title)} key art" loading="${loading}" decoding="async" onerror="this.onerror=null;this.src=this.dataset.fb">`;
}
function actorAvatarHtml(actorName, charName, photoOverride = '') {
  const photo = photoOverride ? `./${photoOverride}` : actorPhotoUrl(actorName);
  if (photo) {
    return `<span class="av"><img src="${esc(photo)}" alt="${esc(actorName || charName)}" loading="lazy" decoding="async" onerror="this.remove()"></span>`;
  }
  return `<span class="av" aria-hidden="true">${initials(charName || actorName)}</span>`;
}

/* ---------- Watched Readiness Tracker (localStorage) ---------- */
const STORAGE_KEY = 'convergence_watched_v1';
let watched = new Set();
try {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  if (Array.isArray(saved)) watched = new Set(saved.filter(id => filmById[id]));
} catch { /* ignore */ }

const isWatched = id => watched.has(id);
function toggleWatched(id) {
  if (!filmById[id]) return;
  if (watched.has(id)) watched.delete(id); else watched.add(id);
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify([...watched])); } catch { /* ignore */ }
  renderPrepSide();
  renderPanel();
  if (document.body.dataset.view === 'timeline') renderTimeline();
  if (document.body.dataset.view === 'knowledge' && kbTab === 'doomsday') renderKBBody();
}
function readinessStats() {
  const essDone = [...ESSENTIAL_IDS].filter(id => watched.has(id)).length;
  const essTotal = ESSENTIAL_IDS.size || 12;
  const allDone = watched.size;
  const pct = Math.round((essDone / essTotal) * 100);
  return { essDone, essTotal, allDone, pct };
}
function renderPrepSide() {
  const box = $('#prep-side');
  if (!box) return;
  const { essDone, essTotal, allDone, pct } = readinessStats();
  box.innerHTML = `<div class="prep-top"><b>Doomsday Ready</b><span>${essDone}/${essTotal} Core (${pct}%)</span></div>
    <div class="pbar"><i style="width:${pct}%"></i></div>
    <small style="display:block;margin-top:.32rem">${allDone} of ${films.length} titles watched</small>
    <div class="prep-btns"><button type="button" data-open-kb="doomsday">Open Watchlist</button></div>`;
}

/* ---------- Mobile Filter Drawer & Dossier Sheet Helpers ---------- */
function setFiltersDrawer(open) {
  document.body.classList.toggle('filters-open', open);
  $('#drawer-backdrop').hidden = !open;
}
function setMobileSheet(open) {
  document.body.classList.toggle('mobile-detail-open', open);
  if (open) $('#detail')?.scrollTo({ top: 0 });
  if (typeof updateBackButton === 'function') updateBackButton();
}

/* ---------- Film / Series Dossier Card (with Official Key Art + Real Actor Portraits + Stepper) ---------- */
function filmCard(f, u) {
  const r = R[f.id] || {};
  const meta = r.meta || {};
  const watchedOn = isWatched(f.id);
  const pSrc = posterUrl(f.id) || fallbackPosterSvg(f.title, f.release_year);

  const stats = [];
  if (meta.rotten_tomatoes_percent != null) stats.push(`<span class="stat-pill rt">${meta.rotten_tomatoes_percent}% RT</span>`);
  if (meta.metacritic != null) stats.push(`<span class="stat-pill">${meta.metacritic} Meta</span>`);
  if (meta.cinemascore) stats.push(`<span class="stat-pill">Grade ${esc(meta.cinemascore)}</span>`);
  if (meta.runtime_minutes) {
    const hrs = Math.floor(meta.runtime_minutes / 60), mins = meta.runtime_minutes % 60;
    stats.push(`<span class="stat-pill">${hrs ? `${hrs}h ${mins}m` : `${mins}m`}</span>`);
  }
  if (typeof meta.worldwide_box_office_usd === 'number') {
    const bo = meta.worldwide_box_office_usd >= 1e9
      ? `$${(meta.worldwide_box_office_usd / 1e9).toFixed(2)}B`
      : `$${Math.round(meta.worldwide_box_office_usd / 1e6)}M`;
    stats.push(`<span class="stat-pill bo">${bo}</span>`);
  } else if (meta.episodes) {
    stats.push(`<span class="stat-pill bo">${esc(meta.episodes.split('(')[0].trim())}</span>`);
  }

  const tierBadge = r.dt ? `<span class="badge badge-gold">Doomsday ${esc(r.dt)}</span>` : '';
  const medBadge = f.medium === 'series' ? '<span class="badge badge-series">Disney+ Series</span>' : `<span class="badge">${esc(f.medium.replace('_', ' '))}</span>`;

  const hero = `<div class="poster-hero">
    <div class="poster-backdrop" style="background-image:url('${esc(pSrc)}')"></div>
    <div class="poster-hero-inner">
      ${posterImgTag(f.id, f.title, f.release_year, 'poster-img', 'eager')}
      <div class="poster-meta-col">
        <div>${medBadge} ${tierBadge}</div>
        <h4>${esc(f.title)}</h4>
        <small style="color:var(--muted)">${esc(meta.release_date_us || f.release_year)} &middot; ${esc(f.production_or_distributing_studio)}</small>
        ${meta.in_universe_timeline ? `<small style="color:var(--cyan);font-weight:600">In-Universe: ${esc(meta.in_universe_timeline)}</small>` : ''}
        ${stats.length ? `<div class="stat-pills">${stats.join('')}</div>` : ''}
        <button type="button" class="watch-btn" data-watch="${esc(f.id)}" aria-pressed="${watchedOn}" style="justify-self:start">${watchedOn ? '&#10003; Watched' : '+ Mark Watched'}</button>
      </div>
    </div>
  </div>`;

  const facts = Object.entries(meta).map(([k, v]) => {
    const label = k.replace(/_usd$/, '').replace(/_percent$/, ' %').replace(/_/g, ' ');
    let val = esc(v);
    if (k === 'worldwide_box_office_usd' && typeof v === 'number') val = '$' + v.toLocaleString('en-US');
    else if (k === 'rotten_tomatoes_percent') val = `${v}%`;
    return [label, val];
  });
  const extra = [
    r.phase ? ['Phase', `Phase ${r.phase}`] : null,
    r.saga ? ['Saga', esc(r.saga)] : null,
    ...facts,
    ['Continuity', esc(f.continuity_confidence)]
  ].filter(Boolean).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${v}</dd>`).join('');

  const cast = r.c?.length
    ? `<h4>Principal cast &amp; story impact</h4><ul class="chars">${r.c.map(entry => {
        const [charName, actorName, desc, photo] = entry.length >= 3 ? entry : [entry[0], '', entry[1], ''];
        return `<li>${actorAvatarHtml(actorName, charName, photo)}<span><b>${esc(charName)}</b>${actorName ? `<span class="actor-sub">${esc(actorName)}</span>` : ''}${esc(desc)}</span></li>`;
      }).join('')}</ul>`
    : '';

  const events = r.key_events?.length ? `<h4>Key events</h4><ul>${r.key_events.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : '';
  const credits = r.credits_scenes?.length ? `<h4>Post-credit scenes</h4><ul>${r.credits_scenes.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : '';
  const themes = r.themes?.length ? `<h4>Themes</h4><p>${r.themes.map(esc).join(' &middot; ')}</p>` : '';
  const quoteBox = r.q ? `<blockquote class="quote-banner">&ldquo;${esc(r.q)}&rdquo;</blockquote>` : '';
  const whyBox = r.w ? `<div class="why-box"><b>Why It Matters</b><p>${esc(r.w)}</p>${r.an ? `<small>${esc(r.an)}</small>` : ''}</div>` : '';
  const wcBox = r.wc
    ? `<div class="wc-box">
        <span class="eyebrow">${esc(r.wc.branch_position || 'Watch-Order Guide')}</span>
        <p>${esc(r.wc.guide_note || '')}</p>
        ${r.wc.prerequisites?.length ? `<div class="wc-row"><b>Watch before:</b> ${r.wc.prerequisites.map(p => `<button type="button" class="wc-pill" data-f="${p.id}">${esc(p.title)} (${p.year})</button>`).join('')}</div>` : ''}
        ${r.wc.leads_into?.length ? `<div class="wc-row"><b>Leads into:</b> ${r.wc.leads_into.map(p => `<button type="button" class="wc-pill" data-f="${p.id}">${esc(p.title)} (${p.year})</button>`).join('')}</div>` : ''}
      </div>` : '';
  const locsBox = r.locs?.length ? `<h4>Key locations</h4><div class="loc-pills">${r.locs.map(l => `<span>${esc(l)}</span>`).join('')}</div>` : '';
  const eggsBox = (r.eggs?.length || r.ci)
    ? `<h4>Comic Blueprint &amp; Easter Eggs</h4>${r.ci ? `<p class="comic-ref"><strong>Comic Source:</strong> ${esc(r.ci)}</p>` : ''}${r.eggs?.length ? `<ul>${r.eggs.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}`
    : '';
  const doomBox = r.d && (r.dp || r.dt)
    ? `<p class="doom"><b>Road to Doomsday${r.dt ? ` &middot; ${esc(r.dt.toUpperCase())}` : ''}</b>${esc(r.d)}</p>`
    : (r.d ? `<h4>Archive context</h4><p>${esc(r.d)}</p>` : '');
  const endgameBox = r.e ? `<h4>Saga connection</h4><p>${esc(r.e)}</p>` : '';

  // Previous / Next stepper along this branch
  const idx = u.films.findIndex(x => x.id === f.id);
  const prevF = idx > 0 ? u.films[idx - 1] : null;
  const nextF = idx >= 0 && idx < u.films.length - 1 ? u.films[idx + 1] : null;
  const stepper = (prevF || nextF)
    ? `<div class="stepper">
        ${prevF ? `<button type="button" data-f="${prevF.id}"><small>&larr; Previous (${prevF.release_year})</small><b>${esc(prevF.title)}</b></button>` : '<span></span>'}
        ${nextF ? `<button type="button" class="next" data-f="${nextF.id}"><small>Next (${nextF.release_year}) &rarr;</small><b>${esc(nextF.title)}</b></button>` : '<span></span>'}
      </div>` : '';

  const srcFoot = `<p class="src-foot">${esc(r.facts_verification || 'Verified archive entry')}${r.source_url ? ` &middot; <a href="${esc(r.source_url)}" target="_blank" rel="noopener noreferrer">Article &#8599;</a>` : ''}${r.poster_src ? ` &middot; <a href="${esc(r.poster_src)}" target="_blank" rel="noopener noreferrer">Key art source &#8599;</a>` : ''} &middot; <a href="./sources.html">All credits</a></p>`;

  return `<div class="film">${hero}${quoteBox}<h4>Synopsis</h4><p>${esc(r.s || f.notes)}</p>${whyBox}${doomBox}${wcBox}${cast}${events}${credits}${locsBox}${eggsBox}${endgameBox}${r.i && r.i !== r.e ? `<h4>Continuity links</h4><p>${esc(r.i)}</p>` : ''}${themes}<dl>${extra}</dl>${stepper}${srcFoot}</div>`;
}

const EARTH_CODES = {
  'mcu-sacred': '616', 'fox-xmen': '10005', 'ff-first-steps': '828', 'raimi-spider': '96283',
  'webb-spider': '120703', 'spider-verse': '1610B', 'sony-spider-adjacent': '688B',
  'xmen-97-animated': '92131', 'fox-xmen-future': '2029', 'blade': 'BLADE',
  'fox-fantastic-four': 'FF05', 'fox-fantastic-four-2015': 'FF15', 'fox-daredevil': 'DD03',
  'ghost-rider': 'GR07', 'punisher-2004': 'PN04', 'punisher-war-zone': 'PN08',
  'lee-hulk': 'HK03', 'howard-duck': '1986', 'big-hero-6': 'BH6', 'new-mutants': 'NM20'
};
function orbHtml(u) {
  const code = EARTH_CODES[u?.id] || 'ALT';
  return `<img src="./assets/earth-blue-marble.jpg" alt="Earth-${esc(code)} globe emblem" loading="eager"><span class="orb-tag">${esc(code)}</span>`;
}
function fmtMins(totalMins) {
  const h = Math.floor(totalMins / 60), m = totalMins % 60;
  return h ? `${h}h ${m}m` : `${m}m`;
}

function matchesFilters(f) {
  if (state.era !== 'all' && Math.floor(f.release_year / 10) * 10 !== +state.era) return false;
  if (state.med === 'series' && f.medium !== 'series') return false;
  if (state.med === 'film' && f.medium === 'series') return false;
  if (f.release_year > state.year) return false;
  return true;
}

/* ---------- Redesigned Sub-Branch Dock (Poster Rail) & Expanded Tree ---------- */
function renderBranchView() {
  const panel = $('#branch-view'), stage = $('#stage');
  if (!panel || !stage) return;
  const u = three && state.uid ? byId[state.uid] : null;
  const active = !!u;
  panel.hidden = !active;
  stage.classList.toggle('has-dock', active);
  stage.classList.toggle('branch-expanded', active && state.branchExpanded);
  if (!u) { panel.replaceChildren(); return; }

  const movies = u.films.filter(f => matchesFilters(f) && (!state.doom || R[f.id]?.dp));
  const range = movies.length ? `${movies[0].release_year}–${movies[movies.length - 1].release_year}` : '';
  const expanded = state.branchExpanded;

  panel.style.setProperty('--c', u.color);

  const headHtml = `<header class="branch-head">
    <div class="branch-head-info">
      <span class="eyebrow">Isolated Branch${u.id === MCU ? ' &middot; Sacred Timeline Trunk' : ''}</span>
      <h2 tabindex="-1">${esc(uname(u))}</h2>
      <p>${movies.length} ${movies.length === 1 ? 'title' : 'titles'}${range ? ` &middot; ${range}` : ''} &middot; Tap any poster to inspect full dossier</p>
    </div>
    <div class="branch-actions">
      <button type="button" class="btn-scroll" data-branch-scroll="-320" aria-label="Scroll left">&lsaquo;</button>
      <button type="button" class="btn-scroll" data-branch-scroll="320" aria-label="Scroll right">&rsaquo;</button>
      <button type="button" class="btn-gold mobile-only" data-open-mobile-sheet>Details &uarr;</button>
      <button type="button" class="desktop-only" data-branch-expand>${expanded ? 'Dock to 3D' : 'Expand Tree'}</button>
      <button type="button" data-branch-home>Unfold All</button>
    </div>
  </header>`;

  if (!movies.length) {
    panel.innerHTML = `${headHtml}<p class="note" style="padding:.6rem .2rem">No titles match the active Era / Medium / Doomsday filter on this branch.</p>`;
    return;
  }

  if (!expanded) {
    // DOCKED MODE: Crisp horizontal poster-node rail (ZERO clipping!)
    const cards = movies.map(f => {
      const isDoom = !!R[f.id]?.dp, w = isWatched(f.id), cur = state.fid === f.id;
      return `<button type="button" class="dock-card${isDoom ? ' is-doom' : ''}" data-dock-f="${f.id}" aria-current="${cur}" title="${esc(`${f.title} (${f.release_year})`)}">
        <span class="dock-poster-wrap">
          ${posterImgTag(f.id, f.title, f.release_year, '', 'lazy')}
          ${isDoom ? '<span class="dock-pip" title="Doomsday Path">&#9733;</span>' : ''}
          ${w ? '<span class="dock-pip ok" title="Watched">&#10003;</span>' : ''}
        </span>
        <span class="dock-yr">${f.release_year}</span>
        <span class="dock-ttl">${esc(f.title)}</span>
      </button>`;
    }).join('');
    panel.innerHTML = `${headHtml}<div class="dock-viewport" tabindex="0" role="region" aria-label="${esc(uname(u))} filmstrip timeline"><div class="dock-rail">${cards}</div></div>`;
    const vp = panel.querySelector('.dock-viewport');
    if (vp) {
      vp.scrollLeft = state.branchScrollLeft || 0;
      const curCard = state.fid ? vp.querySelector(`.dock-card[data-dock-f="${CSS.escape(state.fid)}"]`) : null;
      if (curCard) curCard.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      vp.addEventListener('scroll', () => { state.branchScrollLeft = vp.scrollLeft; }, { passive: true });
    }
    return;
  }

  // EXPANDED MODE: Full-stage spacious braided Yggdrasil SVG with pixel-locked circular poster medallions!
  const pitch = 176;
  const height = 470;
  const width = Math.max(960, movies.length * pitch + 180);
  const branchY = x => height / 2 + Math.sin(x / 340) * 16 + Math.sin(x / 820) * 8;
  const sampleCubic = (p0, p1, p2, p3, steps) => Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps, mt = 1 - t;
    return {
      x: mt ** 3 * p0.x + 3 * mt ** 2 * t * p1.x + 3 * mt * t ** 2 * p2.x + t ** 3 * p3.x,
      y: mt ** 3 * p0.y + 3 * mt ** 2 * t * p1.y + 3 * mt * t ** 2 * p2.y + t ** 3 * p3.y
    };
  });
  const taperedPath = (samples, startW, endW) => {
    const left = [], right = [];
    samples.forEach((pt, i) => {
      const prev = samples[Math.max(0, i - 1)], next = samples[Math.min(samples.length - 1, i + 1)];
      const dx = next.x - prev.x, dy = next.y - prev.y, len = Math.hypot(dx, dy) || 1;
      const t = i / Math.max(samples.length - 1, 1);
      const hw = (startW + (endW - startW) * t ** 0.44) / 2;
      left.push({ x: pt.x - dy / len * hw, y: pt.y + dx / len * hw });
      right.push({ x: pt.x + dy / len * hw, y: pt.y - dx / len * hw });
    });
    return `M${[...left, ...right.reverse()].map(p => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join('L')}Z`;
  };

  const points = [{ x: 46, y: branchY(46) }], twigPaths = [], knotMarks = [], branchItems = [], eraMarks = [];
  let lastDecade = null;
  movies.forEach((f, i) => {
    const x = 104 + (i + 0.5) * (width - 208) / Math.max(movies.length, 1);
    const y = branchY(x);
    const decade = Math.floor(f.release_year / 10) * 10;
    if (decade !== lastDecade) {
      lastDecade = decade;
      eraMarks.push(`<line class="era-tick" x1="${(x - 46).toFixed(1)}" y1="18" x2="${(x - 46).toFixed(1)}" y2="${height - 18}"/><text class="era-label" x="${(x - 38).toFixed(1)}" y="30">${decade}S</text>`);
    }
    const side = i % 2 === 0 ? 1 : -1;
    const len = 96 + ((i * 19) % 3) * 16;
    const tipX = x + (side > 0 ? 28 : 22);
    const tipY = y - side * len;
    points.push({ x, y });
    const twigS = sampleCubic(
      { x, y },
      { x: x + 16, y: y - side * len * 0.25 },
      { x: tipX - 10, y: tipY + side * len * 0.34 },
      { x: tipX, y: tipY },
      16
    );
    const progress = (x - 46) / Math.max(1, width - 92);
    const tw = Math.max(5.5, (18 - 11 * progress ** 0.44) * 0.56);
    const isDoom = !!R[f.id]?.dp;
    twigPaths.push(`<path class="movie-twig-glow" d="${taperedPath(twigS, tw + 7, 4.2)}"/><path class="movie-twig${isDoom ? ' is-doom' : ''}" d="${taperedPath(twigS, tw, 2.2)}"/>`);
    knotMarks.push(`<circle class="movie-knot${isDoom ? ' is-doom' : ''}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(tw * 0.55).toFixed(1)}"/>`);
    branchItems.push(`<li class="movie-branch" data-side="${side > 0 ? 'up' : 'down'}">
      <button type="button" class="movie-stop" style="left:${tipX.toFixed(1)}px;top:${tipY.toFixed(1)}px" data-dock-f="${f.id}" aria-current="${state.fid === f.id}" aria-label="${esc(`${f.title} (${f.release_year})`)}">
        <span class="movie-medallion" style="--nc:${isDoom ? '#f0c25b' : u.color}">${posterImgTag(f.id, f.title, f.release_year, '', 'lazy')}</span>
        <span class="movie-label"><span class="movie-title">${esc(f.title)}</span><span class="movie-year">${f.release_year}${isDoom ? ' &middot; &#9733;' : ''}</span></span>
      </button>
    </li>`);
  });
  points.push({ x: width - 46, y: branchY(width - 46) });
  const branchSamples = [points[0]];
  points.slice(1).forEach((p, i) => {
    const prev = points[i], before = points[Math.max(0, i - 1)], after = points[Math.min(points.length - 1, i + 2)];
    branchSamples.push(...sampleCubic(prev, { x: prev.x + (p.x - before.x) / 6, y: prev.y + (p.y - before.y) / 6 }, { x: p.x - (after.x - prev.x) / 6, y: p.y - (after.y - prev.y) / 6 }, p, 10).slice(1));
  });
  const coreD = 'M' + branchSamples.map(pt => `${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`).join('L');
  const waves = Math.max(6, Math.round(width / 260));
  const filamentD = 'M' + branchSamples.map((pt, i) => {
    const t = i / Math.max(1, branchSamples.length - 1);
    return `${pt.x.toFixed(1)} ${(pt.y + Math.sin(t * Math.PI * waves) * 11 * (1 - t * 0.45)).toFixed(1)}`;
  }).join('L');

  panel.innerHTML = `${headHtml}<div class="movie-tree-viewport" tabindex="0" role="region" aria-label="Expanded horizontal tree for ${esc(uname(u))}">
    <div class="movie-tree" style="--c:${u.color};width:${width}px;height:${height}px">
      <svg class="movie-tree-art" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" aria-hidden="true">
        ${eraMarks.join('')}
        <path class="movie-limb-glow" d="${taperedPath(branchSamples, 44, 15)}"/>
        <path class="movie-limb-path" d="${taperedPath(branchSamples, 22, 6)}"/>
        <path class="movie-limb-core" d="${coreD}"/>
        <path class="movie-limb-filament" d="${filamentD}"/>
        ${twigPaths.join('')}
        ${knotMarks.join('')}
      </svg>
      <span class="movie-tree-root" style="left:46px;top:${branchY(46).toFixed(1)}px" aria-hidden="true"></span>
      <ol class="movie-twigs">${branchItems.join('')}</ol>
    </div>
  </div>`;
  const vp = panel.querySelector('.movie-tree-viewport');
  if (vp) {
    vp.scrollLeft = state.branchScrollLeft || 0;
    const curStop = state.fid ? vp.querySelector(`.movie-stop[data-dock-f="${CSS.escape(state.fid)}"]`) : null;
    if (curStop) curStop.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    vp.addEventListener('scroll', () => { state.branchScrollLeft = vp.scrollLeft; }, { passive: true });
  }
}

/* ---------- Convergence Dossier Card (Shown When Clicking Any Convergence Arc!) ---------- */
function convergenceCard(c) {
  const src = byId[c.source_universe], tgt = byId[c.target_universe];
  const isDoomApex = c.type === 'doomsday_convergence';
  const isSame = src && tgt && src.id === tgt.id;
  const accent = isDoomApex ? '#f0c25b' : c.type === 'crossover' ? '#38d9ff' : c.type === 'tease_or_cameo' ? '#ff79d6' : '#a855f7';
  const ev = filmById[c.event_film_id];
  const badgeCls = isDoomApex ? 'badge-gold' : c.type === 'crossover' ? 'badge-series' : '';

  const bridgeHtml = isSame
    ? `<div class="conv-bridge single" style="--cc:${accent}">
        <button type="button" class="conv-uni" data-u="${src.id}" style="--c:${src.color}">
          <span class="orb orb-sm">${orbHtml(src)}</span>
          <b>${esc(SHORT[src.id] || uname(src))}</b>
          <small>${esc(src.earth_label || 'Multiverse Hub')}</small>
        </button>
        <div class="conv-mech-pill"><strong>Internal Poly-Multiverse Web</strong><small>${esc(c.mechanism || 'Interdimensional Web')}</small></div>
      </div>`
    : `<div class="conv-bridge" style="--cc:${accent}">
        <button type="button" class="conv-uni" data-u="${src.id}" style="--c:${src.color}" title="Isolate ${esc(uname(src))}">
          <span class="orb orb-sm">${orbHtml(src)}</span>
          <span class="conv-role">Origin</span>
          <b>${esc(SHORT[src.id] || uname(src))}</b>
          <small>${esc(src.earth_label || '')}</small>
        </button>
        <div class="conv-arrow" aria-hidden="true">
          <span class="conv-arrow-line"></span>
          <span class="conv-arrow-ico">&#8644;</span>
          <span class="conv-arrow-lbl">${esc(LINK[c.type] || 'Convergence')}</span>
        </div>
        <button type="button" class="conv-uni" data-u="${tgt.id}" style="--c:${tgt.color}" title="Isolate ${esc(uname(tgt))}">
          <span class="orb orb-sm">${orbHtml(tgt)}</span>
          <span class="conv-role">${isDoomApex ? 'Collision Point' : 'Converges Into'}</span>
          <b>${esc(SHORT[tgt.id] || uname(tgt))}</b>
          <small>${esc(tgt.earth_label || '')}</small>
        </button>
      </div>`;

  const eventCard = ev
    ? `<button type="button" class="conv-event-card" data-f="${ev.id}">
        ${posterImgTag(ev.id, ev.title, ev.release_year, 'conv-ev-poster', 'eager')}
        <span class="conv-ev-meta">
          <span class="eyebrow">Catalyst Event &middot; ${ev.release_year}</span>
          <b>${esc(ev.title)}</b>
          <small>${esc(ev.production_or_distributing_studio)} &middot; Open full film dossier &rarr;</small>
        </span>
      </button>`
    : `<button type="button" class="conv-event-card is-doom-ev" data-open-kb="doomsday">
        ${posterImgTag('avengers-doomsday', 'Avengers: Doomsday', 2026, 'conv-ev-poster', 'eager')}
        <span class="conv-ev-meta">
          <span class="eyebrow">Apex Convergence Event &middot; Dec 18, 2026</span>
          <b>Avengers: Doomsday</b>
          <small>Marvel Studios &middot; Open Doomsday Briefing &amp; Watchlist &rarr;</small>
        </span>
      </button>`;

  const involvedHtml = (c.involved || []).length
    ? `<h4>Who Is Involved (${c.involved.length})</h4>
       <ul class="chars">${c.involved.map(item => `<li>${actorAvatarHtml(item.actor, item.name)}<span><b>${esc(item.name)}</b>${item.actor ? `<span class="actor-sub">${esc(item.actor)}</span>` : ''}${esc(item.role || '')}</span></li>`).join('')}</ul>`
    : '';

  const artifactsHtml = (c.artifacts || []).length
    ? `<h4>What Is Involved (Tech, Relics &amp; Phenomena)</h4>
       <div class="artifact-pills">${c.artifacts.map(a => `<span>${esc(a)}</span>`).join('')}</div>`
    : '';

  const related = allConvs.filter(x => x.id !== c.id && (
    x.source_universe === c.source_universe || x.target_universe === c.source_universe ||
    x.source_universe === c.target_universe || x.target_universe === c.target_universe
  )).slice(0, 5);

  const relatedHtml = related.length
    ? `<h3>Related Convergences (${related.length})</h3>
       <div class="conv-rel-list">${related.map(rc => {
         const ra = SHORT[rc.source_universe] || uname(byId[rc.source_universe]);
         const rb = rc.event_film_id === 'avengers-doomsday' ? 'Avengers: Doomsday' : (SHORT[rc.target_universe] || uname(byId[rc.target_universe]));
         const col = rc.type === 'doomsday_convergence' ? '#f0c25b' : rc.type === 'crossover' ? '#38d9ff' : '#ff79d6';
         return `<button type="button" class="conv-rel-btn" data-conv="${rc.id}" style="--cc:${col}">
           <b>${esc(rc.title || LINK[rc.type])}</b>
           <small>${esc(ra)} &rarr; ${esc(rb)}</small>
         </button>`;
       }).join('')}</div>`
    : '';

  return `<div class="dhead">
      <h2 class="ttl">Convergence Dossier</h2>
      <div class="dhead-actions">
        <button type="button" class="mobile-only" data-close-sheet>&larr; Back</button>
        <button type="button" data-close aria-label="Unfold all branches" title="Unfold all branches">&times;</button>
      </div>
    </div>
    <div class="conv-dossier" style="--cc:${accent}">
      <div class="conv-badges">
        <span class="badge ${badgeCls}">${esc(LINK[c.type] || c.type)}</span>
        <span class="badge">Confidence: ${esc(c.confidence)}</span>
      </div>
      <h2 class="conv-title">${esc(c.title || 'Multiverse Convergence')}</h2>
      ${c.mechanism ? `<p class="conv-mech-line"><strong>Mechanism:</strong> ${esc(c.mechanism)}</p>` : ''}
      ${bridgeHtml}
      <h4>What This Convergence Is About</h4>
      <p class="conv-summary">${esc(c.summary || c.description)}</p>
      ${eventCard}
      ${involvedHtml}
      ${artifactsHtml}
      ${c.doomsday_impact ? `<p class="doom"><b>Road to Avengers: Doomsday Impact</b>${esc(c.doomsday_impact)}</p>` : ''}
      <div class="conv-actions">
        <button type="button" data-u="${src.id}">Explore ${esc(SHORT[src.id] || uname(src))}</button>
        ${!isSame ? `<button type="button" data-u="${tgt.id}">Explore ${esc(SHORT[tgt.id] || uname(tgt))}</button>` : ''}
      </div>
    </div>
    ${relatedHtml}`;
}

/* ---------- Right Detail Panel / Mobile Dossier Sheet ---------- */
function renderPanel() {
  renderBranchView();
  const pillSpan = $('#mobile-overview-pill span');
  if (pillSpan) pillSpan.textContent = state.cid ? 'Convergence Dossier' : `${unis.length} Branches & Overview`;
  const el = $('#detail-body');
  if (state.cid && convById[state.cid]) {
    el.innerHTML = convergenceCard(convById[state.cid]);
    return;
  }
  const u = byId[state.uid];
  if (!u) {
    const { essDone, essTotal, allDone, pct } = readinessStats();
    const featuredConvs = ['c-doomsday-ff828', 'c-doomsday-xmen', 'c-tb-ff828', 'c-marvels-fox', 'c-nwh-raimi']
      .map(id => convById[id]).filter(Boolean);
    el.innerHTML = `<div class="dhead mobile-only"><h2 class="ttl">Archive Overview</h2><button type="button" data-close-sheet>&larr; Back to 3D</button></div>
      <span class="eyebrow">Multiverse Archive &middot; Road to Doomsday</span>
      <h2>The Convergence</h2>
      <p style="margin-top:.35rem">Your interactive preparation guide for <strong>Avengers: Doomsday</strong> — mapping <strong>${films.length} films &amp; Disney+ series</strong> across <strong>${unis.length} continuities</strong>, <strong>${allConvs.length} interactive convergences</strong>, <strong>${KB?.characters?.length || 185} character dossiers</strong>, 98 official key art posters, and <strong>${KB?.meta?.counts?.actor_portraits || 339} real actor portraits</strong>.</p>
      <div class="prep-card">
        <div class="prep-top"><b>Doomsday Readiness</b><span>${essDone}/${essTotal} Core (${pct}%)</span></div>
        <div class="pbar"><i style="width:${pct}%"></i></div>
        <small style="display:block;margin-top:.32rem">${allDone} of ${films.length} archive titles marked watched</small>
        <div class="prep-btns">
          <button type="button" data-open-kb="doomsday">Doomsday Watchlist</button>
          <button type="button" data-open-kb="relics">Glossary &amp; Relics</button>
        </div>
      </div>
      <div class="brief">
        <h3>Avengers: Doomsday Briefing</h3>
        <ul>
          <li><strong>Release:</strong> December 18, 2026 &middot; Directed by Anthony &amp; Joe Russo.</li>
          <li><strong>Three Universes Collide:</strong> Earth-616 (Avengers, Wakandans, New Avengers), Earth-828 (Fantastic Four), and Earth-10005 (original X-Men).</li>
          <li><strong>Central Cast:</strong> Robert Downey Jr. (Doctor Doom), Tom Hiddleston (God Loki), Chris Evans, Chris Hemsworth, Pedro Pascal, Patrick Stewart, Ian McKellen &amp; more.</li>
        </ul>
      </div>
      <h3>Key Convergence Lines <small>or click any glowing arc in 3D</small></h3>
      <div class="conv-rel-list">${featuredConvs.map(fc => {
        const col = fc.type === 'doomsday_convergence' ? '#f0c25b' : fc.type === 'crossover' ? '#38d9ff' : '#ff79d6';
        const sa = SHORT[fc.source_universe] || uname(byId[fc.source_universe]);
        const sb = fc.event_film_id === 'avengers-doomsday' ? 'Avengers: Doomsday' : (SHORT[fc.target_universe] || uname(byId[fc.target_universe]));
        return `<button type="button" class="conv-rel-btn" data-conv="${fc.id}" style="--cc:${col}">
          <b>${esc(fc.title)}</b>
          <small>${esc(sa)} &rarr; ${esc(sb)}</small>
        </button>`;
      }).join('')}</div>
      <h3>Select a Branch to Isolate (${unis.length})</h3>
      <ul class="uni-list">${unis.map(x => `<li><button type="button" data-u="${x.id}" style="--c:${x.color}"><i></i><span>${esc(uname(x))}</span><small>${x.films.length}</small></button></li>`).join('')}</ul>`;
    return;
  }

  const links = allConvs.filter(c => c.source_universe === u.id || c.target_universe === u.id);
  const filteredFilms = u.films.filter(f => matchesFilters(f) && (!state.doom || R[f.id]?.dp));
  const pool = filteredFilms.length ? filteredFilms : u.films;
  const first = u.films[0], last = u.films[u.films.length - 1];
  const others = [...new Set(links.map(c => byId[c.source_universe === u.id ? c.target_universe : c.source_universe]).filter(o => o && o !== u))];
  const cur = filmById[state.fid];

  const key = u.id === MCU
    ? MCU_KEY_EVENTS.map(id => filmById[id]).filter(f => f && pool.some(p => p.id === f.id))
    : pool.length <= 8 ? pool : Array.from({ length: 8 }, (_, i) => pool[Math.round(i * (pool.length - 1) / 7)]);
  const keyIds = new Set(key.map(f => f.id));
  const more = key.length < pool.length;
  const evs = state.allEv || !more || (state.fid && !keyIds.has(state.fid)) ? pool : key;
  const head = u.id === MCU ? ['Earth-616', 'Sacred Timeline Trunk'] : [uname(u), u.earth_label || 'Film continuity'];

  const posterFan = !cur
    ? `<div class="uni-poster-fan" style="--c:${u.color}">${u.films.slice(-10).map(f => `<button type="button" class="uni-poster-thumb" data-f="${f.id}" title="${esc(f.title)}">${posterImgTag(f.id, f.title, f.release_year)}<small>${f.release_year}</small></button>`).join('')}</div>`
    : '';

  el.innerHTML = `<div class="dhead">
      <h2 class="ttl">${cur ? esc(cur.title) : 'Timeline Dossier'}</h2>
      <div class="dhead-actions">
        <button type="button" class="mobile-only" data-close-sheet>&larr; Back</button>
        <button type="button" data-close aria-label="Unfold all branches" title="Unfold all branches">&times;</button>
      </div>
    </div>
    <div style="--c:${u.color}">
      ${cur ? filmCard(cur, u) : `
        <div class="uhead">
          <span class="orb">${orbHtml(u)}</span>
          <div>
            <h2>${esc(head[0])}</h2>
            <p class="earth" style="color:var(--cyan)">${esc(head[1])}</p>
            <p class="stat">Status: <i></i><b>${STATUS[u.certainty] || esc(u.certainty)}</b>&nbsp;&middot;&nbsp;${u.films.length} titles</p>
          </div>
        </div>
        <p class="note">${esc(UNI[u.id] || u.about || u.notes)}</p>
        ${u.physics_and_rules ? `<div class="why-box"><b>Timeline Physics &amp; Rules</b><p>${esc(u.physics_and_rules)}</p>${u.anchor_status ? `<small><strong style="color:var(--gold)">Stability / Anchor:</strong> ${esc(u.anchor_status)}</small>` : ''}</div>` : ''}
        ${u.key_locations?.length ? `<div class="loc-pills" style="margin-top:.45rem">${u.key_locations.map(l => `<span>${esc(l)}</span>`).join('')}</div>` : ''}
        ${u.doomsday_role ? `<p class="doom"><b>Doomsday Convergence Role</b>${esc(u.doomsday_role)}</p>` : ''}
        ${posterFan}
      `}
      <h3>${cur ? `More in ${esc(SHORT[u.id] || uname(u))}` : 'Timeline entries'} <small>${first.release_year}–${last.release_year}</small></h3>
      <ol class="events">${evs.map(f => {
        const on = f.id === state.fid, isDoom = !!R[f.id]?.dp;
        return `<li class="${isDoom ? 'is-doom' : ''}">
          <button type="button" class="ev-btn" data-f="${f.id}" aria-current="${on}">
            <time>${f.release_year}</time>
            <span>${isWatched(f.id) ? '<span style="color:var(--ok)">&#10003; </span>' : ''}${esc(f.title)}${f.medium === 'series' ? ' <span class="badge badge-series">Series</span>' : ''}${isDoom ? ' <em class="dm">Doomsday</em>' : ''}</span>
          </button>
        </li>`;
      }).join('')}</ol>
      ${more ? `<button type="button" class="more" data-allev>${state.allEv ? 'Show key milestones only' : `Show all ${pool.length} entries`}</button>` : ''}
    </div>
    <h3>Documented Convergences (${links.length})</h3>
    ${links.length
      ? links.map(c => {
          const other = byId[c.source_universe === u.id ? c.target_universe : c.source_universe];
          const ev = filmById[c.event_film_id];
          const col = c.type === 'doomsday_convergence' ? '#f0c25b' : c.type === 'crossover' ? '#38d9ff' : '#ff79d6';
          return `<div class="conv" style="border-left-color:${col}">
            <strong>${esc(c.title || LINK[c.type] || c.type)}</strong>
            <div style="margin:.18rem 0;font-size:.8rem;color:var(--muted)">${LINK[c.type] || esc(c.type)}${other && other !== u ? ` with <button type="button" data-u="${other.id}">${esc(uname(other))}</button>` : ''} at ${ev ? `<button type="button" data-f="${ev.id}">${esc(ev.title)} (${ev.release_year})</button>` : `<button type="button" data-open-kb="doomsday">Avengers: Doomsday (2026)</button>`}</div>
            <p style="margin:.28rem 0">${esc(c.description)}</p>
            <div class="conv-card-foot">
              <small>Confidence: ${esc(c.confidence)}</small>
              <button type="button" class="conv-inspect-btn" data-conv="${c.id}">Inspect Convergence &#8644;</button>
            </div>
          </div>`;
        }).join('')
      : '<p class="note">No cross-universe breach documented for this branch yet.</p>'}`;
}

/* ---------- Chronological Timeline Explorer ---------- */
function renderTimeline() {
  const listEl = $('#tl-list');
  if (!listEl) return;
  const items = films.filter(f => {
    if (state.tlUni && f.universe_id !== state.tlUni) return false;
    if (!matchesFilters(f)) return false;
    if (state.doom && !R[f.id]?.dp) return false;
    if (state.tlFilter === 'essential' && !ESSENTIAL_IDS.has(f.id)) return false;
    if (state.tlFilter === 'doomsday' && !R[f.id]?.dp) return false;
    if (state.tlFilter === 'series' && f.medium !== 'series') return false;
    if (state.tlFilter === 'unwatched' && isWatched(f.id)) return false;
    return true;
  });

  $('#tl-count').textContent = `${items.length} of ${films.length} titles`;
  if (!items.length) {
    listEl.innerHTML = '<p class="note" style="padding:1rem 0">No timeline entries match the active filters.</p>';
    return;
  }

  const ERA_NAMES = {
    1980: '1980s · Root Era',
    1990: '1990s · Daywalker Dawn',
    2000: '2000s · Mutant, Spider & MCU Foundations',
    2010: '2010s · The Infinity Saga & Multiverse Seeds',
    2020: '2020s · Multiverse Saga & Road to Doomsday'
  };
  const byDecade = new Map();
  items.forEach(f => {
    const dec = Math.floor(f.release_year / 10) * 10;
    if (!byDecade.has(dec)) byDecade.set(dec, []);
    byDecade.get(dec).push(f);
  });

  listEl.innerHTML = [...byDecade.entries()].map(([dec, list]) => `
    <h3 class="tl-era">${ERA_NAMES[dec] || `${dec}s`} (${list.length})</h3>
    <div class="tl-grid">${list.map(f => {
      const u = byId[f.universe_id], r = R[f.id] || {}, w = isWatched(f.id);
      const rt = r.meta?.rotten_tomatoes_percent != null ? `<span>${r.meta.rotten_tomatoes_percent}% RT</span>` : '';
      return `<article class="tl-card${state.fid === f.id ? ' active' : ''}" style="--c:${u.color}">
        <span data-tl-f="${f.id}">${posterImgTag(f.id, f.title, f.release_year, 'tl-poster')}</span>
        <button type="button" class="tl-main" data-tl-f="${f.id}">
          <div class="tl-top">
            <span class="tl-yr">${f.release_year}</span>
            <span>${esc(SHORT[u.id] || uname(u))}</span>
            ${f.medium === 'series' ? '<span class="badge badge-series">Series</span>' : ''}
            ${r.dt ? `<span class="badge badge-gold">${esc(r.dt)}</span>` : ''}
            ${rt}
          </div>
          <span class="tl-title">${esc(f.title)}</span>
          <span class="tl-snip">${esc(r.s || f.notes)}</span>
        </button>
        <button type="button" class="watch-btn" data-watch="${f.id}" aria-pressed="${w}">${w ? '&#10003;' : 'Watch'}</button>
      </article>`;
    }).join('')}</div>
  `).join('');
}

/* ---------- 4-Tab Knowledge Base (with Official Key Art, In-Character Stills & Real Actor Portraits!) ---------- */
let kbTab = 'doomsday', kbQuery = '', kbFaction = 'All', kbCharView = 'flip';
let kbSearchTimer = 0, charCoinObserver = null;

function observeCharCoins() {
  if (charCoinObserver) { charCoinObserver.disconnect(); charCoinObserver = null; }
  const coins = $$('#kb-body .char-coin');
  if (!coins.length) return;
  if (typeof IntersectionObserver === 'undefined') {
    coins.forEach(c => c.classList.add('in-view'));
    return;
  }
  charCoinObserver = new IntersectionObserver(entries => {
    for (const en of entries) en.target.classList.toggle('in-view', en.isIntersecting);
  }, { root: $('#kb-pane'), rootMargin: '250px 0px' });
  coins.forEach(c => charCoinObserver.observe(c));
}

function renderKBControls() {
  const ctrl = $('#kb-controls');
  if (!ctrl || !KB) return;
  const bindSearch = () => {
    $('#kb-q')?.addEventListener('input', e => {
      kbQuery = e.target.value;
      clearTimeout(kbSearchTimer);
      kbSearchTimer = setTimeout(() => renderKBBody(), 80);
    });
  };
  if (kbTab === 'characters') {
    const factions = ['All', 'Doomsday Cast', ...new Set(KB.characters.map(c => c.faction).filter(Boolean))];
    ctrl.innerHTML = `<div class="char-ctrl-top">
        <input class="kb-search" type="search" id="kb-q" value="${esc(kbQuery)}" placeholder="Search ${KB.characters.length} character dossiers by name, alias, actor, or ability...">
        <div class="char-mode-bar" role="group" aria-label="Portrait display mode">
          <button type="button" data-char-mode="flip" aria-pressed="${kbCharView === 'flip'}">&#8644; Auto-Flip</button>
          <button type="button" data-char-mode="hero" aria-pressed="${kbCharView === 'hero'}">In-Character</button>
          <button type="button" data-char-mode="actor" aria-pressed="${kbCharView === 'actor'}">Actors</button>
        </div>
      </div>
      <div class="chip-row">${factions.map(fn => `<button type="button" class="fchip${fn === 'Doomsday Cast' ? ' fchip-gold' : ''}" data-kb-faction="${esc(fn)}" aria-pressed="${kbFaction === fn}">${esc(fn)}</button>`).join('')}</div>`;
    bindSearch();
  } else if (kbTab === 'relics') {
    ctrl.innerHTML = `<input class="kb-search" type="search" id="kb-q" value="${esc(kbQuery)}" placeholder="Filter 30 glossary terms, 18 cosmic locations, 16 relics, 20 arcs, 14 cosmic eras...">`;
    bindSearch();
  } else {
    ctrl.innerHTML = '';
  }
}

function renderCastRow(c) {
  const photo = c.photo ? `./${c.photo}` : actorPhotoUrl(c.actor);
  return `<li class="cast-row-mini">
    ${photo ? `<img src="${esc(photo)}" alt="${esc(c.actor)}" loading="lazy" onerror="this.remove()">` : `<span class="av" style="width:32px;height:32px;font-size:.66rem">${initials(c.actor)}</span>`}
    <span><b>${esc(c.actor)}</b> — ${esc(c.character)}${c.note ? `<br><small>${esc(c.note)}</small>` : ''}</span>
  </li>`;
}

function renderKBBody() {
  if (!KB) return;
  const el = $('#kb-body'), q = kbQuery.trim().toLowerCase();

  if (kbTab === 'doomsday') {
    const d = KB.doomsday;
    const { essDone, essTotal, allDone, pct } = readinessStats();
    const tiersHtml = (KB.watchlist_tiers || []).map(wt => {
      const done = wt.items.filter(id => isWatched(id)).length;
      const remMins = wt.items.filter(id => !isWatched(id)).reduce((sum, id) => sum + (R[id]?.meta?.runtime_minutes || 125), 0);
      return `<section class="tier-box${wt.tier === 'essential' ? ' tier-essential' : ''}">
        <div class="tier-head">
          <h3 style="margin:0;color:${wt.tier === 'essential' ? 'var(--gold)' : 'var(--cyan)'}">${esc(wt.label)}</h3>
          <span class="count-pill">${done}/${wt.items.length} watched${remMins ? ` · ${fmtMins(remMins)} left` : ' · Complete!'}</span>
        </div>
        <p class="note">${esc(wt.description)}</p>
        <div class="tier-items">${wt.items.map(id => {
          const f = filmById[id];
          if (!f) return '';
          const u = byId[f.universe_id], w = isWatched(id), rtM = R[id]?.meta?.runtime_minutes;
          return `<div class="tier-item${w ? ' watched' : ''}">
            <button type="button" class="watch-btn" data-watch="${id}" aria-pressed="${w}" title="Toggle watched">${w ? '&#10003;' : '&#9675;'}</button>
            ${posterImgTag(id, f.title, f.release_year)}
            <button type="button" class="ti-open" data-jump-f="${id}">
              <b>${esc(f.title)} (${f.release_year})</b>
              <small>${esc(SHORT[u.id] || uname(u))}${rtM ? ` · ${fmtMins(rtM)}` : ''}</small>
            </button>
          </div>`;
        }).join('')}</div>
      </section>`;
    }).join('');

    const factionsHtml = (KB.doomsday_factions || []).length
      ? `<h3 style="margin-top:1.35rem;color:var(--cyan)">Doomsday Faction War Room (6 Converging Forces)</h3>
         <div class="faction-grid">${KB.doomsday_factions.map(fn => `<article class="faction-card" style="--fc:${fn.color}">
           <h4>${esc(fn.name)}</h4>
           <small style="color:var(--muted)">${esc(fn.universe)}</small>
           <p style="font-size:.84rem;color:var(--text)">${esc(fn.mission)}</p>
           <div class="faction-members">${fn.members.map(m => `<span>${esc(m)}</span>`).join('')}</div>
         </article>`).join('')}</div>`
      : '';

    const crashHtml = (d.crash_course || []).length
      ? `<h3 style="margin-top:1.35rem;color:var(--lime)">5-Minute Crash Course Before Avengers: Doomsday (${d.crash_course.length} Key Chapters)</h3>
         <div class="crash-grid">${d.crash_course.map(st => `<article class="crash-card">
           <span class="crash-num">0${st.step}`.replace('010', '10') + `</span>
           <div><b>${esc(st.headline)}</b><p>${esc(st.detail)}</p></div>
         </article>`).join('')}</div>`
      : '';

    const questionsHtml = (KB.doomsday_questions || []).length
      ? `<h3 style="margin-top:1.35rem;color:var(--gold)">8 Key Doomsday Mysteries &amp; Verified Open Questions</h3>
         <div class="kb-grid">${KB.doomsday_questions.map(qItem => `<article class="kb-card card-gold">
           <span class="badge badge-gold" style="align-self:flex-start">${esc(qItem.status)}</span>
           <h3 style="color:#fff">${esc(qItem.q)}</h3>
           <p style="font-size:.86rem;color:var(--muted)">${esc(qItem.answer)}</p>
         </article>`).join('')}</div>`
      : '';

    const comicsHtml = (KB.comics_reading_guide || []).length
      ? `<h3 style="margin-top:1.35rem;color:var(--cyan)">Essential Marvel Comics Blueprints (${KB.comics_reading_guide.length} Key Runs)</h3>
         <div class="kb-grid">${KB.comics_reading_guide.map(bk => `<article class="kb-card">
           <h3>${esc(bk.title)}</h3>
           <small style="color:var(--gold)">${esc(bk.creators)} &middot; ${esc(bk.issues)}</small>
           <p style="font-size:.85rem;color:var(--muted)">${esc(bk.doomsday_tie)}</p>
         </article>`).join('')}</div>`
      : '';

    el.innerHTML = `<div class="brief" style="margin-top:0">
        <div class="hero-split">
          ${posterImgTag('avengers-doomsday', d.title, 2026, 'hero-poster', 'eager')}
          <div>
            <span class="eyebrow">Phase 6 Multiverse Convergence &middot; Releases ${esc(d.release_date_us)}</span>
            <h2 style="color:var(--gold);margin:.2rem 0 .35rem">${esc(d.title)}</h2>
            <p>${esc(d.premise_confirmed)}</p>
            <div class="prep-card" style="margin:.75rem 0 0">
              <div class="prep-top"><b>Your Road to Doomsday Readiness</b><span>${essDone}/${essTotal} Core (${pct}%) &middot; ${allDone}/${films.length} Total</span></div>
              <div class="pbar"><i style="width:${pct}%"></i></div>
            </div>
          </div>
        </div>
      </div>
      ${crashHtml}
      ${tiersHtml}
      ${factionsHtml}
      ${questionsHtml}
      <h3 style="margin-top:1.35rem;color:var(--gold)">Verified Production &amp; Cast Dossier</h3>
      <div class="kb-grid">
        <article class="kb-card card-gold"><h3>Release &amp; Crew</h3><dl>
          <dt>US Release</dt><dd>${esc(d.release_date_us)}</dd>
          <dt>Phase</dt><dd>Phase ${esc(d.phase)} (${esc(d.mcu_position)})</dd>
          <dt>Directors</dt><dd>${d.directors.map(esc).join(', ')}</dd>
          <dt>Writers</dt><dd>${d.writers.map(esc).join(', ')}</dd>
          <dt>Composer</dt><dd>${esc(d.composer)}</dd>
          <dt>Runtime</dt><dd>~${esc(d.runtime_minutes_approx)} min</dd>
          <dt>Follow-Up</dt><dd>${esc(d.follow_up)}</dd>
        </dl></article>
        <article class="kb-card"><h3>Endgame &amp; Comics Link</h3><p>${esc(d.how_it_relates_to_endgame)}</p><h4>Inspirations</h4><p>${esc(d.inspirations)}</p><h4>Confirmed Elements</h4><ul>${d.characters_and_elements_set_to_appear.map(x => `<li>${esc(x)}</li>`).join('')}</ul></article>
        <article class="kb-card"><h3>Confirmed Cast (${d.confirmed_cast.length})</h3><ul class="cast-avatar-list">${d.confirmed_cast.map(renderCastRow).join('')}</ul></article>
        <article class="kb-card"><h3>Additional &amp; Reported Cast</h3><h4>Reprising</h4><ul class="cast-avatar-list">${d.additional_reprising.map(renderCastRow).join('')}</ul><h4>Expected</h4><ul class="cast-avatar-list">${d.expected_to_return.map(renderCastRow).join('')}</ul><h4>Reported (Unconfirmed)</h4><ul class="cast-avatar-list">${d.reported_not_confirmed.map(renderCastRow).join('')}</ul></article>
        <article class="kb-card"><h3>Production &amp; Marketing</h3><dl><dt>Filming</dt><dd>${esc(d.production.filming)}</dd><dt>Locations</dt><dd>${d.production.locations.map(esc).join(', ')}</dd></dl><h4>Marketing</h4><ul>${d.marketing.map(x => `<li>${esc(x)}</li>`).join('')}</ul><h4>Tracking</h4><ul>${d.release_and_tracking.map(x => `<li>${esc(x)}</li>`).join('')}</ul></article>
      </div>
      ${comicsHtml}
      <p class="note" style="margin-top:1rem">${esc(d.verification)} &middot; <a class="sources-link" href="./sources.html">Inspect all 42 sources &amp; ${KB?.meta?.counts?.actor_portraits || 339} actor credits &rarr;</a></p>`;

  } else if (kbTab === 'characters') {
    const qNorm = q.replace(/['’]/g, '');
    const qWords = qNorm.split(/\s+/).filter(Boolean);
    const list = KB.characters.filter(c => {
      if (kbFaction === 'Doomsday Cast' && !c.in_doomsday) return false;
      else if (kbFaction !== 'All' && kbFaction !== 'Doomsday Cast' && c.faction !== kbFaction) return false;
      if (!qWords.length) return true;
      const hay = `${c.name} ${c.aliases.join(' ')} ${c.faction || ''} ${c.first_appearance || ''} ${c.home_universe || ''} ${c.role} ${c.abilities} ${c.status} ${c.doomsday || ''} ${c.key_gear || ''} ${(c.arc || []).join(' ')} ${(c.relationships || []).map(r => `${r.with} ${r.kind} ${r.effect}`).join(' ')} ${(c.actors || []).map(a => `${a.actor} ${(a.films || []).join(' ')}`).join(' ')}`.toLowerCase().replace(/['’]/g, '');
      return qWords.every(w => hay.includes(w));
    });
    if (qWords.length) {
      const score = c => {
        const nm = `${c.name} ${c.aliases.join(' ')}`.toLowerCase().replace(/['’]/g, '');
        const act = (c.actors || []).map(a => a.actor).join(' ').toLowerCase().replace(/['’]/g, '');
        if (c.name.toLowerCase().replace(/['’]/g, '') === qNorm) return 200;
        if (nm.includes(qNorm)) return 140;
        if (qWords.every(w => nm.includes(w))) return 110;
        if (qWords.some(w => nm.includes(w))) return 70;
        if (qWords.every(w => act.includes(w))) return 50;
        return 10;
      };
      list.sort((a, b) => score(b) - score(a));
    }
    const actorSpan = films => {
      if (!films?.length) return '';
      if (films.length === 1) return films[0];
      if (films.length === 2) return `${films[0]}, ${films[1]}`;
      return `${films[0]} – ${films[films.length - 1]}`;
    };
    el.dataset.charView = kbCharView;
    el.innerHTML = `<p class="note" style="margin-bottom:.75rem">Showing <strong>${list.length}</strong> of ${KB.characters.length} character dossiers &middot; Tap any portrait coin to flip between <strong>In-Character</strong> &amp; <strong>Actor</strong> (multi-actor roles cycle through every actor).</p>
      <div class="kb-grid">${list.map((c, idx) => {
        const actorGallery = (c.actors || []).map(a => ({
          name: a.actor,
          src: a.photo ? `./${a.photo}` : actorPhotoUrl(a.actor),
          films: a.films || []
        })).filter(a => a.src);
        const actorPhoto = actorGallery[0]?.src || (c.photo ? `./${c.photo}` : actorPhotoUrl(c.actors?.[0]?.actor));
        const heroPhoto = c.char_photo ? `./${c.char_photo}` : '';
        const gold = c.in_doomsday ? ' gold' : '';
        const multiAttr = actorGallery.length > 1
          ? ` data-actor-gallery="${esc(JSON.stringify(actorGallery.map(a => ({ n: a.name, s: a.src }))))}" data-actor-idx="0"`
          : '';
        const tipActors = actorGallery.length > 1
          ? actorGallery.map(a => a.name).join(' / ')
          : (c.actors?.[0]?.actor || 'Actor');
        let avHtml = '';
        if (heroPhoto && actorPhoto) {
          const delay = -((idx % 9) * 0.85);
          avHtml = `<button type="button" class="char-coin${gold}" data-char-flip${multiAttr} title="Click to cycle: ${esc(c.name)} (in-character) &harr; ${esc(tipActors)}" aria-label="Flip portrait between ${esc(c.name)} and ${esc(tipActors)}">
            <span class="char-coin-inner" style="--flip-delay:${delay.toFixed(2)}s">
              <img class="char-coin-face char-coin-hero" src="${esc(heroPhoto)}" alt="${esc(c.name)} in character" loading="lazy" decoding="async">
              <img class="char-coin-face char-coin-actor" src="${esc(actorPhoto)}" alt="${esc(actorGallery[0]?.name || c.actors?.[0]?.actor || c.name)}" loading="lazy" decoding="async">
            </span>
            <span class="char-coin-cue" aria-hidden="true">${actorGallery.length > 1 ? `${actorGallery.length + 1}` : '&#8644;'}</span>
          </button>`;
        } else if (heroPhoto) {
          avHtml = `<img class="char-av hero-crop${gold}" src="${esc(heroPhoto)}" alt="${esc(c.name)}" loading="lazy" onerror="this.remove()">`;
        } else if (actorPhoto) {
          avHtml = `<img class="char-av${gold}" src="${esc(actorPhoto)}" alt="${esc(c.actors?.[0]?.actor || c.name)}" loading="lazy" onerror="this.remove()">`;
        } else {
          avHtml = `<span class="av" style="width:3.85rem;height:3.85rem">${initials(c.name)}</span>`;
        }
        const portrayedHtml = !c.actors?.length ? '' : (c.actors.length > 1
          ? `<dt>Portrayed by</dt><dd><div class="actor-chips">${c.actors.map(a => {
              const ap = a.photo ? `./${a.photo}` : actorPhotoUrl(a.actor);
              const span = actorSpan(a.films);
              const inner = `${ap ? `<img src="${esc(ap)}" alt="" loading="lazy">` : ''}<span class="actor-chip-txt"><b>${esc(a.actor)}</b>${span ? `<small>${esc(span)}</small>` : ''}</span>`;
              if (ap && heroPhoto) {
                return `<button type="button" class="actor-chip" data-actor-pick="${esc(ap)}" data-actor-name="${esc(a.actor)}" title="Show ${esc(a.actor)} on portrait">${inner}</button>`;
              }
              return `<span class="actor-chip is-static">${inner}</span>`;
            }).join('')}</div></dd>`
          : `<dt>Portrayed by</dt><dd>${esc(c.actors[0].actor)}</dd>`);
        return `<article class="kb-card${c.id === 'doctor-doom' || c.in_doomsday ? ' card-gold' : ''}" id="character-${esc(c.id)}">
          <div class="char-head">
            ${avHtml}
            <div style="min-width:0;flex:1">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:.35rem">
                <h3>${esc(c.name)}</h3>
                ${c.in_doomsday ? '<span class="badge badge-gold">Doomsday</span>' : `<span class="badge">${esc(c.faction || 'Archive')}</span>`}
              </div>
              ${c.aliases.length ? `<p class="earth">${c.aliases.map(esc).join(' &middot; ')}</p>` : ''}
            </div>
          </div>
          <dl>
            <dt>First seen</dt><dd>${esc(c.first_appearance)}</dd>
            ${c.home_universe ? `<dt>Home reality</dt><dd>${esc(c.home_universe)}</dd>` : ''}
            ${c.power_tier ? `<dt>Power tier</dt><dd>${esc(c.power_tier)}</dd>` : ''}
            ${portrayedHtml}
            <dt>Status</dt><dd>${esc(c.status)}</dd>
          </dl>
          <p style="font-size:.87rem">${esc(c.role)}</p>
          <p style="font-size:.83rem;color:var(--muted)"><strong style="color:var(--text)">Abilities:</strong> ${esc(c.abilities)}</p>
          <h4>Key Arc</h4><ul>${c.arc.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
          ${c.relationships?.length ? `<h4>Relationships</h4><ul>${c.relationships.map(r => `<li><b>${esc(r.with)}</b> (${esc(r.kind)}) — ${esc(r.effect)}</li>`).join('')}</ul>` : ''}
          <p class="doom"><b>Doomsday &amp; Multiverse Status</b>${esc(c.doomsday)}</p>
        </article>`;
      }).join('') || '<p class="note">No character dossiers match that search.</p>'}</div>`;

  } else if (kbTab === 'universes') {
    el.innerHTML = `<p class="note" style="margin-bottom:.85rem">All <strong>${unis.length}</strong> distinct continuities converging toward <strong>Avengers: Doomsday</strong>.</p>
      <div class="kb-grid">${unis.map(u => {
        const range = `${u.films[0].release_year}–${u.films[u.films.length - 1].release_year}`;
        const links = D.connections.filter(c => c.source_universe === u.id || c.target_universe === u.id).length;
        const thumbs = u.films.slice(-4).map(f => `<img src="${esc(posterUrl(f.id) || fallbackPosterSvg(f.title, f.release_year))}" alt="${esc(f.title)}" loading="lazy" style="width:42px;height:62px;object-fit:cover;border-radius:5px;border:1px solid ${u.color}">`).join('');
        return `<article class="kb-card" style="border-top:3px solid ${u.color}">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:.5rem">
            <h3 style="color:${u.color}">${esc(uname(u))}</h3>
            <span class="badge">${u.films.length} ${u.films.length === 1 ? 'title' : 'titles'}</span>
          </div>
          <p class="earth">${esc(u.earth_label || 'Film continuity')} &middot; ${range}</p>
          <div style="display:flex;gap:.35rem;margin:.25rem 0">${thumbs}</div>
          <p style="font-size:.86rem">${esc(UNI[u.id] || u.about || u.notes)}</p>
          ${u.physics_and_rules ? `<p style="font-size:.8rem;color:var(--muted)"><strong style="color:var(--cyan)">Physics &amp; Rules:</strong> ${esc(u.physics_and_rules)}</p>` : ''}
          ${u.anchor_status ? `<p style="font-size:.79rem;color:var(--muted)"><strong style="color:var(--gold)">Stability:</strong> ${esc(u.anchor_status)}</p>` : ''}
          ${u.doomsday_role ? `<p class="doom" style="margin-top:.35rem"><b>Doomsday Status</b>${esc(u.doomsday_role)}</p>` : ''}
          <div style="margin-top:auto;padding-top:.55rem;display:flex;justify-content:space-between;align-items:center;gap:.5rem">
            <small>${links} documented ${links === 1 ? 'crossover' : 'crossovers'}</small>
            <button type="button" data-jump-u="${u.id}" style="min-height:2.1rem;padding:0 .75rem;font:700 .78rem var(--hd);text-transform:uppercase">Isolate Branch &rarr;</button>
          </div>
        </article>`;
      }).join('')}</div>`;

  } else {
    const gloss = (KB.glossary || []).filter(g => !q || `${g.term} ${g.first} ${g.definition}`.toLowerCase().includes(q));
    const locs = (KB.locations || []).filter(l => !q || `${l.name} ${l.universe} ${l.first} ${l.summary}`.toLowerCase().includes(q));
    const eras = (KB.cosmic_eras || []).filter(er => !q || `${er.era} ${er.years} ${er.title} ${er.summary}`.toLowerCase().includes(q));
    const relics = (KB.multiverse_relics || []).filter(m => !q || `${m.relic} ${m.origin} ${m.note} ${m.appearances.join(' ')}`.toLowerCase().includes(q));
    const stones = KB.infinity_stones.filter(s => !q || `${s.stone} ${s.note} ${s.films.join(' ')}`.toLowerCase().includes(q));
    const threads = KB.story_threads.filter(t => !q || `${t.thread} ${t.effect} ${t.path.join(' ')}`.toLowerCase().includes(q));
    el.innerHTML = `
      ${gloss.length ? `<h3 style="margin-top:0;color:var(--gold)">Multiverse Glossary — Essential Doomsday Terminology (${gloss.length})</h3>
        <div class="glossary-grid">${gloss.map(g => `<article class="glossary-card"><b>${esc(g.term)}</b><small>First seen: ${esc(g.first)}</small><p>${esc(g.definition)}</p></article>`).join('')}</div>` : ''}
      ${locs.length ? `<h3 style="color:var(--cyan)">Cosmic Locations &amp; Realms Index (${locs.length})</h3>
        <div class="kb-grid">${locs.map(l => `<article class="kb-card"><h3>${esc(l.name)}</h3><small style="color:var(--gold)">${esc(l.universe)} &middot; ${esc(l.first)}</small><p style="font-size:.85rem;color:var(--muted)">${esc(l.summary)}</p></article>`).join('')}</div>` : ''}
      ${relics.length ? `<h3 style="color:var(--lime)">Multiverse Relics &amp; Temporal Machinery (${relics.length})</h3>
        <div class="kb-grid">${relics.map(m => `<article class="kb-card card-relic"><h3>${esc(m.relic)}</h3><small style="color:var(--gold)">Origin: ${esc(m.origin)}</small><p style="font-size:.87rem">${esc(m.note)}</p><h4>Key Appearances</h4><ul>${m.appearances.map(x => `<li>${esc(x)}</li>`).join('')}</ul></article>`).join('')}</div>` : ''}
      ${threads.length ? `<h3 style="color:var(--gold)">Major Saga &amp; Doomsday Story Threads (${threads.length})</h3>
        <div class="kb-grid">${threads.map(t => `<article class="kb-card card-gold" id="thread-${esc(t.thread)}"><h3>${esc(t.thread)}</h3><ol>${t.path.map(x => `<li>${esc(x)}</li>`).join('')}</ol><p style="font-size:.86rem"><strong>Impact:</strong> ${esc(t.effect)}</p></article>`).join('')}</div>` : ''}
      ${eras.length ? `<h3 style="color:var(--cyan)">Multiverse Chronology: Dawn of Creation to Secret Wars (${eras.length} Cosmic Eras)</h3>
        <div class="era-grid">${eras.map((er, i) => `<article class="era-card"><span class="era-tag">${esc(er.years)}</span><h4>${i + 1}. ${esc(er.title)}</h4><small>${esc(er.era)}</small><p>${esc(er.summary)}</p></article>`).join('')}</div>` : ''}
      ${stones.length ? `<h3>The Six Infinity Stones</h3>
        <div class="kb-grid">${stones.map(s => `<article class="kb-card"><h3>${esc(s.stone)}</h3><h4>Films</h4><ul>${s.films.map(x => `<li>${esc(x)}</li>`).join('')}</ul><p style="font-size:.86rem">${esc(s.note)}</p></article>`).join('')}</div>` : ''}
      ${!gloss.length && !locs.length && !eras.length && !relics.length && !stones.length && !threads.length ? '<p class="note">No glossary terms, locations, eras, relics, stones, or story threads match that filter.</p>' : ''}`;
  }
  observeCharCoins();
  scheduleKBMasonry();
}

/* ---------- Variable-Height Masonry Packing for Knowledge Base & Character Cards ---------- */
let kbMasonryRaf = 0;
let lastKbWidth = 0;

function layoutKBMasonry() {
  const body = $('#kb-body');
  if (!body || document.body.dataset.view !== 'knowledge') return;
  const w = body.clientWidth;
  if (!w) return;
  lastKbWidth = w;

  const grids = body.querySelectorAll('.kb-grid, .faction-grid, .glossary-grid, .crash-grid, .era-grid');
  for (const grid of grids) {
    const items = [...grid.children];
    grid.classList.remove('is-masonry');
    for (const item of items) item.style.gridRowEnd = '';
    if (items.length < 2) continue;

    const cs = getComputedStyle(grid);
    const cols = cs.gridTemplateColumns.split(' ').filter(Boolean).length;
    if (cols <= 1) continue;

    const gap = Math.round(parseFloat(cs.columnGap) || 13);
    const heights = items.map(item => Math.ceil(item.getBoundingClientRect().height));
    grid.classList.add('is-masonry');
    for (let i = 0; i < items.length; i++) {
      items[i].style.gridRowEnd = `span ${heights[i] + gap + 2}`;
    }
  }
}

function scheduleKBMasonry() {
  cancelAnimationFrame(kbMasonryRaf);
  kbMasonryRaf = requestAnimationFrame(() => layoutKBMasonry());
}

if (typeof ResizeObserver !== 'undefined') {
  const kbBodyEl = $('#kb-body');
  if (kbBodyEl) {
    new ResizeObserver(entries => {
      const w = entries[0]?.contentRect?.width || 0;
      if (w > 0 && Math.abs(w - lastKbWidth) >= 2) scheduleKBMasonry();
    }).observe(kbBodyEl);
  }
}
document.fonts?.ready?.then(() => scheduleKBMasonry());

const KB_TABS = ['doomsday', 'characters', 'universes', 'relics'];
function renderKB(tab = kbTab, resetQuery = false) {
  if (!KB) return;
  if (!KB_TABS.includes(tab)) tab = 'doomsday';
  const tabChanged = tab !== kbTab;
  kbTab = tab;
  if (tabChanged || resetQuery) { kbQuery = ''; kbFaction = 'All'; }
  $$('[data-kb-tab]').forEach(b => b.setAttribute('aria-selected', String(b.dataset.kbTab === tab)));
  renderKBControls();
  renderKBBody();
}

/* ---------- HUD Sync & Navigation State ---------- */
function syncHud() {
  const map = { set: state.set === 'all', conv: state.conv, twig: state.twig, doom: state.doom };
  $$('#stage-hud [data-hud]').forEach(b => {
    const k = b.dataset.hud;
    if (k in map) b.setAttribute('aria-pressed', String(map[k]));
  });
  $('#f-set').value = state.set;
  $('#f-era').value = state.era;
  $('#f-med').value = state.med;
  $('#f-uni').value = document.body.dataset.view === 'timeline' ? (state.tlUni || '') : (state.uid || '');
  $('#t-conv').checked = state.conv;
  $('#t-twig').checked = state.twig;
  $('#t-doom').checked = state.doom;
}

function navigationSnapshot() {
  return {
    uid: state.uid, fid: state.fid, cid: state.cid, branchExpanded: state.branchExpanded,
    branchScrollLeft: state.branchScrollLeft, view: document.body.dataset.view,
    set: state.set, era: state.era, med: state.med, year: state.year,
    conv: state.conv, twig: state.twig, doom: state.doom, allEv: state.allEv,
    tlFilter: state.tlFilter, tlUni: state.tlUni, kbTab
  };
}
function updateBackButton() {
  const sheetOpen = isMobile() && document.body.classList.contains('mobile-detail-open');
  $('#back').disabled = navigationHistory.length === 0 && !sheetOpen;
}
function rememberNavigation() {
  navigationHistory.push(navigationSnapshot());
  if (navigationHistory.length > 50) navigationHistory.shift();
  updateBackButton();
}

function select(uid, fid = null, fly = true, record = true, forceView = null, openSheetOnMobile = false) {
  const nextSet = uid && state.set === 'core' && !CORE.includes(uid) ? 'all' : state.set;
  const rebuild = nextSet !== state.set;
  const changed = uid !== state.uid || fid !== state.fid || state.cid !== null || nextSet !== state.set || (forceView && forceView !== document.body.dataset.view);
  if (record && changed) rememberNavigation();
  if (uid !== state.uid) { state.branchScrollLeft = 0; state.allEv = false; }
  if (!uid) state.branchExpanded = false;

  state.set = nextSet;
  state.uid = uid;
  state.fid = fid;
  state.cid = null;
  if (forceView) setView(forceView, false, false);
  syncHud();

  if (rebuild) three?.rebuild();
  renderPanel();
  if (document.body.dataset.view === 'timeline') renderTimeline();
  if (three) {
    three.sync();
    if (document.body.dataset.view === '3d') {
      uid ? three.focus(fid ? filmById[fid] : null, byId[uid], fly) : three.overview(false);
    }
  }
  const activeV = document.body.dataset.view;
  if (isMobile() && (activeV === '3d' || activeV === 'timeline') && (openSheetOnMobile || fid)) setMobileSheet(true);
  else if (!uid) setMobileSheet(false);

  $('#live').textContent = uid ? `${uname(byId[uid])}${fid ? ', ' + filmById[fid].title : ''} isolated` : 'All multiverse branches unfolded';
}

function selectConvergence(cid, fly = true, record = true, forceView = null, openSheetOnMobile = true) {
  const c = convById[cid];
  if (!c) return;
  const needsAll = !CORE.includes(c.source_universe) || !CORE.includes(c.target_universe);
  const nextSet = needsAll ? 'all' : state.set;
  const rebuild = nextSet !== state.set;
  const changed = state.cid !== cid || state.uid !== null || nextSet !== state.set || (forceView && forceView !== document.body.dataset.view);
  if (record && changed) rememberNavigation();

  state.set = nextSet;
  state.conv = true;
  state.uid = null;
  state.fid = null;
  state.cid = cid;
  state.branchExpanded = false;
  if (forceView) setView(forceView, false, false);
  syncHud();

  if (rebuild) three?.rebuild();
  renderPanel();
  $('#detail')?.scrollTo({ top: 0 });
  if (three) {
    three.sync();
    if (document.body.dataset.view === '3d') three.focusConvergence(c, fly);
  }
  if (isMobile() && openSheetOnMobile) setMobileSheet(true);

  const sa = uname(byId[c.source_universe]), sb = uname(byId[c.target_universe]);
  $('#live').textContent = `Convergence selected: ${c.title || LINK[c.type]}, ${sa} converging with ${sb}`;
}

let lastNonAiView = '3d';
function setView(v, record = true, focus = true, skipKbRender = false) {
  if (v === 'search') v = 'ai';
  if (v === '3d' && !three) v = 'timeline';
  const prev = document.body.dataset.view;
  if (prev && prev !== 'ai') lastNonAiView = prev;
  if (v !== 'ai') lastNonAiView = v;
  const changed = prev !== v;
  if (record && changed) rememberNavigation();
  setFiltersDrawer(false);
  setMobileSheet(false);
  document.body.dataset.view = v;
  $$('#side nav button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.view === v)));
  const fab = $('#ai-fab');
  if (fab) fab.setAttribute('aria-pressed', String(v === 'ai'));
  if (v === '3d') { three?.resize(); three?.sync(); }
  if (v === 'timeline') renderTimeline();
  if (v === 'ai') chatbot?.onShow(focus);
  if (v === 'knowledge' && !skipKbRender) renderKB(kbTab);
}
function toggleAiView() {
  if (document.body.dataset.view === 'ai') setView(lastNonAiView || (three ? '3d' : 'timeline'));
  else setView('ai');
}

function openKBSection(tab, targetSelector = null) {
  rememberNavigation();
  setView('knowledge', false, false, true);
  renderKB(tab, true);
  if (targetSelector) {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        document.querySelector(targetSelector)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    });
  }
}

function restoreNavigation(route) {
  if (!route) return;
  const rebuild = state.set !== route.set;
  Object.assign(state, {
    set: route.set, era: route.era, med: route.med || 'all', year: route.year,
    conv: route.conv, twig: route.twig, doom: route.doom, allEv: route.allEv,
    branchExpanded: !!route.branchExpanded, branchScrollLeft: route.branchScrollLeft || 0,
    tlFilter: route.tlFilter || 'all', tlUni: route.tlUni || ''
  });
  kbTab = KB_TABS.includes(route.kbTab) ? route.kbTab : 'doomsday';
  syncHud();
  setView(route.view, false, false);
  if (rebuild) three?.rebuild();
  setYear(state.year);
  if (route.cid && convById[route.cid]) selectConvergence(route.cid, false, false, null, false);
  else select(route.uid, route.fid, false, false);
  state.allEv = route.allEv;
  renderPanel();
  if (route.view === 'timeline') renderTimeline();
  if (route.view === 'knowledge') renderKB(kbTab);
  updateBackButton();
}

/* ---------- Event Wiring ---------- */
$('#mobile-filter-btn').onclick = () => setFiltersDrawer(true);
$('#close-filters').onclick = () => setFiltersDrawer(false);
$('#drawer-backdrop').onclick = () => setFiltersDrawer(false);
$('#mobile-overview-pill').onclick = () => { renderPanel(); setMobileSheet(true); };

$('#f-uni').innerHTML = `<option value="">All ${unis.length} Universes</option>` + unis.map(u => `<option value="${u.id}">${esc(uname(u))} (${u.films.length})</option>`).join('');
$('#f-uni').onchange = e => {
  const uid = e.target.value || null;
  setFiltersDrawer(false);
  if (document.body.dataset.view === 'timeline') {
    state.tlUni = uid || '';
    renderTimeline();
    if (uid) select(uid, null, false, true);
    else syncHud();
    return;
  }
  state.tlUni = uid || '';
  select(uid, null, true, true);
};
$('#f-set').onchange = e => {
  state.set = e.target.value;
  if (state.uid && state.set === 'core' && !CORE.includes(state.uid)) {
    state.uid = state.fid = null; state.branchExpanded = false;
  }
  if (state.cid && state.set === 'core') {
    const c = convById[state.cid];
    if (!c || !CORE.includes(c.source_universe) || !CORE.includes(c.target_universe)) state.cid = null;
  }
  syncHud(); renderPanel(); three?.rebuild();
};
$('#f-era').onchange = e => { state.era = e.target.value; state.branchScrollLeft = 0; renderPanel(); renderTimeline(); three?.sync(); };
$('#f-med').onchange = e => { state.med = e.target.value; state.branchScrollLeft = 0; renderPanel(); renderTimeline(); three?.sync(); };
$('#t-conv').onchange = e => {
  state.conv = e.target.checked;
  if (!state.conv && state.cid) { state.cid = null; renderPanel(); three?.overview(false); }
  syncHud(); three?.sync();
};
$('#t-twig').onchange = e => { state.twig = e.target.checked; syncHud(); three?.sync(); };
$('#t-doom').onchange = e => { state.doom = e.target.checked; syncHud(); renderPanel(); renderTimeline(); three?.sync(); };

$('#stage-hud').addEventListener('click', e => {
  const b = e.target.closest('[data-hud]');
  if (!b) return;
  const k = b.dataset.hud;
  if (k === 'set') {
    state.set = state.set === 'all' ? 'core' : 'all';
    if (state.uid && state.set === 'core' && !CORE.includes(state.uid)) { state.uid = state.fid = null; state.branchExpanded = false; }
    if (state.cid && state.set === 'core') {
      const c = convById[state.cid];
      if (!c || !CORE.includes(c.source_universe) || !CORE.includes(c.target_universe)) state.cid = null;
    }
    syncHud(); renderPanel(); three?.rebuild();
  } else if (k === 'conv') {
    state.conv = !state.conv;
    if (!state.conv && state.cid) { state.cid = null; renderPanel(); three?.overview(false); }
    syncHud(); three?.sync();
  } else if (k === 'twig') { state.twig = !state.twig; syncHud(); three?.sync(); }
  else if (k === 'doom') { state.doom = !state.doom; syncHud(); renderPanel(); renderTimeline(); three?.sync(); }
  else if (k === 'recenter') { state.branchExpanded = false; select(null, null, true, true); three?.resetCamera(); }
});

$('#reset').onclick = () => {
  rememberNavigation();
  setFiltersDrawer(false);
  Object.assign(state, {
    uid: null, fid: null, cid: null, branchExpanded: false, branchScrollLeft: 0,
    era: 'all', med: 'all', set: 'core', conv: true, twig: true, doom: false, allEv: false, tlFilter: 'all', tlUni: ''
  });
  syncHud();
  setView('3d', false, false);
  three?.rebuild();
  setYear(X1);
  renderTimeline();
  select(null, null, false, false);
  three?.resetCamera();
};

$('#back').onclick = () => {
  if (isMobile() && document.body.classList.contains('mobile-detail-open')) {
    setMobileSheet(false);
    return;
  }
  const prev = navigationHistory.pop();
  if (prev) restoreNavigation(prev);
};
$('#home').onclick = e => { e.preventDefault(); state.branchExpanded = false; select(null, null, true, true, '3d'); three?.resetCamera(); };
$('#quick-doom').onclick = () => openKBSection('doomsday');
$('#footer-doom').onclick = () => openKBSection('doomsday');
$$('#side nav button').forEach(b => { b.onclick = () => setView(b.dataset.view); });

$('#tl-chips').addEventListener('click', e => {
  const b = e.target.closest('[data-tl-filter]'); if (!b) return;
  state.tlFilter = b.dataset.tlFilter;
  $$('#tl-chips .fchip').forEach(c => c.setAttribute('aria-pressed', String(c === b)));
  renderTimeline();
});

document.addEventListener('click', e => {
  const watchBtn = e.target.closest('[data-watch]');
  if (watchBtn) { e.stopPropagation(); return toggleWatched(watchBtn.dataset.watch); }

  if (e.target.closest('[data-close-sheet]')) { setMobileSheet(false); return; }
  if (e.target.closest('[data-open-mobile-sheet]')) { renderPanel(); setMobileSheet(true); return; }

  if (e.target.closest('[data-branch-home]') || e.target.closest('[data-close]')) {
    setMobileSheet(false);
    state.branchExpanded = false;
    return select(null);
  }
  if (e.target.closest('[data-branch-expand]')) {
    state.branchExpanded = !state.branchExpanded;
    renderBranchView();
    if (!state.branchExpanded) three?.resize();
    return;
  }
  const scrollBtn = e.target.closest('[data-branch-scroll]');
  if (scrollBtn) {
    const vp = $('#branch-view .dock-viewport') || $('#branch-view .movie-tree-viewport');
    vp?.scrollBy({ left: +scrollBtn.dataset.branchScroll, behavior: 'smooth' });
    return;
  }
  if (e.target.closest('[data-allev]')) { state.allEv = !state.allEv; return renderPanel(); }

  const openKb = e.target.closest('[data-open-kb]');
  if (openKb) return openKBSection(openKb.dataset.openKb);

  const kbTabBtn = e.target.closest('[data-kb-tab]');
  if (kbTabBtn) return renderKB(kbTabBtn.dataset.kbTab);

  const charModeBtn = e.target.closest('[data-char-mode]');
  if (charModeBtn) {
    kbCharView = charModeBtn.dataset.charMode;
    $$('[data-char-mode]').forEach(c => c.setAttribute('aria-pressed', String(c === charModeBtn)));
    const kbBody = $('#kb-body');
    if (kbBody) {
      kbBody.dataset.charView = kbCharView;
      $$('.char-coin.is-pinned', kbBody).forEach(coin => coin.classList.remove('is-pinned', 'show-actor'));
      $$('.actor-chip.is-active', kbBody).forEach(ch => ch.classList.remove('is-active'));
    }
    return;
  }

  const actorPick = e.target.closest('[data-actor-pick]');
  if (actorPick) {
    const card = actorPick.closest('.kb-card');
    const coin = card?.querySelector('.char-coin');
    const actorImg = coin?.querySelector('.char-coin-actor');
    if (coin && actorImg) {
      actorImg.src = actorPick.dataset.actorPick;
      actorImg.alt = actorPick.dataset.actorName || '';
      if (coin.dataset.actorGallery) {
        try {
          const gal = JSON.parse(coin.dataset.actorGallery);
          const idx = gal.findIndex(g => g.s === actorPick.dataset.actorPick);
          if (idx >= 0) coin.dataset.actorIdx = String(idx);
        } catch { /* ignore */ }
      }
      coin.classList.add('is-pinned', 'show-actor');
      $$('.actor-chip', card).forEach(ch => ch.classList.toggle('is-active', ch === actorPick));
    }
    return;
  }

  const charCoin = e.target.closest('[data-char-flip]');
  if (charCoin) {
    const card = charCoin.closest('.kb-card');
    const actorImg = charCoin.querySelector('.char-coin-actor');
    let gal = null;
    if (charCoin.dataset.actorGallery) {
      try { gal = JSON.parse(charCoin.dataset.actorGallery); } catch { gal = null; }
    }
    if (gal && gal.length > 1 && actorImg) {
      const showingActor = charCoin.classList.contains('is-pinned')
        ? charCoin.classList.contains('show-actor')
        : (kbCharView === 'actor');
      let idx = +(charCoin.dataset.actorIdx || 0);
      if (!showingActor) {
        idx = 0;
        actorImg.src = gal[0].s;
        actorImg.alt = gal[0].n;
        charCoin.dataset.actorIdx = '0';
        charCoin.classList.add('is-pinned', 'show-actor');
      } else if (idx + 1 < gal.length) {
        idx += 1;
        actorImg.src = gal[idx].s;
        actorImg.alt = gal[idx].n;
        charCoin.dataset.actorIdx = String(idx);
        charCoin.classList.add('is-pinned', 'show-actor');
      } else {
        charCoin.dataset.actorIdx = '0';
        charCoin.classList.add('is-pinned');
        charCoin.classList.remove('show-actor');
      }
      const activeSrc = charCoin.classList.contains('show-actor') ? gal[idx].s : '';
      $$('.actor-chip', card).forEach(ch => ch.classList.toggle('is-active', Boolean(activeSrc && ch.dataset.actorPick === activeSrc)));
    } else {
      if (!charCoin.classList.contains('is-pinned')) {
        charCoin.classList.add('is-pinned');
        if (kbCharView !== 'actor') charCoin.classList.add('show-actor');
      } else {
        charCoin.classList.toggle('show-actor');
      }
    }
    return;
  }

  const factionBtn = e.target.closest('[data-kb-faction]');
  if (factionBtn) {
    kbFaction = factionBtn.dataset.kbFaction;
    $$('[data-kb-faction]').forEach(c => c.setAttribute('aria-pressed', String(c === factionBtn)));
    return renderKBBody();
  }

  const kbChar = e.target.closest('[data-kb-character]');
  if (kbChar) return openKBSection('characters', `#character-${CSS.escape(kbChar.dataset.kbCharacter)}`);

  const kbThread = e.target.closest('[data-kb-thread]');
  if (kbThread) return openKBSection('relics', `#thread-${CSS.escape(kbThread.dataset.kbThread)}`);

  const dockF = e.target.closest('[data-dock-f]');
  if (dockF) {
    const f = filmById[dockF.dataset.dockF];
    if (f) { state.branchExpanded = false; select(f.universe_id, f.id, true, true, null, true); }
    return;
  }

  const convBtn = e.target.closest('[data-conv]');
  if (convBtn) {
    return selectConvergence(convBtn.dataset.conv, true, true, '3d', true);
  }

  const jumpF = e.target.closest('[data-jump-f]');
  if (jumpF) {
    const f = filmById[jumpF.dataset.jumpF];
    if (f) { state.branchExpanded = false; select(f.universe_id, f.id, true, true, '3d', true); }
    return;
  }
  const jumpU = e.target.closest('[data-jump-u]');
  if (jumpU) { state.branchExpanded = false; return select(jumpU.dataset.jumpU, null, true, true, '3d', false); }

  const tlF = e.target.closest('[data-tl-f]');
  if (tlF) {
    const f = filmById[tlF.dataset.tlF];
    if (f) select(f.universe_id, f.id, false, true, null, true);
    return;
  }

  const b = e.target.closest('[data-u],[data-f]');
  if (!b) return;
  if (b.dataset.f) {
    const f = filmById[b.dataset.f];
    if (f) select(f.universe_id, f.id, true, true, null, true);
  } else {
    setMobileSheet(false);
    select(b.dataset.u, null, true, true, '3d', false);
  }
});

/* ---------- Live Release Countdown & Post-Countdown Lifecycle (Doomsday -> Secret Wars -> Archive) ---------- */
function updateDoomsdayCountdown() {
  const btn = $('#footer-doom');
  const ttl = $('#doom-badge-title');
  const sub = $('#doom-badge-sub');
  if (!btn || !ttl || !sub) return;

  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const doomsdayDate = new Date(2026, 11, 18).getTime();     // Dec 18, 2026 (local calendar date)
  const secretWarsDate = new Date(2027, 11, 17).getTime();   // Dec 17, 2027 (local calendar date)
  const DAY = 864e5;

  const daysToDoom = Math.round((doomsdayDate - today) / DAY);
  const daysToSW = Math.round((secretWarsDate - today) / DAY);

  btn.classList.remove('is-live');

  if (daysToDoom > 1) {
    ttl.textContent = 'Avengers: Doomsday';
    sub.innerHTML = `Dec 18, 2026 &middot; <span id="days">${daysToDoom} days left</span>`;
    btn.title = `Open Avengers: Doomsday briefing (${daysToDoom} days until Dec 18, 2026)`;
  } else if (daysToDoom === 1) {
    btn.classList.add('is-live');
    ttl.textContent = 'Avengers: Doomsday';
    sub.innerHTML = 'Dec 18, 2026 &middot; <span id="days">Tomorrow!</span>';
    btn.title = 'Avengers: Doomsday opens tomorrow (Dec 18, 2026) — Open final prep briefing';
  } else if (daysToDoom === 0) {
    btn.classList.add('is-live');
    ttl.textContent = 'Avengers: Doomsday';
    sub.innerHTML = '<span id="days">Out Today &middot; In Cinemas Now</span>';
    btn.title = 'Avengers: Doomsday opens today! Open briefing & watchlist';
  } else if (daysToDoom >= -90) {
    // Active 90-day theatrical run after Dec 18, 2026
    btn.classList.add('is-live');
    ttl.textContent = 'Avengers: Doomsday';
    sub.innerHTML = '<span id="days">In Cinemas Now</span> &middot; Dec 18, 2026';
    btn.title = `Avengers: Doomsday is now in cinemas! Next chapter: Avengers: Secret Wars in ${daysToSW} days (Dec 17, 2027)`;
  } else if (daysToSW > 1) {
    // Post-theatrical: seamlessly pivot countdown forward to Avengers: Secret Wars!
    ttl.textContent = 'Avengers: Secret Wars';
    sub.innerHTML = `Dec 17, 2027 &middot; <span id="days">${daysToSW} days left</span>`;
    btn.title = `Avengers: Doomsday released Dec 18, 2026 — ${daysToSW} days until Avengers: Secret Wars`;
  } else if (daysToSW === 1) {
    btn.classList.add('is-live');
    ttl.textContent = 'Avengers: Secret Wars';
    sub.innerHTML = 'Dec 17, 2027 &middot; <span id="days">Tomorrow!</span>';
    btn.title = 'Avengers: Secret Wars opens tomorrow (Dec 17, 2027)';
  } else if (daysToSW >= -90) {
    btn.classList.add('is-live');
    ttl.textContent = 'Avengers: Secret Wars';
    sub.innerHTML = '<span id="days">In Cinemas Now</span> &middot; Dec 17, 2027';
    btn.title = 'Avengers: Secret Wars is now in cinemas! Open Multiverse Saga dossier';
  } else {
    // Evergreen archive mode after the Multiverse Saga concludes
    ttl.textContent = 'The Convergence';
    sub.innerHTML = '<span id="days">Multiverse Saga Archive</span>';
    btn.title = 'Open the complete Avengers: Doomsday & Multiverse Saga briefing';
  }
}
updateDoomsdayCountdown();
setInterval(updateDoomsdayCountdown, 60_000);

const tx = $('#taxis'), track = tx.querySelector('.track'), thumb = tx.querySelector('.thumb');
[1990, 2000, 2010, 2020].forEach(y => track.insertAdjacentHTML('beforeend', `<b style="bottom:${(y - X0) / (X1 - X0) * 100}%">${y}</b>`));

function setYear(v) {
  state.year = Math.max(X0, Math.min(X1, Math.round(v)));
  thumb.style.bottom = (state.year - X0) / (X1 - X0) * 100 + '%';
  thumb.dataset.y = state.year >= X1 ? 'All' : state.year;
  tx.setAttribute('aria-valuenow', state.year);
  tx.setAttribute('aria-valuetext', state.year >= X1 ? 'All years' : 'Up to ' + state.year);
  three?.sync();
  if (document.body.dataset.view === 'timeline') renderTimeline();
  if (state.uid) renderBranchView();
}
const fromPtr = e => { const r = track.getBoundingClientRect(); setYear(X0 + (1 - (e.clientY - r.top) / r.height) * (X1 - X0)); };
track.addEventListener('pointerdown', e => { track.setPointerCapture(e.pointerId); fromPtr(e); });
track.addEventListener('pointermove', e => { if (track.hasPointerCapture(e.pointerId)) fromPtr(e); });
tx.addEventListener('keydown', e => {
  const k = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1, PageUp: 5, PageDown: -5 }[e.key];
  if (k) { setYear(state.year + k); e.preventDefault(); }
  else if (e.key === 'Home') setYear(X0);
  else if (e.key === 'End') setYear(X1);
});

/* Cycle hidden actor face on multi-actor portrait coins (e.g. Rhodey: Don Cheadle <-> Terrence Howard) */
$('#kb-body')?.addEventListener('animationiteration', e => {
  if (e.animationName !== 'charCoinActor') return;
  const coin = e.target?.closest?.('.char-coin[data-actor-gallery]');
  if (!coin || coin.classList.contains('is-pinned')) return;
  try {
    const gal = JSON.parse(coin.dataset.actorGallery);
    if (!gal || gal.length < 2) return;
    const next = (+(coin.dataset.actorIdx || 0) + 1) % gal.length;
    coin.dataset.actorIdx = String(next);
    const img = coin.querySelector('.char-coin-actor');
    if (img) { img.src = gal[next].s; img.alt = gal[next].n; }
  } catch { /* ignore */ }
});

/* Global Escape handler for drawers, mobile sheet & expanded branch overlay */
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  const notice = $('#welcome-notice');
  if (notice && !notice.hidden) return; // Handled by notice modal
  if (document.body.classList.contains('filters-open')) { setFiltersDrawer(false); return; }
  if (document.body.classList.contains('mobile-detail-open')) { setMobileSheet(false); return; }
  if (state.branchExpanded) { state.branchExpanded = false; renderBranchView(); three?.resize(); return; }
});

/* ---------- Boot ---------- */
three = initTree({
  $, esc, reduced, state, unis, byId, filmById, R, CORE, SHORT, uname,
  X0, X1, DOOM_X, MCU, MCU_KEY: MCU_KEY_EVENTS,
  connections: D.connections,
  doomsdayConvergences: doomsdayConvs,
  convById,
  select: (uid, fid) => select(uid, fid, true, true, null, !!fid),
  selectConvergence: cid => selectConvergence(cid, true, true, null, true),
  openDoomsday: () => openKBSection('doomsday')
});
if (!three) {
  $('#stage').innerHTML = `<p style="padding:1.25rem;color:var(--muted)">The 3D Multiverse Tree requires WebGL. Explore all ${films.length} titles via Timeline, Knowledge Base, or the floating AI Assistant.</p>`;
  $('#side nav button[data-view="3d"]').hidden = true;
}

chatbot = initChatbot({
  $, esc, D, R, KB, films, filmById, unis, byId, SHORT, uname,
  allConvs, convById, posterUrl, actorPhotoUrl,
  isWatched, readinessStats, ESSENTIAL_IDS, fmtMins,
  select, selectConvergence, openKBSection, setView, toggleAiView, toggleWatched
});

/* ---------- First-Visit Legal & Unofficial Fan Notice (Browser localStorage — shows once!) ---------- */
(() => {
  const KEY = 'convergence_notice_ack_v1';
  const modal = $('#welcome-notice');
  if (!modal) return;
  let seen = false;
  try { seen = localStorage.getItem(KEY) === '1'; } catch { /* ignore */ }
  if (seen) return;

  modal.hidden = false;
  const dismiss = () => {
    modal.hidden = true;
    try { localStorage.setItem(KEY, '1'); } catch { /* ignore */ }
  };
  $('#notice-accept')?.addEventListener('click', dismiss);
  $('#notice-close')?.addEventListener('click', dismiss);
  modal.addEventListener('click', e => { if (e.target === modal) dismiss(); });
  document.addEventListener('keydown', function onKey(e) {
    if (e.key === 'Escape' && !modal.hidden) {
      dismiss();
      document.removeEventListener('keydown', onKey);
    }
  });
})();

renderPrepSide();
syncHud();
setYear(X1);
renderTimeline();
three?.resize();
select(null, null, false, false);
setView(three ? '3d' : 'timeline', false, false);
updateBackButton();
