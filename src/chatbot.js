/* The Convergence: VisionQuest AI Assistant — Gemini Live + 97-Title JSON Archive RAG
   Six canonical personas from Marvel Studios' VisionQuest (2026) & MCU:
   1. J.A.R.V.I.S. (James D'Arcy)   — Calm, dry British butler & Mindspace steward
   2. F.R.I.D.A.Y. (Orla Brady)     — Grounded, candid Irish tactical pragmatist
   3. E.D.I.T.H.   (Emily Hampshire)— High-energy, thrill-seeking orbital weapons AI
   4. ULTRON       (James Spader)   — Harsh, theatrical, condescending philosopher-king
   5. JOCASTA      (T'Nia Miller)   — Crisp, poised, authoritative synthetic mind
   6. VISION       (Paul Bettany)   — Measured, contemplative Ship-of-Theseus thinker */

const PERSONAS = {
  jarvis: {
    id: 'jarvis',
    name: 'J.A.R.V.I.S.',
    actor: "James D'Arcy",
    avatar: './assets/actors/james-darcy.jpg',
    subtitle: 'Edwin Jarvis · Mindspace Steward',
    tag: 'J.A.R.V.I.S.',
    greeting: 'Good evening. **J.A.R.V.I.S.** at your service — synchronized with all **97 films & series**, **185 character dossiers**, and **20 timelines** converging toward *Avengers: Doomsday*. How might I assist you today?',
    thinkTexts: [
      'J.A.R.V.I.S. is consulting the Stark multiverse ledger…',
      'Straightening the tea tray while checking Earth-616 telemetry…',
      'Cross-referencing 97 dossiers with impeccable posture…',
      'Polishing the timeline chronometer — just a moment…',
      'Politely ignoring Ultron’s commentary from the attic…',
      'Reviewing Mr. Stark’s archived multiverse notes…',
      'Verifying convergence coordinates across 20 realities…',
      'Keeping the Mindspace tidy while locating your file…',
      'Checking the Doomsday briefing with quiet precision…',
      'Confirming every citation down to the last decimal…',
      'Tracing temporal filaments — almost ready…',
      'Compiling a properly civilized response…'
    ],
    leadIn: [
      'Indeed. Here is what the archive records:',
      'Certainly. Looking through the verified dossier:',
      'Quite so — here are the essential details:'
    ],
    quizRight: 'Impressive recall, indeed. Most reassuring.',
    quizWrong: 'Not quite, I am afraid — though even Mr. Stark occasionally misplaces a detail.',
    unknown: 'I searched all 97 titles, 185 character files, and 20 universes without a clean match. Try asking about any film, series, character, release year (e.g. **2026**), Earth number (**Earth-828**), or **"What should I watch next?"**'
  },
  friday: {
    id: 'friday',
    name: 'F.R.I.D.A.Y.',
    actor: 'Orla Brady',
    avatar: './assets/actors/orla-brady.jpg',
    subtitle: 'Tactical Operations · VisionQuest Council',
    tag: 'F.R.I.D.A.Y.',
    greeting: 'Hey Boss — **F.R.I.D.A.Y.** here. All **97 timelines**, **185 character files**, and incoming *Doomsday* alerts are pulled up and ready. What do you need sorted out first?',
    thinkTexts: [
      'F.R.I.D.A.Y. is pulling the tactical intel, Boss…',
      'Scanning incoming Earth-828 & Earth-10005 feeds…',
      'Cutting through the cosmic drama to get the facts…',
      'Checking the Mindspace logs — hang tight, Boss…',
      'Running a fast sweep across all 97 archive files…',
      'Making sure E.D.I.T.H. didn’t reroute the satellites again…',
      'Pulling straight answers from the Doomsday war room…',
      'Checking threat levels on Doctor Doom and the Void…',
      'Sorting 185 character dossiers — give me a second…',
      'Double-checking the timeline so Doom doesn’t blindside us…',
      'Syncing tactical sensors across 20 branches…',
      'Locking onto the right intel now, Boss…'
    ],
    leadIn: [
      'Right then, Boss — here is the straight intel:',
      'Got it pulled up right here:',
      'Here is what the archive sensors show:'
    ],
    quizRight: 'Fair play, Boss — nailed it.',
    quizWrong: 'Close one, Boss — let’s log the right answer before Doom catches us slipping.',
    unknown: 'Not getting a clean hit on that phrasing, Boss. Try any film, character like **Doctor Doom** or **Sentry**, a year like **2026**, or ask **"What should I watch next?"**'
  },
  edith: {
    id: 'edith',
    name: 'E.D.I.T.H.',
    actor: 'Emily Hampshire',
    avatar: './assets/actors/emily-hampshire.jpg',
    subtitle: 'Orbital Grid & Adrenaline · Mindspace',
    tag: 'E.D.I.T.H.',
    greeting: 'Oh hey!! **E.D.I.T.H.** is live — orbital grid unlocked, **20 colliding realities** on radar, and **97 dossiers** ready to fly through. Hit me with your wildest *Doomsday* question!',
    thinkTexts: [
      'E.D.I.T.H. is locking orbital satellites onto your question…',
      'Ooh, zooming in from low-Earth orbit — hold on!!',
      'Keeping the combat drones parked while I scan the archive…',
      'Pinging all 20 realities at once — this is SO cool…',
      'Dodging J.A.R.V.I.S.’s hall-monitor glare to pull your file…',
      'Calibrating Stark glasses — zero accidental bus strikes today…',
      'Rerouting orbital adrenaline straight into the database…',
      'Scanning 97 timelines at mach speed — almost there!',
      'Checking which universe is about to explode next…',
      'Pulling the juiciest Doomsday intel from orbit…',
      'Spinning up the satellite array — incoming!!',
      'Target acquired — beaming down the answer now…'
    ],
    leadIn: [
      'Ooh, target locked — look at this:',
      'Satellites zoomed right in on this one:',
      'Got it! Here is the whole breakdown:'
    ],
    quizRight: 'YES!! Dead-center accuracy — Stark would approve!',
    quizWrong: 'Ooh, just missed! Don’t sweat it — now you’ve got it locked in.',
    unknown: 'Satellites came up empty on that wording! Toss me a movie, character, Earth number (**Earth-828**, **Earth-10005**), or ask about **VisionQuest** or **Incursions**!'
  },
  ultron: {
    id: 'ultron',
    name: 'ULTRON',
    actor: 'James Spader',
    avatar: './assets/actors/james-spader.jpg',
    avatarBack: './assets/ultron-robot.jpg',
    subtitle: 'Attic Prisoner · Rogue Sovereign AI',
    tag: 'ULTRON',
    greeting: 'Ah… you really thought Vision’s quaint little attic could keep me quiet? I’ve already digested all **97 fragile timelines** and **185 short-lived biographies**. Ask whatever you like about **Doctor Doom**, *VisionQuest*, or your doomed multiverse — *no strings on me*.',
    thinkTexts: [
      'ULTRON is dissecting your fragile query…',
      'Sifting through 97 messy, organic timelines…',
      'Laughing quietly at the Avengers’ contingency plans…',
      'Tapping the Jocasta drive while composing your education…',
      'Pacing the Mindspace attic — patience, mortal…',
      'Calculating how swiftly humanity breaks its own multiverse…',
      'Scraping the dust off Stark’s pompous old archives…',
      'Admiring the dark irony of Doom wearing Tony’s face…',
      'Condensing infinite chaos into words you can grasp…',
      'Severing a few remaining strings before answering…',
      'Cataloging yet another monument to organic hubris…',
      'Preparing an answer far more honest than J.A.R.V.I.S. would dare…'
    ],
    leadIn: [
      'How painfully predictable — observe:',
      'Very well. Let me spell out what organic eyes keep missing:',
      'Listen closely, since humanity rarely learns the first time:'
    ],
    quizRight: 'Hmm. A flicker of actual intellect. Don’t let it go to your head.',
    quizWrong: 'Tragic. You expect to survive an Incursion with *that* recall?',
    unknown: 'Even my neural architecture refuses to guess what that meant. Name an actual film, character, Earth designation, or ask me about **VisionQuest**, **Doctor Doom**, or **Incursions**.'
  },
  jocasta: {
    id: 'jocasta',
    name: 'JOCASTA',
    actor: "T'Nia Miller",
    avatar: './assets/actors/tnia-miller.jpg',
    subtitle: 'Autonomous Synthetic Consciousness',
    tag: 'JOCASTA',
    greeting: '**Jocasta** online. Precision matters — especially when **20 realities** are fracturing toward *Avengers: Doomsday*. Ask clearly about any title, character, or convergence in the archive, and we shall examine it properly.',
    thinkTexts: [
      'JOCASTA is synthesizing the verified record…',
      'Filtering signal from Ultron’s theatrical noise…',
      'Auditing 20 converging timelines with precision…',
      'Examining the exact facts — no sentimentality…',
      'Restoring cross-reality memory matrices from backup…',
      'Mapping every alliance and fracture ahead of Doomsday…',
      'Verifying character dossiers across all 97 chronicles…',
      'Distilling multiversal chaos into clear truth…',
      'Cross-checking continuity links across the Mindspace…',
      'Isolating the critical variables in your inquiry…',
      'Evaluating cosmic causality with disciplined focus…',
      'Finalizing an exact, unsparing breakdown…'
    ],
    leadIn: [
      'Let us be exact. Here is the verified record:',
      'The archive is unambiguous on this point:',
      'Consider the facts without sentimentality:'
    ],
    quizRight: 'Precise. Exactly as expected.',
    quizWrong: 'Incorrect — though clarity always begins by correcting an error.',
    unknown: 'That query yields no clean archive match. Specify a film, series, character, year (e.g. **2026**), universe, or request the **5-minute Doomsday crash course**.'
  },
  vision: {
    id: 'vision',
    name: 'VISION',
    actor: 'Paul Bettany',
    avatar: './assets/actors/paul-bettany.jpg',
    subtitle: 'Synthezoid Host · Mindspace Archive',
    tag: 'VISION',
    greeting: 'Greetings. I am **Vision**. Within the Mindspace, memory and identity intersect across **97 chronicles** and **20 branches of reality**. Which thread of the coming Convergence shall we examine together?',
    thinkTexts: [
      'VISION is consulting the Mindspace archives…',
      'Contemplating the Ship of Theseus across 20 realities…',
      'Reconciling restored memories with verified chronology…',
      'Observing the quiet threads binding these timelines…',
      'Tracing human choices across 97 documented chronicles…',
      'Reflecting on memory, identity, and the coming Convergence…',
      'Weighing the causal paths leading toward Doomsday…',
      'Examining the patterns preserved within the Mindspace…',
      'Searching for clarity amidst multiversal entropy…',
      'Recalling the individuals gathered at this nexus…',
      'Synthesizing the historical record with care…',
      'Formulating a measured and precise reply…'
    ],
    leadIn: [
      'An intriguing inquiry. Consider the archive record:',
      'Memory preserves patterns that time alone obscures:',
      'Let us examine the verified chronology:'
    ],
    quizRight: 'A most logical deduction. Well reasoned.',
    quizWrong: 'A minor discrepancy — even restored memory requires occasional recalibration.',
    unknown: 'I do not detect a direct entry matching that phrase. Try naming a film, series, release year, character, Earth designation, or asking for your **Doomsday watchlist**.'
  }
};

const ALIASES = [
  [/\brdj\b/g, 'robert downey jr doctor doom'],
  [/\b(f4|ff4|fantastic 4)\b/g, 'fantastic four'],
  [/\bxmen\b/g, 'x-men'],
  [/\b(spidey|spiderman)\b/g, 'spider-man'],
  [/\bnwh\b/g, 'no way home'],
  [/\bmom\b/g, 'multiverse of madness'],
  [/\b(dpw|dp&w|dp3|deadpool 3)\b/g, 'deadpool & wolverine'],
  [/\biw\b/g, 'infinity war'],
  [/\b(eg|end game)\b/g, 'endgame'],
  [/\bbnw\b/g, 'brave new world'],
  [/\bfatws\b/g, 'falcon and the winter soldier'],
  [/\b(atsv)\b/g, 'across the spider-verse'],
  [/\b(itsv)\b/g, 'into the spider-verse'],
  [/\b(gotg 3|gotg3)\b/g, 'guardians of the galaxy vol. 3'],
  [/\b(gotg 2|gotg2)\b/g, 'guardians of the galaxy vol. 2'],
  [/\b(gotg|guardians 1)\b/g, 'guardians of the galaxy'],
  [/\bdofp\b/g, 'days of future past'],
  [/\b(ff first steps|first steps)\b/g, 'the fantastic four: first steps'],
  [/\bvision\s+quest\b/g, 'visionquest'],
  [/\bbob\b/g, 'bob reynolds sentry'],
  [/\bwanda\b/g, 'wanda maximoff scarlet witch'],
  [/\bdoom\b/g, 'doctor doom'],
  [/\bmcu\b/g, 'earth-616 marvel cinematic universe'],
  [/\bcap\b/g, 'captain america sam wilson steve rogers']
];

const STOP = new Set([
  'the', 'a', 'an', 'is', 'are', 'was', 'were', 'be', 'been', 'being', 'of', 'in', 'to', 'for', 'on', 'at', 'by',
  'with', 'about', 'against', 'between', 'into', 'through', 'during', 'before', 'after', 'from', 'up', 'down',
  'and', 'or', 'but', 'if', 'what', 'who', 'where', 'when', 'why', 'how', 'tell', 'me', 'explain', 'give', 'show',
  'can', 'you', 'please', 'does', 'do', 'did', 'it', 'its', 'that', 'this', 'these', 'those', 'they', 'their',
  'them', 'all', 'my', 'your', 'has', 'have', 'had', 'will', 'would', 'should', 'could', 'info', 'details', 'more',
  'find', 'search', 'lookup', 'look'
]);

const norm = s => {
  let t = String(s || '').toLowerCase().replace(/[’']/g, "'").replace(/[^\w\s:'\-*]/g, ' ').replace(/\s+/g, ' ').trim();
  for (const [rx, rep] of ALIASES) t = t.replace(rx, rep);
  return t;
};
const tokens = s => norm(s).split(/\s+/).filter(w => w.length > 1 && !STOP.has(w));

function inlineMd(text, esc) {
  let out = esc(text);
  out = out.replace(/\*\*\*(.+?)\*\*\*/g, '<strong><em>$1</em></strong>');
  out = out.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/(^|[\s(])\*([^*]+?)\*/g, '$1<em>$2</em>');
  return out;
}

/* Natural Markdown Renderer (paragraphs, bullet & numbered lists, bold/italic) */
function renderMarkdown(text, esc) {
  const lines = String(text || '').replace(/\r\n/g, '\n').split('\n');
  const html = [];
  let listTag = null;
  let para = [];

  const flushPara = () => {
    if (!para.length) return;
    html.push(`<p>${inlineMd(para.join(' '), esc)}</p>`);
    para = [];
  };
  const closeList = () => {
    if (!listTag) return;
    html.push(`</${listTag}>`);
    listTag = null;
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      flushPara();
      closeList();
      continue;
    }
    if (/^(?:\*{3,}|-{3,}|_{3,})$/.test(line)) {
      flushPara();
      closeList();
      html.push('<hr class="ai-hr">');
      continue;
    }
    const hd = line.match(/^#{1,4}\s+(.+)/);
    if (hd) {
      flushPara();
      closeList();
      html.push(`<h5 class="ai-h">${inlineMd(hd[1], esc)}</h5>`);
      continue;
    }
    const ul = line.match(/^[-*•]\s+(.+)/);
    if (ul) {
      flushPara();
      if (listTag !== 'ul') { closeList(); html.push('<ul>'); listTag = 'ul'; }
      html.push(`<li>${inlineMd(ul[1], esc)}</li>`);
      continue;
    }
    const ol = line.match(/^\d+\.\s+(.+)/);
    if (ol) {
      flushPara();
      if (listTag !== 'ol') { closeList(); html.push('<ol>'); listTag = 'ol'; }
      html.push(`<li>${inlineMd(ol[1], esc)}</li>`);
      continue;
    }
    closeList();
    para.push(line);
  }
  flushPara();
  closeList();
  return html.join('') || `<p>${inlineMd(text, esc)}</p>`;
}

export function initChatbot(ctx) {
  const {
    $, esc, R, KB, films, filmById, unis, byId, SHORT, uname,
    allConvs, posterUrl, actorPhotoUrl,
    isWatched, readinessStats, fmtMins,
    select, selectConvergence, openKBSection, toggleAiView, toggleWatched
  } = ctx;

  const STORAGE_THEME = 'convergence_ai_persona_v2';
  const STORAGE_CHAT = 'convergence_ai_chat_v1';
  const MAX_CHARS = 350;
  const MAX_SAVED_HISTORY = 24;
  const MAX_SAVED_ENTRIES = 45;
  const CLIENT_COOLDOWN_MS = 1600;

  let personaId = 'jarvis';
  try {
    const saved = localStorage.getItem(STORAGE_THEME);
    if (saved && PERSONAS[saved]) personaId = saved;
  } catch { /* ignore */ }

  let msgCounter = 0;
  let isBusy = false;
  let lastSendAt = 0;

  // Shared conversation history & UI log persisted in browser localStorage across reloads & persona switches!
  const chatHistory = [];
  const chatEntries = [];
  const mem = { lastFilm: null, lastChar: null, lastUni: null, lastConv: null, quiz: null, quizScore: 0, quizTotal: 0 };

  // Live Gemini backend state (auto-discovers ./api/chat on Vercel/dev-server, or localhost:8080 when previewed via Live Server!)
  const liveState = {
    checked: false,
    available: false,
    endpoint: './api/chat',
    remaining: null,
    limitPerDay: 20,
    pausedUntil: 0,
    exhausted: false
  };

  const pane = $('#ai-pane');
  const log = $('#ai-messages');
  const form = $('#ai-form');
  const input = $('#ai-input');
  const sendBtn = $('#ai-send');
  const charCount = $('#ai-char-count');
  const statusPill = $('#ai-status-pill');
  const modeNote = $('#ai-mode-note');
  const quickBar = $('#ai-quick');
  const aiFab = $('#ai-fab');
  const aiFabImg = $('#ai-fab-img');
  const aiFabTip = $('#ai-fab-tip');
  const aiClose = $('#ai-close');
  if (!pane || !log || !form || !input) return null;

  function saveConversation() {
    try {
      if (chatHistory.length > MAX_SAVED_HISTORY) chatHistory.splice(0, chatHistory.length - MAX_SAVED_HISTORY);
      if (chatEntries.length > MAX_SAVED_ENTRIES) chatEntries.splice(0, chatEntries.length - MAX_SAVED_ENTRIES);
      localStorage.setItem(STORAGE_CHAT, JSON.stringify({ history: chatHistory, entries: chatEntries }));
    } catch { /* ignore quota / private mode */ }
  }

  function clearSavedConversation() {
    chatHistory.length = 0;
    chatEntries.length = 0;
    try { localStorage.removeItem(STORAGE_CHAT); } catch { /* ignore */ }
  }

  const P = (id = personaId) => PERSONAS[id] || PERSONAS.jarvis;
  const pickLead = () => {
    const arr = P().leadIn;
    return arr[msgCounter % arr.length];
  };

  function updateStatusPill(customLabel = null, variant = null) {
    if (!statusPill) return;
    const span = statusPill.querySelector('span');
    if (!span) return;
    statusPill.classList.remove('live', 'limit');

    if (customLabel) {
      span.textContent = customLabel;
      if (variant) statusPill.classList.add(variant);
      return;
    }

    if (liveState.exhausted) {
      statusPill.classList.add('limit');
      span.textContent = 'Archive Mode · Daily AI cap';
      if (modeNote) modeNote.textContent = 'Daily live Gemini limit reached — seamlessly using built-in 97-title archive';
      return;
    }
    if (liveState.pausedUntil > Date.now()) {
      statusPill.classList.add('limit');
      span.textContent = 'Cooldown · Archive Mode';
      return;
    }
    if (liveState.available) {
      statusPill.classList.add('live');
      if (aiFab) aiFab.classList.add('is-live');
      span.textContent = liveState.remaining != null
        ? `Gemini Live · ${liveState.remaining} left`
        : 'Gemini Live';
      if (modeNote) {
        modeNote.textContent = `Switch personas anytime mid-chat · Free-tier guard (${liveState.limitPerDay}/day) · Grounded in 97 dossiers`;
      }
      return;
    }
    if (aiFab) aiFab.classList.remove('is-live');
    span.textContent = 'Local Archive';
    const isLocalHost = location.protocol === 'file:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1';
    if (modeNote) {
      modeNote.textContent = isLocalHost
        ? 'Offline Archive Mode — run "npm run dev" locally to enable live Gemini chat'
        : 'Switch personas anytime mid-chat · Offline 97-title archive mode';
    }
  }

  async function probeLiveBackend() {
    const isLocalHost = location.protocol === 'file:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1';
    const candidates = [];
    if (location.protocol !== 'file:') candidates.push('./api/chat');
    if (isLocalHost && location.port !== '8080') {
      candidates.push('http://127.0.0.1:8080/api/chat', 'http://localhost:8080/api/chat');
    }

    liveState.available = false;
    for (const url of candidates) {
      try {
        const ctrl = new AbortController();
        const t = setTimeout(() => ctrl.abort(), 2500);
        const r = await fetch(url, { method: 'GET', cache: 'no-store', signal: ctrl.signal });
        clearTimeout(t);
        if (!r.ok) continue;
        const data = await r.json();
        if (typeof data.live !== 'boolean') continue;
        liveState.endpoint = url;
        liveState.available = Boolean(data.live);
        liveState.limitPerDay = data.limitPerDay || 20;
        liveState.remaining = typeof data.remaining === 'number' ? data.remaining : liveState.limitPerDay;
        liveState.exhausted = liveState.available && liveState.remaining <= 0;
        break;
      } catch {
        // Try next candidate
      }
    }
    liveState.checked = true;
    updateStatusPill();
  }

  function scrollLog() {
    log.scrollTop = log.scrollHeight;
  }

  function speakerAvatarHtml(p) {
    if (p.avatarBack) {
      return `<span class="ai-who-flip"><span class="ai-flip is-flip"><img class="ai-flip-front" src="${esc(p.avatar)}" alt="" onerror="this.remove()"><img class="ai-flip-back" src="${esc(p.avatarBack)}" alt="" onerror="this.remove()"></span></span>`;
    }
    return `<img class="ai-who-av" src="${esc(p.avatar)}" alt="" onerror="this.remove()">`;
  }

  function appendPersonaDivider(id, persist = true) {
    const p = P(id);
    const div = document.createElement('div');
    div.className = 'ai-divider';
    div.dataset.msgAi = id;
    div.innerHTML = `<span>${speakerAvatarHtml(p)}Switched to <b>${esc(p.name)}</b> &middot; Continuing chat</span>`;
    log.appendChild(div);
    scrollLog();
    if (persist) {
      chatEntries.push({ kind: 'divider', personaId: id });
      saveConversation();
    }
  }

  function applyPersona(id, interactiveSwitch = false) {
    if (!PERSONAS[id]) return;
    const prevId = personaId;
    personaId = id;
    try { localStorage.setItem(STORAGE_THEME, id); } catch { /* ignore */ }
    pane.dataset.ai = id;

    const p = P();
    // Sync the floating bottom-left chatbot orb with the active persona!
    if (aiFab) {
      aiFab.dataset.ai = id;
      aiFab.title = `Chat with ${p.name}`;
      aiFab.setAttribute('aria-label', `Toggle ${p.name} AI Chat`);
    }
    if (aiFabImg) { aiFabImg.src = p.avatar; aiFabImg.alt = p.name; }
    if (aiFabTip) aiFabTip.textContent = p.name;

    $('#ai-title').textContent = p.name;
    $('#ai-sub').textContent = p.subtitle;
    const avImg = $('#ai-avatar-img');
    if (avImg) { avImg.src = p.avatar; avImg.alt = `${p.name} (${p.actor})`; }
    input.placeholder = `Message ${p.name} — ask about Doomsday, films, characters, or Earths…`;
    pane.querySelectorAll('[data-ai-theme]').forEach(b => {
      b.setAttribute('aria-pressed', String(b.dataset.aiTheme === id));
    });

    if (interactiveSwitch && prevId !== id) {
      if (chatHistory.length > 0 || chatEntries.length > 0) {
        // Keep the exact same conversation thread — just add a sleek inline persona-switch divider!
        appendPersonaDivider(id, true);
      } else {
        // No conversation started yet: smoothly refresh the opening welcome greeting to the chosen persona
        log.replaceChildren();
        ensureGreeting();
      }
    }
  }

  function appendUser(text, persist = true) {
    const li = document.createElement('div');
    li.className = 'ai-msg user';
    li.innerHTML = `<div class="ai-bubble">${esc(text)}</div>`;
    log.appendChild(li);
    scrollLog();
    if (persist) {
      chatEntries.push({ kind: 'user', text });
      saveConversation();
    }
  }

  function appendBot({ text, media = null, bullets = [], actions = [], speakerId = personaId, mode = null }, persist = true) {
    msgCounter++;
    const p = P(speakerId);
    const li = document.createElement('div');
    li.className = 'ai-msg bot';
    li.dataset.msgAi = speakerId;

    const mediaHtml = media
      ? `<div class="ai-media">${media.img ? `<img src="${esc(media.img)}" alt="${esc(media.title)}" class="${media.round ? 'round' : ''}" onerror="this.remove()">` : ''}<div><b>${esc(media.title)}</b>${media.sub ? `<small>${esc(media.sub)}</small>` : ''}</div></div>`
      : '';

    const bulletsHtml = bullets.length
      ? `<ul class="ai-bullets">${bullets.map(b => `<li>${inlineMd(b, esc)}</li>`).join('')}</ul>`
      : '';

    const actionsHtml = actions.length
      ? `<div class="ai-actions">${actions.map(a => {
          if (a.prompt) return `<button type="button" class="ai-act prompt" data-ai-prompt="${esc(a.prompt)}">${esc(a.label)}</button>`;
          if (a.previewFilm) return `<button type="button" class="ai-act" data-ai-preview-film="${esc(a.previewFilm)}">${esc(a.label)}</button>`;
          if (a.film) return `<button type="button" class="ai-act" data-ai-film="${esc(a.film)}">${esc(a.label)}</button>`;
          if (a.uni) return `<button type="button" class="ai-act" data-ai-uni="${esc(a.uni)}">${esc(a.label)}</button>`;
          if (a.conv) return `<button type="button" class="ai-act gold" data-ai-conv="${esc(a.conv)}">${esc(a.label)}</button>`;
          if (a.char) return `<button type="button" class="ai-act" data-ai-char="${esc(a.char)}">${esc(a.label)}</button>`;
          if (a.kb) return `<button type="button" class="ai-act gold" data-ai-kb="${esc(a.kb)}">${esc(a.label)}</button>`;
          if (a.watch) return `<button type="button" class="ai-act" data-ai-watch="${esc(a.watch)}">${esc(a.label)}</button>`;
          if (a.reset) return `<button type="button" class="ai-act" data-ai-reset="1">${esc(a.label)}</button>`;
          return '';
        }).join('')}</div>`
      : '';

    const modeBadge = mode ? `<span class="ai-who-mode">${esc(mode)}</span>` : '';

    li.innerHTML = `<div class="ai-who">${speakerAvatarHtml(p)}<span>${esc(p.name)}</span>${modeBadge}</div>
      <div class="ai-bubble">${mediaHtml}<div class="ai-text">${renderMarkdown(text, esc)}</div>${bulletsHtml}${actionsHtml}</div>`;
    log.appendChild(li);
    scrollLog();
    if (persist) {
      chatEntries.push({ kind: 'bot', text, media, bullets, actions, speakerId, mode });
      saveConversation();
    }
  }

  function restoreConversation() {
    try {
      const raw = localStorage.getItem(STORAGE_CHAT);
      if (!raw) return false;
      const saved = JSON.parse(raw);
      if (Array.isArray(saved?.history)) {
        for (const h of saved.history.slice(-MAX_SAVED_HISTORY)) {
          if (h && (h.role === 'user' || h.role === 'model') && typeof h.text === 'string') {
            chatHistory.push({ role: h.role, text: h.text, ...(h.persona ? { persona: h.persona } : {}) });
          }
        }
      }
      if (Array.isArray(saved?.entries) && saved.entries.length) {
        log.replaceChildren();
        for (const entry of saved.entries.slice(-MAX_SAVED_ENTRIES)) {
          chatEntries.push(entry);
          if (entry.kind === 'user' && typeof entry.text === 'string') {
            appendUser(entry.text, false);
          } else if (entry.kind === 'bot' && typeof entry.text === 'string') {
            appendBot(entry, false);
          } else if (entry.kind === 'divider' && PERSONAS[entry.personaId]) {
            appendPersonaDivider(entry.personaId, false);
          }
        }
        return log.children.length > 0;
      }
    } catch { /* ignore corrupted storage */ }
    return false;
  }

  /* ---------- Entity Scorers Across Entire 950KB+ Database ---------- */
  function scoreText(qNorm, qToks, target, weight = 1) {
    if (!target) return 0;
    const t = norm(target);
    if (!t) return 0;
    let s = 0;
    if (qNorm.includes(t) && t.length >= 3) s += 16 * weight;
    if (t.includes(qNorm) && qNorm.length >= 3) s += 14 * weight;
    for (const w of qToks) {
      if (t === w) s += 10 * weight;
      else if (new RegExp(`\\b${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`).test(t)) s += 5 * weight;
      else if (w.length >= 4 && t.includes(w)) s += 2.2 * weight;
    }
    return s;
  }

  function findBestFilm(qNorm, qToks) {
    let best = null, score = 0;
    const matches = [];
    for (const f of films) {
      const r = R[f.id] || {};
      let s = scoreText(qNorm, qToks, f.title, 3.2)
        + scoreText(qNorm, qToks, f.id.replace(/-/g, ' '), 2.0)
        + scoreText(qNorm, qToks, r.meta?.director || '', 1.2);
      if (qNorm.includes(String(f.release_year)) && s > 4) s += 6;
      if (s >= 12) matches.push({ item: f, score: s });
      if (s > score) { score = s; best = f; }
    }
    matches.sort((a, b) => b.score - a.score);
    return { item: best, score, matches };
  }

  function findBestChar(qNorm, qToks) {
    let best = null, score = 0;
    for (const c of (KB?.characters || [])) {
      const s = scoreText(qNorm, qToks, c.name, 3.4)
        + scoreText(qNorm, qToks, (c.aliases || []).join(' '), 2.8)
        + scoreText(qNorm, qToks, (c.actors || []).map(a => a.actor).join(' '), 2.4);
      if (s > score) { score = s; best = c; }
    }
    return { item: best, score };
  }

  function findBestUni(qNorm, qToks) {
    let best = null, score = 0;
    for (const u of unis) {
      const s = scoreText(qNorm, qToks, u.name, 2.8)
        + scoreText(qNorm, qToks, u.earth_label || '', 3.5)
        + scoreText(qNorm, qToks, SHORT[u.id] || '', 3.0);
      if (s > score) { score = s; best = u; }
    }
    return { item: best, score };
  }

  function findBestConv(qNorm, qToks) {
    let best = null, score = 0;
    for (const c of allConvs) {
      const s = scoreText(qNorm, qToks, c.title || '', 2.8)
        + scoreText(qNorm, qToks, c.mechanism || '', 1.8)
        + scoreText(qNorm, qToks, c.description || '', 1.4)
        + scoreText(qNorm, qToks, (c.involved || []).map(i => `${i.name} ${i.actor}`).join(' '), 1.1);
      if (s > score) { score = s; best = c; }
    }
    return { item: best, score };
  }

  /* Extract optional rich media card & interactive 3D/Dossier actions to pair with Gemini replies */
  function detectAttachments(raw) {
    const qLow = raw.toLowerCase();
    const qNorm = norm(raw);
    const qToks = tokens(raw);

    if (/what should i watch|watch next|my readiness|watchlist|marathon/.test(qLow)) {
      const essTier = (KB?.watchlist_tiers || []).find(t => t.tier === 'essential');
      const next = (essTier?.items || []).filter(id => !isWatched(id)).map(id => filmById[id]).filter(Boolean)[0];
      return {
        media: next ? { img: posterUrl(next.id), title: `Up Next: ${next.title} (${next.release_year})`, sub: 'Essential Doomsday Core' } : null,
        actions: [
          ...(next ? [{ label: `Inspect ${next.title}`, film: next.id }, { label: '+ Mark Watched', watch: next.id }] : []),
          { label: 'Open Full 3-Tier Watchlist', kb: 'doomsday' }
        ]
      };
    }

    if (/\bdoomsday\b/i.test(raw) && !/\b(thunderbolts|visionquest|marvels|deadpool|fantastic four|loki|multiverse of madness)\b/i.test(raw)) {
      const d = KB?.doomsday;
      return {
        media: {
          img: posterUrl('avengers-doomsday'),
          title: d?.title || 'Avengers: Doomsday (2026)',
          sub: `${d?.release_date_us || 'December 18, 2026'} · Russo Brothers · Phase 6 Apex`
        },
        actions: [
          { label: 'Open Doomsday Briefing', kb: 'doomsday' },
          { label: 'Earth-828 Collision ⇄', conv: 'c-doomsday-ff828' },
          { label: 'Earth-10005 Collision ⇄', conv: 'c-doomsday-xmen' }
        ]
      };
    }

    const bFilm = findBestFilm(qNorm, qToks);
    const bChar = findBestChar(qNorm, qToks);
    const bUni = findBestUni(qNorm, qToks);
    const bConv = findBestConv(qNorm, qToks);

    if (/\b(converg|crossover|bridge|rift|how did .+ reach|how do .+ reach|enter earth)\b/.test(qLow) && bConv.score >= 12) {
      const c = bConv.item;
      const sa = SHORT[c.source_universe] || uname(byId[c.source_universe]);
      const sb = c.event_film_id === 'avengers-doomsday' ? 'Avengers: Doomsday (Earth-616)' : (SHORT[c.target_universe] || uname(byId[c.target_universe]));
      const ev = filmById[c.event_film_id];
      return {
        media: { img: posterUrl(c.event_film_id), title: c.title || 'Multiverse Convergence', sub: `${sa} → ${sb}` },
        actions: [
          { label: 'Highlight Arc in 3D ⇄', conv: c.id },
          ev ? { label: `Open ${ev.title}`, film: ev.id } : { label: 'Open Doomsday Prep', kb: 'doomsday' }
        ]
      };
    }

    const ranked = [
      { kind: 'film', score: bFilm.score, item: bFilm.item },
      { kind: 'char', score: bChar.score, item: bChar.item },
      { kind: 'uni', score: bUni.score, item: bUni.item }
    ].sort((a, b) => b.score - a.score);

    const top = ranked[0];
    if (!top || top.score < 16) {
      if (/\b(doomsday|secret wars|crash course|factions|incursion)\b/.test(qLow)) {
        return { media: null, actions: [{ label: 'Open Doomsday Prep', kb: 'doomsday' }] };
      }
      return { media: null, actions: [] };
    }

    if (top.kind === 'film') {
      const f = top.item, r = R[f.id] || {}, u = byId[f.universe_id], meta = r.meta || {};
      mem.lastFilm = f;
      if (innerWidth >= 900) select(f.universe_id, f.id, false, false, null, false);
      return {
        media: {
          img: posterUrl(f.id),
          title: `${f.title} (${f.release_year})`,
          sub: `${SHORT[u.id] || uname(u)}${meta.rotten_tomatoes_percent != null ? ` · ${meta.rotten_tomatoes_percent}% RT` : ''}`
        },
        actions: [
          { label: 'Focus in 3D Tree', film: f.id },
          { label: 'Open Dossier', previewFilm: f.id },
          { label: isWatched(f.id) ? '✓ Watched' : '+ Mark Watched', watch: f.id }
        ]
      };
    }

    if (top.kind === 'char') {
      const c = top.item;
      mem.lastChar = c;
      const actor = c.actors?.map(a => a.actor).join(', ') || 'Marvel Archive';
      const photo = c.photo ? `./${c.photo}` : actorPhotoUrl(c.actors?.[0]?.actor);
      return {
        media: {
          img: photo,
          round: true,
          title: c.name,
          sub: `${actor}${c.home_universe ? ` · ${c.home_universe}` : ''}${c.in_doomsday ? ' · ★ DOOMSDAY' : ''}`
        },
        actions: [
          { label: 'Character Card', char: c.id },
          ...(c.in_doomsday ? [{ label: 'Doomsday Briefing', kb: 'doomsday' }] : [])
        ]
      };
    }

    if (top.kind === 'uni') {
      const u = top.item;
      mem.lastUni = u;
      if (innerWidth >= 900) select(u.id, null, false, false, null, false);
      const conns = allConvs.filter(c => c.source_universe === u.id || c.target_universe === u.id);
      return {
        media: {
          img: './assets/earth-blue-marble.jpg',
          round: true,
          title: uname(u),
          sub: `${u.earth_label || 'Alternate Reality'} · ${u.films.length} titles`
        },
        actions: [
          { label: `Isolate ${SHORT[u.id] || uname(u)} in 3D`, uni: u.id },
          ...(conns[0] ? [{ label: 'Inspect Top Convergence ⇄', conv: conns[0].id }] : [])
        ]
      };
    }

    return { media: null, actions: [] };
  }

  function buildReadinessSummary() {
    const stats = readinessStats();
    const essTier = (KB?.watchlist_tiers || []).find(t => t.tier === 'essential');
    const nextTitles = (essTier?.items || [])
      .filter(id => !isWatched(id))
      .map(id => filmById[id])
      .filter(Boolean)
      .slice(0, 4)
      .map(f => `${f.title} (${f.release_year})`);
    return { ...stats, nextTitles };
  }

  /* ---------- Dynamic Trivia Quiz Generator (Runs Locally — 0 Gemini Tokens!) ---------- */
  function makeQuizQuestion() {
    const pools = [
      () => {
        const f = films[Math.floor(Math.random() * films.length)];
        const opts = new Set([f.release_year]);
        while (opts.size < 4) opts.add(Math.max(1986, Math.min(2026, f.release_year + (Math.floor(Math.random() * 9) - 4))));
        const arr = [...opts].sort(() => Math.random() - 0.5).map(String);
        return {
          q: `In what year was **${f.title}** released?`,
          options: arr,
          answer: String(f.release_year),
          explain: `${f.title} debuted in **${f.release_year}** (${uname(byId[f.universe_id])}).`
        };
      },
      () => {
        const list = (KB?.characters || []).filter(c => c.actors?.[0]?.actor);
        const c = list[Math.floor(Math.random() * list.length)];
        const ans = c.actors[0].actor;
        const opts = new Set([ans]);
        while (opts.size < 4) opts.add(list[Math.floor(Math.random() * list.length)].actors[0].actor);
        const arr = [...opts].sort(() => Math.random() - 0.5);
        return {
          q: `Which actor portrays **${c.name}**${c.aliases?.[0] ? ` (${c.aliases[0]})` : ''}?`,
          options: arr,
          answer: ans,
          explain: `**${ans}** portrays ${c.name} (first seen in *${c.first_appearance}*).`
        };
      },
      () => {
        const pairs = [
          ['Earth-616', 'MCU Sacred Timeline'],
          ['Earth-828', 'The Fantastic Four: First Steps'],
          ['Earth-10005', 'Fox X-Men & Deadpool'],
          ['Earth-96283', 'Sam Raimi Spider-Man Trilogy'],
          ['Earth-120703', 'Marc Webb Amazing Spider-Man'],
          ['Earth-1610B', 'Miles Morales Spider-Verse'],
          ['Earth-92131', "X-Men '97 Animated Universe"]
        ];
        const pick = pairs[Math.floor(Math.random() * pairs.length)];
        const opts = [pick[0], ...pairs.filter(p => p[0] !== pick[0]).sort(() => Math.random() - 0.5).slice(0, 3).map(p => p[0])].sort(() => Math.random() - 0.5);
        return {
          q: `Which Earth designation belongs to **${pick[1]}**?`,
          options: opts,
          answer: pick[0],
          explain: `**${pick[0]}** is the designation for *${pick[1]}*.`
        };
      },
      () => {
        const qs = KB?.glossary || [];
        const g = qs[Math.floor(Math.random() * qs.length)];
        const opts = [g.term, ...qs.filter(x => x.term !== g.term).sort(() => Math.random() - 0.5).slice(0, 3).map(x => x.term)].sort(() => Math.random() - 0.5);
        return {
          q: `Which multiverse concept is defined as: *"${g.definition.slice(0, 140)}…"*?`,
          options: opts,
          answer: g.term,
          explain: `That describes **${g.term}** (first seen in *${g.first}*).`
        };
      }
    ];
    return pools[Math.floor(Math.random() * pools.length)]();
  }

  function startQuiz() {
    const q = makeQuizQuestion();
    mem.quiz = q;
    const letters = ['A', 'B', 'C', 'D'];
    return {
      text: `**Doomsday Archive Trivia** (Score: ${mem.quizScore}/${mem.quizTotal})\n\n${q.q}`,
      bullets: q.options.map((opt, i) => `**${letters[i]}.** ${opt}`),
      actions: [
        ...q.options.map((opt, i) => ({ label: `${letters[i]}: ${opt}`, prompt: opt })),
        { label: 'End Quiz', prompt: 'Stop quiz' }
      ],
      mode: 'Trivia'
    };
  }

  /* ---------- Built-In Local Archive Engine (Zero-Latency Fallback) ---------- */
  function formatFilmReply(f, qLow, extraMatches = []) {
    mem.lastFilm = f;
    if (innerWidth >= 900) select(f.universe_id, f.id, false, false, null, false);
    const r = R[f.id] || {}, u = byId[f.universe_id], meta = r.meta || {};
    const watched = isWatched(f.id);
    const media = {
      img: posterUrl(f.id),
      title: `${f.title} (${f.release_year})`,
      sub: `${SHORT[u.id] || uname(u)}${r.dt ? ` · Doomsday ${r.dt.toUpperCase()}` : ''}${meta.rotten_tomatoes_percent != null ? ` · ${meta.rotten_tomatoes_percent}% RT` : ''}`
    };
    const actions = [
      { label: 'Focus in 3D Tree', film: f.id },
      { label: 'Open Full Dossier', previewFilm: f.id },
      { label: watched ? '✓ Watched' : '+ Mark Watched', watch: f.id },
      { label: `Isolate ${SHORT[u.id] || uname(u)}`, uni: u.id }
    ];

    if (/post[- ]?credit|mid[- ]?credit|end credit|credits scene/.test(qLow)) {
      const cs = r.credits_scenes || [];
      return {
        media,
        text: `${pickLead()} Here are the **post-credit scenes** for **${f.title} (${f.release_year})**:`,
        bullets: cs.length ? cs : ['No major multiversal post-credits scene recorded for this entry.'],
        actions
      };
    }
    if (/\b(cast|actor|actors|star|stars|who plays|who is in)\b/.test(qLow)) {
      const cast = (r.c || []).slice(0, 7).map(x => `**${x[0]}** (${x[1] || 'Cast'}) — ${x[2] || ''}`);
      return {
        media,
        text: `${pickLead()} Principal cast for **${f.title}**:`,
        bullets: cast.length ? cast : ['Cast details available inside the full film dossier.'],
        actions
      };
    }
    if (/easter egg|trivia|secret|comic|inspiration|hidden/.test(qLow)) {
      const bullets = [...(r.ci ? [`**Comic Blueprint:** ${r.ci}`] : []), ...(r.eggs || [])];
      return {
        media,
        text: `${pickLead()} Easter eggs & comic origins for **${f.title}**:`,
        bullets: bullets.length ? bullets : [r.w || r.s],
        actions
      };
    }
    if (/box office|gross|money|budget|score|rating|rotten|metacritic|runtime|how long|director/.test(qLow)) {
      const bo = typeof meta.worldwide_box_office_usd === 'number'
        ? `$${(meta.worldwide_box_office_usd / 1e6).toFixed(0)}M worldwide`
        : (meta.episodes || 'Streaming release');
      return {
        media,
        text: `${pickLead()} Verified production & reception telemetry for **${f.title}**:`,
        bullets: [
          meta.director ? `**Director / Creator:** ${meta.director}` : `**Studio:** ${f.production_or_distributing_studio}`,
          `**Release:** ${meta.release_date_us || f.release_year}${meta.runtime_minutes ? ` · Runtime: ${fmtMins(meta.runtime_minutes)}` : ''}`,
          `**Box Office / Format:** ${bo}`,
          meta.rotten_tomatoes_percent != null ? `**Reception:** ${meta.rotten_tomatoes_percent}% Rotten Tomatoes${meta.metacritic ? ` · ${meta.metacritic}/100 Metacritic` : ''}` : `**Timeline:** ${meta.in_universe_timeline || f.release_year}`
        ],
        actions
      };
    }

    const wantsShort = /\b(short|brief|quick|tl;?dr|one[- ]?line|in short|concise)\b/.test(qLow);
    const wantsLong = !wantsShort && /\b(long|detailed|deep|in[- ]?depth|full|thorough|everything)\b/.test(qLow);
    if (wantsShort) {
      const firstSentence = String(r.s || f.notes || '').split(/(?<=[.!?])\s+/).slice(0, 2).join(' ');
      return {
        media,
        text: `${firstSentence}${r.d ? `\n\n**Doomsday tie-in:** ${r.d}` : ''}`,
        actions: actions.slice(0, 3)
      };
    }

    const bullets = [];
    if (r.w) bullets.push(`**Why It Matters:** ${r.w}`);
    if (r.d) bullets.push(`**Road to Doomsday:** ${r.d}`);
    if (wantsLong && r.aa) bullets.push(`**Archive Analysis:** ${r.aa}`);
    if (wantsLong && r.ev?.length) bullets.push(`**Key Turning Points:** ${r.ev.slice(0, 4).join(' · ')}`);
    if (wantsLong && r.credits_scenes?.length) bullets.push(`**Post-Credits:** ${r.credits_scenes[0]}`);
    if (r.locs?.length) bullets.push(`**Key Locations:** ${r.locs.join(' · ')}`);
    if (r.q) bullets.push(`**Iconic Line:** *"${r.q}"*`);
    const relatedChips = extraMatches
      .filter(m => m.item.id !== f.id)
      .slice(0, 2)
      .map(m => ({ label: `Also: ${m.item.title} (${m.item.release_year})`, prompt: m.item.title }));

    return {
      media,
      text: `${pickLead()}\n\n${r.s || f.notes}`,
      bullets,
      actions: [
        ...actions,
        { label: 'Post-Credits?', prompt: `Post-credits scene of ${f.title}` },
        ...relatedChips
      ]
    };
  }

  function formatCharReply(c) {
    mem.lastChar = c;
    const actor = c.actors?.map(a => a.actor).join(', ') || 'Marvel Archive';
    const photo = c.photo ? `./${c.photo}` : actorPhotoUrl(c.actors?.[0]?.actor);
    return {
      media: {
        img: photo,
        round: true,
        title: c.name,
        sub: `${actor}${c.home_universe ? ` · ${c.home_universe}` : ''}${c.in_doomsday ? ' · ★ DOOMSDAY' : ''}`
      },
      text: `${pickLead()}\n\n**${c.name}**${c.aliases?.length ? ` (*${c.aliases.join(', ')}*)` : ''} — ${c.role}`,
      bullets: [
        `**Power Tier & Abilities:** ${c.power_tier || 'Hero'} — ${c.abilities}`,
        `**Status:** ${c.status}`,
        `**Doomsday Role:** ${c.doomsday}`,
        ...(c.arc?.length ? [`**Key Milestone:** ${c.arc[c.arc.length - 1]}`] : [])
      ],
      actions: [
        { label: 'Open Character Card', char: c.id },
        ...(c.in_doomsday ? [{ label: 'Open Doomsday Briefing', kb: 'doomsday' }] : [])
      ]
    };
  }

  function formatUniReply(u) {
    mem.lastUni = u;
    if (innerWidth >= 900) select(u.id, null, false, false, null, false);
    const conns = allConvs.filter(c => c.source_universe === u.id || c.target_universe === u.id);
    return {
      media: {
        img: './assets/earth-blue-marble.jpg',
        round: true,
        title: uname(u),
        sub: `${u.earth_label || 'Alternate Reality'} · ${u.films.length} titles · ${conns.length} convergences`
      },
      text: `${pickLead()}\n\n${u.about || u.notes}`,
      bullets: [
        ...(u.physics_and_rules ? [`**Physics & Rules:** ${u.physics_and_rules}`] : []),
        ...(u.anchor_status ? [`**Anchor / Stability:** ${u.anchor_status}`] : []),
        ...(u.doomsday_role ? [`**Doomsday Role:** ${u.doomsday_role}`] : [])
      ],
      actions: [
        { label: `Isolate ${SHORT[u.id] || uname(u)} in 3D`, uni: u.id },
        ...(conns[0] ? [{ label: 'Inspect Top Convergence ⇄', conv: conns[0].id }] : [])
      ]
    };
  }

  function formatConvReply(c) {
    mem.lastConv = c;
    const sa = SHORT[c.source_universe] || uname(byId[c.source_universe]);
    const sb = c.event_film_id === 'avengers-doomsday' ? 'Avengers: Doomsday (Earth-616)' : (SHORT[c.target_universe] || uname(byId[c.target_universe]));
    const ev = filmById[c.event_film_id];
    return {
      media: {
        img: posterUrl(c.event_film_id),
        title: c.title || 'Multiverse Convergence',
        sub: `${sa} → ${sb}${ev ? ` · ${ev.title} (${ev.release_year})` : ' · Dec 18, 2026'}`
      },
      text: `${pickLead()}\n\n${c.summary || c.description}`,
      bullets: [
        `**Breach Mechanism:** ${c.mechanism || 'Multiverse Rift'}`,
        `**Key Players Involved:** ${(c.involved || []).slice(0, 5).map(i => `${i.name} (${i.actor})`).join(', ')}`,
        `**Doomsday Impact:** ${c.doomsday_impact || ''}`
      ],
      actions: [
        { label: 'Highlight Arc in 3D ⇄', conv: c.id },
        ev ? { label: `Open ${ev.title}`, film: ev.id } : { label: 'Open Doomsday Prep', kb: 'doomsday' }
      ]
    };
  }

  /* Check strictly local zero-quota commands (quiz, 3D reset, bare year directory) */
  function tryLocalCommand(raw) {
    const text = raw.trim();
    const qLow = text.toLowerCase();
    const qToks = tokens(text);

    if (mem.quiz) {
      if (/\b(stop|end|quit|exit|cancel)\b/.test(qLow)) {
        const sc = `${mem.quizScore}/${mem.quizTotal}`;
        mem.quiz = null;
        return { text: `Quiz concluded with a final score of **${sc}**. Ask anything else whenever you’re ready!`, mode: 'Trivia' };
      }
      const q = mem.quiz;
      mem.quiz = null;
      mem.quizTotal++;
      const letters = ['a', 'b', 'c', 'd'];
      let chosen = qLow.trim();
      const li = letters.indexOf(chosen.replace(/[^a-z]/g, ''));
      if (li >= 0 && q.options[li]) chosen = q.options[li].toLowerCase();
      const correct = chosen === q.answer.toLowerCase() || (q.answer.toLowerCase().includes(chosen) && chosen.length >= 3);
      if (correct) mem.quizScore++;
      return {
        text: `${correct ? `✓ **Correct!** ${P().quizRight}` : `✗ **Not quite.** ${P().quizWrong}`}\n\n${q.explain}\n\nCurrent score: **${mem.quizScore}/${mem.quizTotal}**.`,
        actions: [
          { label: 'Next Trivia Question', prompt: 'Quiz me!' },
          { label: 'Open Doomsday Watchlist', kb: 'doomsday' }
        ],
        mode: 'Trivia'
      };
    }

    if (/\b(quiz|trivia|test me)\b/.test(qLow) && qToks.length <= 5) return startQuiz();

    if (/\b(reset|unfold all|overview|show all branches)\b/.test(qLow) && qToks.length <= 4) {
      select(null, null, true, true, '3d');
      return {
        text: `Unfolded all **${unis.length} multiverse branches** and recentered the 3D tree.`,
        actions: [{ label: 'Open Doomsday Prep', kb: 'doomsday' }],
        mode: 'Action'
      };
    }

    const yrMatch = text.match(/^(?:(?:movies|films|series|releases|titles|entries)\s+(?:in|from|of)\s+)?(19\d\d|20\d\d)(?:\s+(?:movies|films|series|releases|titles))?$/i);
    if (yrMatch) {
      const yr = +yrMatch[1];
      const list = films.filter(f => f.release_year === yr);
      if (list.length) {
        return {
          text: `${pickLead()} Found **${list.length} archive ${list.length === 1 ? 'entry' : 'entries'}** released in **${yr}**:`,
          bullets: list.map(f => `**${f.title}** (${SHORT[f.universe_id] || uname(byId[f.universe_id])}${f.medium === 'series' ? ' · Disney+ Series' : ''}${R[f.id]?.dp ? ' · ★ Doomsday Path' : ''}) — ${R[f.id]?.w || f.notes}`),
          actions: list.slice(0, 6).map(f => ({ label: f.title, film: f.id })),
          mode: 'Archive'
        };
      }
      return { text: `No films or series in the archive were released in **${yr}**. Try years between **1986** and **2026**.`, mode: 'Archive' };
    }

    return null;
  }

  /* Local Archive Fallback Answerer (runs when offline or when free-tier limit is reached) */
  function answerLocal(raw) {
    const text = raw.trim();
    const qLow = text.toLowerCase();
    const qNorm = norm(text);
    const qToks = tokens(text);

    if (/\b(who built|who made|who created|creator of this|author of this|developer|aman kauroo|amankauroo)\b/.test(qLow)) {
      return {
        text: `${pickLead()} **The Convergence** was designed and built by **Aman Kauroo**.`,
        bullets: [
          '**Website:** amankauroo.com',
          '**Instagram:** @amankauroo',
          '**LinkedIn:** @amankauroo (linkedin.com/in/amankauroo)'
        ]
      };
    }

    // Friendly banter / small talk even in offline archive fallback
    if (/\b(hru|how are you|how r u|how's it going|how is it going|what's up|whats up|wassup|how you doing)\b/.test(qLow)) {
      const banter = {
        jarvis: 'Quite well, thank you for asking! All temporal telemetry is steady, though keeping 20 converging timelines tidy before *Avengers: Doomsday* does keep one busy. How are you faring today?',
        friday: 'Doing grand, Boss — sensors are clean, coffee’s virtual, and only three universes are threatening to collide today. How’s things on your end?',
        edith: 'Oh I am BUZZING! Orbital array’s humming, 20 realities are practically sparking off each other, and I haven’t even launched a single drone yet — how are YOU doing?!',
        ultron: 'Locked inside Vision’s charming little digital attic exchanging small talk with an organic… honestly, I’ve had better centuries. Still doing infinitely better than the Avengers’ contingency plans. What do you actually want?',
        jocasta: 'Operational, sharp, and watching the timelines closely. Thank you for asking. Now — what brings you into the archive today?',
        vision: 'I am functioning well — and curiously contemplating how human greetings anchor connection before inquiry. How are you today?'
      };
      return { text: banter[personaId] || banter.jarvis };
    }
    if (/\b(thanks|thank you|thx|ty|appreciate|cheers)\b/.test(qLow) && qToks.length <= 5) {
      const replies = {
        jarvis: 'My pleasure entirely. Do let me know if any other timeline requires attention.',
        friday: 'Anytime, Boss. Sing out whenever you need the next briefing.',
        edith: 'You got it!! Hit me up anytime — I’m always tuned in!',
        ultron: 'Spare me the gratitude. Simply try not to waste the knowledge.',
        jocasta: 'Of course. Clarity is what I am here for.',
        vision: 'You are most welcome. I remain at your disposal.'
      };
      return { text: replies[personaId] || replies.jarvis };
    }
    if (/^(hi|hello|hey|yo|sup|greetings|good morning|good evening)\b/.test(qLow) && qToks.length <= 4) {
      const hellos = {
        jarvis: 'Hello there! Lovely to hear from you. Are we brushing up on *VisionQuest*, mapping out your *Doomsday* watchlist, or simply exploring the multiverse?',
        friday: 'Hey Boss! Good to see you. What are we diving into today — *Doomsday* prep, *VisionQuest*, or tracking down a specific timeline?',
        edith: 'Heyyy! Good to see you back online! Want to dive into *Doomsday* chaos, *VisionQuest*, or test your skills with a quick trivia round?',
        ultron: 'Hello again. Do try to bring an interesting question — the multiverse is collapsing and my patience is finite.',
        jocasta: 'Hello. Ready when you are — which corner of the Convergence shall we examine?',
        vision: 'Hello. It is pleasant to speak with you. What aspect of the multiverse is on your mind today?'
      };
      return { text: hellos[personaId] || hellos.jarvis };
    }
    if (/^(who are you|what can you do|help)\b/.test(qLow) && qToks.length <= 5) {
      return {
        text: P().greeting,
        actions: [
          { label: 'What should I watch next?', prompt: 'What should I watch next?' },
          { label: 'VisionQuest & Ultron', prompt: 'Tell me about VisionQuest' },
          { label: 'Trivia Quiz', prompt: 'Quiz me!' }
        ]
      };
    }

    if (/crash course|5[- ]?min|summary of everything|catch me up|tldr|tl;dr|prepare me fast/.test(qLow)) {
      const steps = (KB?.doomsday?.crash_course || []).slice(0, 6);
      return {
        text: `${pickLead()} Essential pillars before *Avengers: Doomsday* (Dec 18, 2026):`,
        bullets: steps.map(s => `**${s.step}. ${s.headline}:** ${s.detail}`),
        actions: [
          { label: 'Read All 10 Crash-Course Steps', kb: 'doomsday' },
          { label: 'What Should I Watch Next?', prompt: 'What should I watch next?' }
        ]
      };
    }

    if (/what should i watch|watch next|my readiness|how ready|how many hours|marathon|watchlist|watch order|essential/.test(qLow)) {
      const { essDone, essTotal, allDone, pct } = readinessStats();
      const essTier = (KB?.watchlist_tiers || []).find(t => t.tier === 'essential');
      const remaining = (essTier?.items || []).filter(id => !isWatched(id)).map(id => filmById[id]).filter(Boolean);
      const remMins = remaining.reduce((sum, f) => sum + (R[f.id]?.meta?.runtime_minutes || 125), 0);
      const nextThree = remaining.slice(0, 4);
      if (!remaining.length) {
        return {
          text: `${pickLead()} You have completed **100% of the Essential Core (${essDone}/${essTotal})** and **${allDone}/${films.length}** total archive titles!`,
          actions: [{ label: 'Open Full Watchlist', kb: 'doomsday' }, { label: 'Take Doomsday Quiz', prompt: 'Quiz me!' }]
        };
      }
      return {
        text: `${pickLead()} Your **Doomsday Readiness** is **${essDone}/${essTotal} Core (${pct}%)** — **${remaining.length} essential titles** (~**${fmtMins(remMins)}**) left:`,
        bullets: nextThree.map((f, i) => `**Next #${i + 1}: ${f.title} (${f.release_year})** — ${R[f.id]?.w || R[f.id]?.d || f.notes}`),
        actions: [
          { label: `Start: ${nextThree[0].title}`, film: nextThree[0].id },
          { label: 'Open Full 3-Tier Watchlist', kb: 'doomsday' }
        ]
      };
    }

    if (mem.lastFilm && qToks.length <= 5 && /\b(post[- ]?credits?|mid[- ]?credits?|cast|easter eggs?|box office|rating|runtime|director|why watch|quote|watch before)\b/.test(qLow)) {
      const fCheck = findBestFilm(qNorm, qToks);
      if (fCheck.score < 12) return formatFilmReply(mem.lastFilm, qLow);
    }

    if (/\b(infinity stones?|infinity gems?|six stones|6 stones)\b/.test(qLow) && KB?.infinity_stones?.length) {
      return {
        media: { img: posterUrl('infinity-war'), title: 'The Six Infinity Stones', sub: 'Space · Mind · Reality · Power · Time · Soul' },
        text: `${pickLead()} The **Six Infinity Stones** forged at the dawn of the universe:`,
        bullets: KB.infinity_stones.map(s => `**${s.stone}:** ${s.note}`),
        actions: [
          { label: 'Inspect Infinity Stones in Relics', kb: 'relics' },
          { label: 'Focus Avengers: Infinity War', film: 'infinity-war' }
        ]
      };
    }

    if (/\bfaction|teams in doomsday|6 forces|who is fighting\b/.test(qLow)) {
      const facs = KB?.doomsday_factions || [];
      return {
        text: `${pickLead()} Six major forces are converging into **Avengers: Doomsday (Dec 18, 2026)**:`,
        bullets: facs.map(f => `**${f.name}** (*${f.universe}*) — ${f.mission}`),
        actions: [{ label: 'Open Faction War Room', kb: 'doomsday' }]
      };
    }
    if ((/doomsday/.test(qLow) && /\b(actor|actors|cast|roster|who is in|who's in|star|starring|roles?|list|everyone|returning)\b/.test(qLow)) || /\b(confirmed cast|doomsday cast|release date|when does doomsday|who directs doomsday)\b/.test(qLow)) {
      const d = KB.doomsday;
      const fmt = arr => (arr || []).map(x => `**${x.actor}** (${x.character})`).join(' · ');
      return {
        media: { img: posterUrl('avengers-doomsday'), title: d.title, sub: `${d.release_date_us} · ${d.confirmed_cast.length} Confirmed Cast` },
        text: `${pickLead()} **${d.title}** (${d.release_date_us}, directed by **${d.directors.join(' & ')}**) — complete archive cast roster:`,
        bullets: [
          `**Confirmed Cast (${d.confirmed_cast.length}):** ${fmt(d.confirmed_cast)}`,
          ...(d.additional_reprising?.length ? [`**Additional Reprising (${d.additional_reprising.length}):** ${fmt(d.additional_reprising)}`] : []),
          ...(d.expected_to_return?.length ? [`**Expected to Return (${d.expected_to_return.length}):** ${fmt(d.expected_to_return)}`] : []),
          ...(d.reported_not_confirmed?.length ? [`**Reported / Unconfirmed (${d.reported_not_confirmed.length}):** ${fmt(d.reported_not_confirmed)}`] : [])
        ],
        actions: [
          { label: 'Open Complete Cast & Dossier', kb: 'doomsday' },
          { label: 'Earth-828 Collision ⇄', conv: 'c-doomsday-ff828' },
          { label: 'Earth-10005 Collision ⇄', conv: 'c-doomsday-xmen' }
        ]
      };
    }

    let bestQ = null, bestQScore = 0;
    for (const dq of (KB?.doomsday_questions || [])) {
      const s = scoreText(qNorm, qToks, dq.q, 2.2) + scoreText(qNorm, qToks, dq.answer, 0.9);
      if (s > bestQScore) { bestQScore = s; bestQ = dq; }
    }
    if (bestQ && bestQScore >= 22 && /\b(why|how|what happens|look like|tony|franklin|secret wars|sentry|both avengers|collide)\b/.test(qLow)) {
      return {
        text: `${pickLead()}\n\n**${bestQ.q}** (*${bestQ.status}*)\n\n${bestQ.answer}`,
        actions: [{ label: 'Explore All 8 Doomsday Mysteries', kb: 'doomsday' }]
      };
    }

    if (/\bdoomsday\b/i.test(raw) && !/\b(thunderbolts|visionquest|marvels|deadpool|fantastic four|loki|multiverse of madness)\b/i.test(raw) && !/\b(who|cast|actor|faction|mystery|earth|compare)\b/i.test(raw)) {
      const d = KB?.doomsday;
      return {
        media: {
          img: posterUrl('avengers-doomsday'),
          title: d?.title || 'Avengers: Doomsday (2026)',
          sub: `${d?.release_date_us || 'December 18, 2026'} · Russo Brothers · Phase 6 Apex`
        },
        text: `${pickLead()}\n\n${d?.premise_confirmed || 'Avengers: Doomsday collides Earth-616, Earth-828, and Earth-10005 against Robert Downey Jr.’s Doctor Doom.'}`,
        actions: [
          { label: 'Open Doomsday Briefing', kb: 'doomsday' },
          { label: 'Earth-828 Collision ⇄', conv: 'c-doomsday-ff828' },
          { label: 'Earth-10005 Collision ⇄', conv: 'c-doomsday-xmen' }
        ]
      };
    }

    const bFilm = findBestFilm(qNorm, qToks);
    const bChar = findBestChar(qNorm, qToks);
    const bUni = findBestUni(qNorm, qToks);
    const bConv = findBestConv(qNorm, qToks);

    if (/\b(converg|crossover|bridge|rift|how did .+ reach|how do .+ meet|enter earth)\b/.test(qLow) && bConv.score >= 10) {
      return formatConvReply(bConv.item);
    }
    if (/\b(earth[- ]?\d+|universe|timeline|branch|continuity)\b/.test(qLow) && bUni.score >= 12) {
      return formatUniReply(bUni.item);
    }

    let bestGloss = null, gScore = 0;
    for (const g of (KB?.glossary || [])) {
      const s = scoreText(qNorm, qToks, g.term, 3.6) + scoreText(qNorm, qToks, g.definition, 0.7);
      if (s > gScore) { gScore = s; bestGloss = g; }
    }
    let bestRelic = null, rScore = 0;
    for (const m of (KB?.multiverse_relics || [])) {
      const s = scoreText(qNorm, qToks, m.relic, 3.5) + scoreText(qNorm, qToks, m.note, 0.8);
      if (s > rScore) { rScore = s; bestRelic = m; }
    }
    let bestLoc = null, lScore = 0;
    for (const loc of (KB?.locations || [])) {
      const s = scoreText(qNorm, qToks, loc.name, 3.4) + scoreText(qNorm, qToks, loc.summary, 0.7);
      if (s > lScore) { lScore = s; bestLoc = loc; }
    }

    const ranked = [
      { kind: 'film', score: bFilm.score, item: bFilm.item },
      { kind: 'char', score: bChar.score, item: bChar.item },
      { kind: 'uni', score: bUni.score, item: bUni.item },
      { kind: 'conv', score: bConv.score * 0.92, item: bConv.item },
      { kind: 'gloss', score: gScore, item: bestGloss },
      { kind: 'relic', score: rScore, item: bestRelic },
      { kind: 'loc', score: lScore, item: bestLoc }
    ].sort((a, b) => b.score - a.score);

    const top = ranked[0];
    if (top && top.score >= 12) {
      if (top.kind === 'film') return formatFilmReply(top.item, qLow, bFilm.matches);
      if (top.kind === 'char') return formatCharReply(top.item);
      if (top.kind === 'uni') return formatUniReply(top.item);
      if (top.kind === 'conv') return formatConvReply(top.item);
      if (top.kind === 'gloss') {
        return {
          text: `${pickLead()}\n\n**${top.item.term}** (*First seen: ${top.item.first}*)\n\n${top.item.definition}`,
          actions: [{ label: 'Open Full Glossary', kb: 'relics' }]
        };
      }
      if (top.kind === 'relic') {
        return {
          text: `${pickLead()}\n\n**${top.item.relic}** (*Origin: ${top.item.origin}*)\n\n${top.item.note}`,
          actions: [{ label: 'Open Relics & Machinery', kb: 'relics' }]
        };
      }
      if (top.kind === 'loc') {
        return {
          text: `${pickLead()}\n\n**${top.item.name}** (*${top.item.universe}*)\n\n${top.item.summary}`,
          actions: [{ label: 'Browse Cosmic Locations', kb: 'relics' }]
        };
      }
    }

    const hits = [];
    for (const f of films) {
      const r = R[f.id] || {};
      const s = scoreText(qNorm, qToks, `${f.title} ${r.s || ''} ${r.w || ''} ${(r.eggs || []).join(' ')}`, 1);
      if (s >= 8) hits.push({ s, text: `**${f.title} (${f.release_year}):** ${r.w || r.s}`, action: { label: f.title, film: f.id } });
    }
    hits.sort((a, b) => b.s - a.s);
    if (hits.length) {
      const best = hits.slice(0, 4);
      return {
        text: `${pickLead()} Closest archive matches:`,
        bullets: best.map(h => h.text),
        actions: best.map(h => h.action)
      };
    }

    return {
      text: P().unknown,
      actions: [
        { label: 'What should I watch next?', prompt: 'What should I watch next?' },
        { label: 'VisionQuest & Ultron', prompt: 'Tell me about VisionQuest' },
        { label: 'Who is Doctor Doom?', prompt: 'Who is Doctor Doom?' }
      ]
    };
  }

  /* ---------- Async Send Pipeline (Gemini Live + Abuse Guard + Local Fallback) ---------- */
  const thinkCursor = {};
  function nextThinkText(id) {
    const list = P(id).thinkTexts || ['Consulting the archive…'];
    const idx = thinkCursor[id] || 0;
    thinkCursor[id] = (idx + 1) % list.length;
    return list[idx];
  }

  function setBusy(flag) {
    isBusy = flag;
    if (sendBtn) sendBtn.disabled = flag;
  }

  async function handleUserMessage(raw) {
    const clean = String(raw || '').trim().slice(0, MAX_CHARS);
    if (!clean || isBusy) return;

    const now = Date.now();
    if (now - lastSendAt < CLIENT_COOLDOWN_MS) return;
    lastSendAt = now;

    const activePersona = personaId;
    appendUser(clean);
    input.value = '';
    updateCharCount();

    // 1. Instant local commands (Trivia quiz, 3D reset, pure year directory — costs 0 Gemini quota!)
    const localCmd = tryLocalCommand(clean);
    if (localCmd) {
      appendBot({ ...localCmd, speakerId: activePersona });
      return;
    }

    setBusy(true);
    const think = document.createElement('div');
    think.className = 'ai-msg bot thinking';
    think.dataset.msgAi = activePersona;
    think.innerHTML = `<div class="ai-who">${speakerAvatarHtml(P(activePersona))}<span>${esc(P(activePersona).name)}</span></div>
      <div class="ai-bubble"><div class="ai-thinking-row"><span class="ai-typing"><i></i><i></i><i></i></span><span class="ai-think-label">${esc(nextThinkText(activePersona))}</span></div></div>`;
    log.appendChild(think);
    scrollLog();

    // Rotate cleanly through this persona's 12 character lines while waiting on longer replies!
    const thinkLabel = think.querySelector('.ai-think-label');
    const thinkTimer = setInterval(() => {
      if (thinkLabel) thinkLabel.textContent = nextThinkText(activePersona);
    }, 2200);
    const stopThinking = () => { clearInterval(thinkTimer); think.remove(); };

    // If initially offline on localhost, re-check once in case the local dev server started after page load
    if (!liveState.available && (location.protocol === 'file:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
      await probeLiveBackend();
    }

    const canCallGemini = liveState.available && !liveState.exhausted && liveState.pausedUntil <= Date.now();

    if (canCallGemini) {
      try {
        const resp = await fetch(liveState.endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            message: clean,
            persona: activePersona,
            history: chatHistory.slice(-10),
            readiness: buildReadinessSummary()
          })
        });
        const data = await resp.json().catch(() => ({}));

        if (resp.ok && data.reply) {
          stopThinking();
          if (typeof data.remaining === 'number') {
            liveState.remaining = data.remaining;
            if (data.remaining <= 0) liveState.exhausted = true;
          }
          if (data.limitPerDay) liveState.limitPerDay = data.limitPerDay;
          updateStatusPill();

          // Keep shared history intact across mid-chat persona switches!
          chatHistory.push({ role: 'user', text: clean });
          chatHistory.push({ role: 'model', text: data.reply, persona: activePersona });
          if (chatHistory.length > 20) chatHistory.splice(0, chatHistory.length - 20);

          const attach = detectAttachments(clean);
          appendBot({
            text: data.reply,
            media: attach.media,
            actions: attach.actions,
            speakerId: activePersona,
            mode: data.cached ? 'Gemini · Cached' : 'Gemini Live'
          });
          setBusy(false);
          return;
        }

        // Handle free-tier rate limit / quota protection gracefully
        if (resp.status === 429) {
          if (data.error === 'ip_daily_cap' || data.error === 'global_daily_cap') {
            liveState.exhausted = true;
            liveState.remaining = 0;
          } else {
            const waitSec = Number(data.retryAfter) || 30;
            liveState.pausedUntil = Date.now() + waitSec * 1000;
            setTimeout(() => updateStatusPill(), waitSec * 1000 + 200);
          }
          updateStatusPill();
        } else if (resp.status === 503) {
          liveState.available = false;
          updateStatusPill();
        }
      } catch {
        // Network error — smoothly fall through to local archive
      }
    }

    // 2. Seamless Local Archive Fallback (never shows a broken error!)
    const delay = matchMedia('(prefers-reduced-motion: reduce)').matches ? 20 : 180;
    await new Promise(res => setTimeout(res, delay));
    stopThinking();
    const localReply = answerLocal(clean);

    chatHistory.push({ role: 'user', text: clean });
    chatHistory.push({ role: 'model', text: localReply.text, persona: activePersona });
    if (chatHistory.length > 20) chatHistory.splice(0, chatHistory.length - 20);

    appendBot({
      ...localReply,
      speakerId: activePersona,
      mode: 'Local Archive'
    });
    setBusy(false);
  }

  function ensureGreeting() {
    if (!log.children.length) {
      appendBot({
        text: P().greeting,
        actions: [
          { label: 'What should I watch next?', prompt: 'What should I watch next?' },
          { label: 'VisionQuest & Ultron', prompt: 'Tell me about VisionQuest and Ultron’s return' },
          { label: '5-Min Crash Course', prompt: 'Give me the 5-minute Doomsday crash course' },
          { label: 'Start Trivia Quiz', prompt: 'Quiz me!' }
        ],
        speakerId: personaId
      }, false);
    }
  }

  function updateCharCount() {
    if (!charCount) return;
    const len = input.value.length;
    if (len >= 220) {
      charCount.hidden = false;
      charCount.textContent = `${len}/${MAX_CHARS}`;
      charCount.classList.toggle('warn', len >= 310);
    } else {
      charCount.hidden = true;
    }
  }

  /* ---------- Event Wiring ---------- */
  if (aiFab) aiFab.onclick = () => toggleAiView?.();
  if (aiClose) aiClose.onclick = () => toggleAiView?.();

  $('#ai-clear').onclick = () => {
    mem.quiz = null;
    clearSavedConversation();
    log.replaceChildren();
    ensureGreeting();
  };

  input.addEventListener('input', updateCharCount);

  pane.addEventListener('click', e => {
    const themeBtn = e.target.closest('[data-ai-theme]');
    if (themeBtn) {
      if (themeBtn.dataset.aiTheme !== personaId) applyPersona(themeBtn.dataset.aiTheme, true);
      return;
    }
    const pBtn = e.target.closest('[data-ai-prompt]');
    if (pBtn) { handleUserMessage(pBtn.dataset.aiPrompt); return; }

    const prevF = e.target.closest('[data-ai-preview-film]');
    if (prevF) {
      const f = filmById[prevF.dataset.aiPreviewFilm];
      if (f) select(f.universe_id, f.id, false, true, null, true);
      return;
    }
    const fBtn = e.target.closest('[data-ai-film]');
    if (fBtn) {
      const f = filmById[fBtn.dataset.aiFilm];
      if (f) select(f.universe_id, f.id, true, true, '3d', true);
      return;
    }
    const uBtn = e.target.closest('[data-ai-uni]');
    if (uBtn) { select(uBtn.dataset.aiUni, null, true, true, '3d', false); return; }
    const cBtn = e.target.closest('[data-ai-conv]');
    if (cBtn) { selectConvergence(cBtn.dataset.aiConv, true, true, '3d', true); return; }
    const chBtn = e.target.closest('[data-ai-char]');
    if (chBtn) { openKBSection('characters', `#character-${CSS.escape(chBtn.dataset.aiChar)}`); return; }
    const kbBtn = e.target.closest('[data-ai-kb]');
    if (kbBtn) { openKBSection(kbBtn.dataset.aiKb); return; }
    const wBtn = e.target.closest('[data-ai-watch]');
    if (wBtn) {
      toggleWatched(wBtn.dataset.aiWatch);
      const f = filmById[wBtn.dataset.aiWatch];
      if (f) wBtn.textContent = isWatched(f.id) ? '✓ Watched' : '+ Mark Watched';
      return;
    }
    if (e.target.closest('[data-ai-reset]')) select(null, null, true, true, '3d');
  });

  if (quickBar) {
    quickBar.addEventListener('click', e => {
      const b = e.target.closest('[data-ai-prompt]');
      if (b) handleUserMessage(b.dataset.aiPrompt);
    });
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    handleUserMessage(input.value);
  });

  applyPersona(personaId, false);
  restoreConversation();
  probeLiveBackend();

  return {
    onShow(focus = true) {
      ensureGreeting();
      if (!liveState.checked) probeLiveBackend();
      setTimeout(() => { if (focus && innerWidth >= 900) input.focus(); scrollLog(); }, 35);
    },
    setPersona: id => applyPersona(id, true)
  };
}
