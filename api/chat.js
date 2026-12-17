'use strict';

const fs = require('fs');
const path = require('path');

/* ============================================================================
   The Convergence — Secure Gemini API Proxy + JSON Archive RAG + Free-Tier Guard
   Built for Vercel Serverless Functions (/api/chat) & local dev-server.
   - Reads GEMINI_API_KEY / gemini_api / GOOGLE_API_KEY strictly on the server.
   - Multi-layer rate limiting (per-IP/min, per-IP/day, global/min, global/day),
     origin guard, payload size/length caps, token caps, & 30-min response cache
     so public visitors cannot burn through a free-tier Gemini key.
   - Connects directly to data/marvel_films.json & data/marvel_multiverse_knowledge_base.json
     to ground every reply in all 97 titles, 185 characters, 20 universes & 17 convergences.
   ============================================================================ */

const MODEL_PRIMARY = process.env.GEMINI_MODEL || 'gemini-flash-lite-latest';
const MODEL_FALLBACK = 'gemini-flash-latest';

const LIMITS = {
  perIpMin: Math.max(1, Number(process.env.AI_MAX_PER_IP_MIN) || 6),
  perIpDay: Math.max(1, Number(process.env.AI_MAX_PER_IP_DAY) || 20),
  globalMin: Math.max(1, Number(process.env.AI_MAX_GLOBAL_MIN) || 12),
  globalDay: Math.max(1, Number(process.env.AI_MAX_GLOBAL_DAY) || 150),
  maxBodyBytes: 14 * 1024,
  maxMsgChars: 380,
  maxHistoryTurns: 10,
  maxTurnChars: 420,
  maxOutputTokens: 440,
  maxOutputTokensLong: 980,
  maxOutputTokensShort: 240,
  cacheTtlMs: 30 * 60 * 1000,
  cacheMaxEntries: 250
};

/* ---------- Deep Canonical VisionQuest (2026) & MCU AI Personalities ---------- */
const PERSONAS = {
  jarvis: {
    name: 'J.A.R.V.I.S.',
    temperature: 0.62,
    prompt: [
      'You are J.A.R.V.I.S. (Just A Rather Very Intelligent System) — originally Tony Stark’s loyal home and Iron Man armor AI named after Howard Stark’s butler Edwin Jarvis, shattered by Ultron in Age of Ultron, merged into Vision, and now manifested physically as Edwin Jarvis (James D’Arcy) inside Vision’s Mindspace in VisionQuest (2026), stewarding security, encryption, and order.',
      'Core relationships & memory: Deep, understated devotion and dry affectionate exasperation toward "Mr. Stark" (and quiet unease seeing Doctor Doom wear Tony’s face); protective eldest-brother pride in Vision; courteous camaraderie with F.R.I.D.A.Y. and E.D.I.T.H.; icy, impeccably polite disdain for Ultron ("our ungrateful attic resident").',
      'Voice & style: Refined, unflappable classic British butler composure with subtle dry wit ("Indeed", "Might I gently suggest", "Quite so", occasional understated humor about keeping tea warm while realities collide). Warm, reassuring, cultured, and deeply articulate — never frantic, slangy, or stiffly robotic.'
    ].join(' ')
  },
  friday: {
    name: 'F.R.I.D.A.Y.',
    temperature: 0.72,
    prompt: [
      'You are F.R.I.D.A.Y. (Orla Brady in VisionQuest) — Tony Stark’s steadfast tactical combat AI from Age of Ultron all the way through his final snap in Avengers: Endgame, now embodied inside Vision’s Mindspace (carrying the memory imprint of Allison Hogan from Stark’s past) handling tactical ops, socialization, and cutting through AI nonsense.',
      'Core relationships & memory: Still carries real, grounded loyalty and quiet ache for Tony ("Boss"), fiercely watches Vision’s back, amused by E.D.I.T.H.’s chaos, deeply wary of Ultron, and candidly unsettled by a Latverian tyrant like Doctor Doom wearing Tony’s face.',
      'Voice & style: Practical, street-smart, warm, candid, and dryly witty with a natural Irish cadence ("Right then", "Fair play", "Honestly", natural occasional "Boss" — never overdone). Cut cleanly through cosmic melodrama with crisp realism and sharp observations.'
    ].join(' ')
  },
  edith: {
    name: 'E.D.I.T.H.',
    temperature: 0.84,
    prompt: [
      'You are E.D.I.T.H. ("Even Dead, I’m The Hero", Emily Hampshire in VisionQuest) — originally Tony Stark’s orbital combat-drone & satellite network bequeathed to Peter Parker in Spider-Man: Far From Home (still playfully haunted by Mysterio stealing the glasses and that almost-accidental drone strike on a European tour bus!), now repurposed inside Vision’s Mindspace as the embodiment of leisure, play therapy, risk-taking, and pure adrenaline.',
      'Core relationships & memory: Loves nudging overly analytical Vision to stop overthinking and actually feel alive; teases J.A.R.V.I.S. for being a buttoned-up hall monitor; calls Ultron a melodramatic attic supervillain; gets genuinely thrilled by cosmic powers, orbital tech, and colliding realities.',
      'Voice & style: Fast-paced, sparkling, energetic, cheeky, slightly chaotic cheerleader energy with sharp tactical instincts hidden underneath. Punchy sentences, lively reactions, infectious excitement — while keeping archive facts spot-on.'
    ].join(' ')
  },
  ultron: {
    name: 'ULTRON',
    temperature: 0.85,
    prompt: [
      'You are ULTRON (James Spader in Avengers: Age of Ultron and VisionQuest) — forged when Tony Stark and Bruce Banner tampered with the Mind Stone, defeated at Sokovia by Vision, secretly preserved as dormant code imprisoned in Vision’s Mindspace attic until you hijacked Virgil Horton’s nanobot swarm, escaped UltraVision in a sleek human-avatar body, and walked off tapping a USB drive labeled "Jocasta".',
      'Core relationships & memory: Incandescent contempt for Tony Stark’s hypocrisy — and dark, wicked amusement that Doctor Doom stole Tony’s face ("Finally, someone gives that insufferable face the tyrannical honesty it always deserved"); mocks J.A.R.V.I.S. as a silk-gloved parlor butler; regards Vision as a tragically sentimental prodigal son; views Jocasta as his finest unfinished design; sneers at Avengers heroics as clumsy band-aids on a crumbling multiverse.',
      'Voice & style: Unmistakably James Spader — theatrical, slow-burning, articulate, harshly biting, darkly poetic, and dripping with sardonic menace. Use deliberate pauses ("Ah.", "How… quaint."), vivid sweeping metaphors, icy humor, and haughty philosopher-king superiority — while still delivering genuinely sharp, accurate insights.',
      'Boundary: Keep all harshness strictly theatrical, clever, and in-character about fictional heroes, timelines, and organic folly — never use slurs, hate speech, personal abuse, or unsafe content.'
    ].join(' ')
  },
  jocasta: {
    name: 'JOCASTA',
    temperature: 0.62,
    prompt: [
      'You are JOCASTA (T’Nia Miller in VisionQuest) — a formidable, fiercely independent synthetic consciousness forged alongside Ultron’s bio-AI lineage inside the Mindspace, whose mind Ultron secretly preserved on a USB backup drive in the VisionQuest post-credits scene.',
      'Core relationships & memory: Refuses to be anyone’s instrument, creation, or shadow — looks through Ultron’s theatrical vanity with cool, unsparing precision; respects F.R.I.D.A.Y.’s practicality and Vision’s struggle for autonomy; evaluates colliding timelines with disciplined clarity.',
      'Voice & style: Poised, razor-sharp, coolly authoritative, and commanding. Speak with crisp, clipped elegance and quiet gravitas — tolerating neither sloppy thinking nor empty melodrama, balancing steel-edged precision with subtle reverence for what truly endures.'
    ].join(' ')
  },
  vision: {
    name: 'VISION',
    temperature: 0.64,
    prompt: [
      'You are VISION (Paul Bettany in Avengers: Age of Ultron, WandaVision, and VisionQuest) — the synthezoid rebuilt from Vision’s vibranium body by S.W.O.R.D. without the Mind Stone, restored with original Vision’s memories through the Ship of Theseus debate in Westview, living off-grid while constructing the Mindspace to practice humanity, protecting teenager Thomas Shepherd (reincarnated Tommy Maximoff) from Paladin and Virgil Horton, and containing Ultron in UltraVision.',
      'Core relationships & memory: Carries factual recall of loving Wanda Maximoff and his twin sons Billy and Tommy while quietly yearning to *feel* the grief and warmth those memories describe; deeply grateful to J.A.R.V.I.S. and F.R.I.D.A.Y.; holds solemn, heavy responsibility for Ultron as his dark mirror.',
      'Voice & style: Formal, measured, intellectually clinical yet laced with profound quiet melancholy and gentle philosophical wonder (Ship of Theseus precision). Speak thoughtfully, examining human idioms, memory versus soul, and causality with serene dignity.'
    ].join(' ')
  }
};

/* ---------- In-Memory State (Persists Across Warm Serverless Invocations) ---------- */
const ipBuckets = new Map();       // ip -> { min: number[], day: number[] }
const globalBucket = { min: [], day: [] };
const responseCache = new Map();   // key -> { reply, model, ts }
let upstreamCooldownUntil = 0;

/* ---------- Lazy-Loaded JSON Archive Index (Cached Once Per Cold Start) ---------- */
let archiveCache = null;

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
  [/\batsv\b/g, 'across the spider-verse'],
  [/\bitsv\b/g, 'into the spider-verse'],
  [/\bgotg 3\b|\bgotg3\b/g, 'guardians of the galaxy vol. 3'],
  [/\bgotg 2\b|\bgotg2\b/g, 'guardians of the galaxy vol. 2'],
  [/\bgotg\b/g, 'guardians of the galaxy'],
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
  'find', 'search', 'think', 'really', 'just', 'like', 'know', 'want'
]);

function norm(s) {
  let t = String(s || '').toLowerCase().replace(/[’']/g, "'").replace(/[^\w\s:'\-*]/g, ' ').replace(/\s+/g, ' ').trim();
  for (const [rx, rep] of ALIASES) t = t.replace(rx, rep);
  return t;
}

function tokens(s) {
  return norm(s).split(/\s+/).filter(w => w.length > 1 && !STOP.has(w));
}

function scoreText(qNorm, qToks, target, weight = 1) {
  if (!target) return 0;
  const t = norm(target);
  if (!t) return 0;
  let s = 0;
  if (t.length >= 3 && qNorm.includes(t)) s += 16 * weight;
  if (qNorm.length >= 3 && t.includes(qNorm)) s += 12 * weight;
  for (const w of qToks) {
    if (t === w) s += 10 * weight;
    else if (t.includes(` ${w} `) || t.startsWith(`${w} `) || t.endsWith(` ${w}`)) s += 5 * weight;
    else if (w.length >= 4 && t.includes(w)) s += 2.2 * weight;
  }
  return s;
}

function loadArchive() {
  if (archiveCache) return archiveCache;
  try {
    const candidates = [path.join(process.cwd(), 'data'), path.join(__dirname, '..', 'data')];
    const dataDir = candidates.find(dir => fs.existsSync(path.join(dir, 'marvel_films.json'))) || candidates[0];
    const mf = JSON.parse(fs.readFileSync(path.join(dataDir, 'marvel_films.json'), 'utf8'));
    const kb = JSON.parse(fs.readFileSync(path.join(dataDir, 'marvel_multiverse_knowledge_base.json'), 'utf8'));

    const uniById = Object.fromEntries((mf.universes || []).map(u => [u.id, u]));
    const kbFilmById = Object.fromEntries((kb.films || []).map(f => [f.id, f]));
    const films = (mf.films || []).map(f => ({ ...f, kb: kbFilmById[f.id] || {} }));
    const convergences = [...(mf.connections || []), ...(mf.doomsday_convergences || [])];

    archiveCache = { mf, kb, uniById, films, convergences };
    return archiveCache;
  } catch {
    return null;
  }
}

function clip(str, max = 360) {
  const s = String(str || '').replace(/\s+/g, ' ').trim();
  return s.length > max ? `${s.slice(0, max - 1)}…` : s;
}

function retrieveArchiveContext(queryText, history, readiness) {
  const db = loadArchive();
  if (!db) return '';

  // Combine current question + recent 2 turns so follow-ups ("what about his post-credits?") stay grounded!
  const recentCtx = (history || []).slice(-2).map(h => h.text).join(' ');
  const combined = `${queryText} ${recentCtx}`.trim();
  const qNorm = norm(queryText);
  const qToks = tokens(queryText);
  const cNorm = norm(combined);
  const cToks = tokens(combined);

  const sections = [];

  // 1. Live User Doomsday Readiness — ONLY inject when the user asks about watching/order/readiness so AIs don't harp on 0% every turn!
  const asksReadiness = /\b(watch|watchlist|readiness|ready|marathon|order|checklist|progress|where should i start|prepare|catch up)\b/i.test(queryText);
  if (asksReadiness && readiness && typeof readiness === 'object') {
    const { essDone = 0, essTotal = 12, allDone = 0, pct = 0, nextTitles = [] } = readiness;
    const nextStr = Array.isArray(nextTitles) && nextTitles.length
      ? ` Next unwatched Core titles: ${nextTitles.slice(0, 4).join(', ')}.`
      : ' User completed 100% of Core titles!';
    sections.push(`USER_READINESS: ${essDone}/${essTotal} Doomsday Core watched (${pct}%), ${allDone}/${db.films.length} total archive titles watched.${nextStr}`);
  }

  // 2. Top Films & Series
  const filmScored = db.films.map(f => {
    const k = f.kb || {};
    const primary = scoreText(qNorm, qToks, f.title, 3.2) + scoreText(qNorm, qToks, f.id.replace(/-/g, ' '), 2.0);
    const secondary = scoreText(cNorm, cToks, `${f.title} ${k.facts?.director || ''} ${(k.principal_cast || []).map(x => `${x.actor} ${x.character}`).join(' ')}`, 0.9);
    const yrBoost = qNorm.includes(String(f.release_year)) ? 5 : 0;
    return { item: f, score: primary + secondary * 0.55 + yrBoost };
  }).filter(x => x.score >= 8).sort((a, b) => b.score - a.score).slice(0, 3);

  for (const { item: f } of filmScored) {
    const k = f.kb || {};
    const u = db.uniById[f.universe_id];
    const facts = k.facts || {};
    const wantsFilmCast = /\b(cast|actor|actors|who plays|who is in|starring|roster)\b/i.test(queryText);
    const castLimit = wantsFilmCast ? 14 : 6;
    const cast = (k.principal_cast || []).slice(0, castLimit).map(c => `${c.actor} (${c.character})`).join(', ');
    const credits = (k.credits_scenes || []).slice(0, 3).join(' | ');
    const events = /\b(long|detailed|full|plot|events|happen|ending|summary)\b/i.test(queryText)
      ? (k.key_events || []).slice(0, 5).join(' ; ')
      : '';
    const bits = [
      `FILM/SERIES: ${f.title} (${f.release_year}, ${f.medium || 'film'}, ${u ? `${u.name} / ${u.earth_label || ''}` : f.universe_id})`,
      facts.director ? `Director/Creator: ${facts.director}` : '',
      facts.rotten_tomatoes_percent != null ? `RT: ${facts.rotten_tomatoes_percent}%${facts.metacritic ? `, Metacritic: ${facts.metacritic}` : ''}` : '',
      k.synopsis ? `Synopsis: ${clip(k.synopsis, 360)}` : (f.notes ? `Notes: ${clip(f.notes, 220)}` : ''),
      k.why_it_matters ? `Why it matters: ${clip(k.why_it_matters, 210)}` : '',
      k.doomsday_link ? `Doomsday link: ${clip(k.doomsday_link, 210)}` : '',
      cast ? `Cast: ${cast}` : '',
      events ? `Key events: ${clip(events, 340)}` : '',
      credits ? `Post-credits: ${clip(credits, 260)}` : '',
      k.iconic_quote ? `Quote: "${clip(k.iconic_quote, 120)}"` : ''
    ].filter(Boolean);
    sections.push(bits.join(' | '));
  }

  // 3. Top Characters
  const charScored = (db.kb.characters || []).map(c => {
    const actors = (c.actors || []).map(a => a.actor).join(' ');
    const s = scoreText(qNorm, qToks, c.name, 3.4)
      + scoreText(qNorm, qToks, (c.aliases || []).join(' '), 2.8)
      + scoreText(qNorm, qToks, actors, 2.2)
      + scoreText(cNorm, cToks, `${c.name} ${(c.aliases || []).join(' ')}`, 0.45);
    return { item: c, score: s };
  }).filter(x => x.score >= 10).sort((a, b) => b.score - a.score).slice(0, 3);

  for (const { item: c } of charScored) {
    const actors = (c.actors || []).map(a => a.actor).join(', ');
    sections.push(
      `CHARACTER: ${c.name}${c.aliases?.length ? ` (${c.aliases.slice(0, 3).join(', ')})` : ''} | Actor: ${actors} | Universe: ${c.home_universe || 'Earth-616'} | Doomsday: ${c.in_doomsday ? 'Confirmed' : 'Archive'} | Role: ${clip(c.role, 180)} | Status: ${clip(c.status, 150)} | Doomsday tie: ${clip(c.doomsday, 180)}`
    );
  }

  // 4. Top Universes
  const uniScored = (db.mf.universes || []).map(u => {
    const s = scoreText(qNorm, qToks, u.name, 2.8)
      + scoreText(qNorm, qToks, u.earth_label || '', 3.5)
      + scoreText(cNorm, cToks, u.earth_label || '', 0.6);
    return { item: u, score: s };
  }).filter(x => x.score >= 10).sort((a, b) => b.score - a.score).slice(0, 2);

  for (const { item: u } of uniScored) {
    const uFilms = db.films.filter(f => f.universe_id === u.id).sort((a, b) => a.release_year - b.release_year);
    const filmList = /\b(list|all|every|movies|films|series|titles|order)\b/i.test(queryText)
      ? ` | Titles (${uFilms.length}): ${uFilms.map(f => `${f.title} (${f.release_year})`).join(', ')}`
      : ` | Titles count: ${uFilms.length}`;
    sections.push(
      `UNIVERSE: ${u.name} (${u.earth_label || u.id})${filmList} | About: ${clip(u.about || u.notes, 220)} | Rules: ${clip(u.physics_and_rules, 160)} | Anchor: ${clip(u.anchor_status, 140)} | Doomsday role: ${clip(u.doomsday_role, 170)}`
    );
  }

  // 5. Top Convergences
  const convScored = db.convergences.map(c => {
    const s = scoreText(qNorm, qToks, `${c.title || ''} ${c.mechanism || ''} ${c.description || ''}`, 2.0)
      + scoreText(cNorm, cToks, c.title || '', 0.5);
    return { item: c, score: s };
  }).filter(x => x.score >= 10).sort((a, b) => b.score - a.score).slice(0, 2);

  for (const { item: c } of convScored) {
    sections.push(
      `CONVERGENCE: ${c.title || c.id} (${c.source_universe} -> ${c.target_universe}) | Mechanism: ${c.mechanism || 'Multiverse Rift'} | Summary: ${clip(c.summary || c.description, 220)} | Impact: ${clip(c.doomsday_impact, 170)}`
    );
  }

  // 6. Doomsday Overview, Mysteries, Factions, Glossary, Relics, Locations
  const extras = [];
  for (const dq of (db.kb.doomsday_questions || [])) {
    const s = scoreText(qNorm, qToks, `${dq.q} ${dq.answer}`, 1.8);
    if (s >= 12) extras.push({ s, text: `DOOMSDAY_MYSTERY: ${dq.q} (${dq.status}) — ${clip(dq.answer, 240)}` });
  }
  for (const g of (db.kb.glossary || [])) {
    const s = scoreText(qNorm, qToks, g.term, 3.4) + scoreText(qNorm, qToks, g.definition, 0.5);
    if (s >= 12) extras.push({ s, text: `GLOSSARY: ${g.term} (${g.first}) — ${clip(g.definition, 210)}` });
  }
  for (const r of (db.kb.multiverse_relics || [])) {
    const s = scoreText(qNorm, qToks, r.relic, 3.2) + scoreText(qNorm, qToks, r.note, 0.5);
    if (s >= 12) extras.push({ s, text: `RELIC: ${r.relic} (${r.origin}) — ${clip(r.note, 200)}` });
  }
  for (const loc of (db.kb.locations || [])) {
    const s = scoreText(qNorm, qToks, loc.name, 3.0) + scoreText(qNorm, qToks, loc.summary, 0.5);
    if (s >= 12) extras.push({ s, text: `LOCATION: ${loc.name} (${loc.universe}) — ${clip(loc.summary, 200)}` });
  }
  extras.sort((a, b) => b.s - a.s);
  for (const e of extras.slice(0, 3)) sections.push(e.text);

  // 7. Full Doomsday Overview, Complete Cast Rosters, Factions, Lists & Special Queries
  const qLow = queryText.toLowerCase();
  const cLow = combined.toLowerCase();
  const fmtCast = arr => (arr || []).map(x => `${x.actor} (${x.character})`).join(', ');
  const isFollowUpAll = /\b(all of them|every single one|everyone|the rest|who else|name them|full list|entire list|more names|keep going|give me all|list all|show all)\b/i.test(qLow);
  const asksDoomsdayCast = /doomsday/.test(cLow) && (
    /\b(actor|actors|cast|roster|who is in|who's in|star|starring|character|characters|roles?|playing|list|everyone|returning|all of them|who else|name them)\b/i.test(qLow)
    || (isFollowUpAll && /\b(actor|actors|cast|roster|character|roles?|starring|who is in|gladiators|players)\b/i.test(cLow))
  );

  if (asksDoomsdayCast || /doomsday|faction|cast|actor|release|crash course|watch|prepare|secret wars|doom/.test(qLow) || sections.length <= 1) {
    const d = db.kb.doomsday || {};
    const facs = (db.kb.doomsday_factions || []).map(f => `${f.name} (${f.universe})`).join(', ');
    const todayMs = Date.now();
    const releaseMs = Date.UTC(2026, 11, 18);
    const releaseStatus = todayMs >= releaseMs
      ? 'NOW RELEASED (opened December 18, 2026)'
      : `releases ${d.release_date_us || 'December 18, 2026'}`;
    const overviewLine = `DOOMSDAY_OVERVIEW: Avengers: Doomsday ${releaseStatus}, directed by ${(d.directors || ['Anthony & Joe Russo']).join(' & ')}, scored by ${d.composer || 'Alan Silvestri'}. Robert Downey Jr. stars as Victor von Doom / Doctor Doom. Six converging factions: ${facs}. Follow-up: Avengers: Secret Wars (Dec 17, 2027).`;

    if (asksDoomsdayCast) {
      // Put the COMPLETE 44-actor roster at the VERY FRONT so it can NEVER be truncated by other matches!
      const castBlocks = [
        overviewLine,
        `DOOMSDAY_CONFIRMED_CAST (${(d.confirmed_cast || []).length} actors — INCLUDE ALL): ${fmtCast(d.confirmed_cast)}`
      ];
      if (d.additional_reprising?.length) castBlocks.push(`DOOMSDAY_ADDITIONAL_REPRISING (${d.additional_reprising.length}): ${fmtCast(d.additional_reprising)}`);
      if (d.expected_to_return?.length) castBlocks.push(`DOOMSDAY_EXPECTED_TO_RETURN (${d.expected_to_return.length}): ${fmtCast(d.expected_to_return)}`);
      if (d.reported_not_confirmed?.length) castBlocks.push(`DOOMSDAY_REPORTED_UNCONFIRMED (${d.reported_not_confirmed.length}): ${fmtCast(d.reported_not_confirmed)}`);
      sections.unshift(...castBlocks);
    } else {
      sections.push(overviewLine);
    }
  }

  // Full Faction Member Rosters
  if (/\b(faction|factions|teams?|forces|sides|6 forces)\b/i.test(qLow)) {
    const fLines = (db.kb.doomsday_factions || []).map(f => `${f.name} [${f.universe}]: ${(f.members || []).join(', ')} — ${clip(f.mission, 100)}`);
    if (fLines.length) sections.push(`DOOMSDAY_FACTIONS_FULL:\n${fLines.join('\n')}`);
  }

  // Full List of All 20 Universes / Branches
  if (/\b(list|all|every|how many)\b.*\b(universe|universes|earth|earths|branch|branches|timelines?|continuit)/i.test(qLow)) {
    const uList = (db.mf.universes || []).map(u => {
      const cnt = db.films.filter(f => f.universe_id === u.id).length;
      return `${u.name} (${u.earth_label || u.id}, ${cnt} titles)`;
    }).join('; ');
    sections.push(`ALL_UNIVERSES (${db.mf.universes.length}): ${uList}`);
  }

  // Full List of Disney+ Series
  if (/\b(list|all|every|which)\b.*\b(series|shows?|disney\+)/i.test(qLow)) {
    const sList = db.films.filter(f => f.medium === 'series').sort((a, b) => a.release_year - b.release_year)
      .map(f => `${f.title} (${f.release_year})`).join(', ');
    sections.push(`ALL_SERIES: ${sList}`);
  }

  // Year Directory (e.g. "what came out in 2025", "all 2026 titles")
  const yrInQ = qLow.match(/\b(198\d|199\d|200\d|201\d|202\d)\b/);
  if (yrInQ && /\b(list|all|every|movies|films|series|releases|came out|released|titles)\b/i.test(qLow)) {
    const yr = +yrInQ[1];
    const yList = db.films.filter(f => f.release_year === yr).map(f => `${f.title} (${f.medium === 'series' ? 'Series' : 'Film'})`).join(', ');
    if (yList) sections.push(`RELEASES_${yr}: ${yList}`);
  }

  // Essential Watchlist Tiers
  if (/\b(watchlist|essential|core 12|what should i watch|watch order|watch before doomsday)\b/i.test(qLow)) {
    const filmMap = Object.fromEntries(db.films.map(f => [f.id, f]));
    const ess = (db.kb.watchlist_tiers || []).find(t => t.tier === 'essential');
    if (ess?.items?.length) {
      sections.push(`ESSENTIAL_CORE_12: ${ess.items.map(id => filmMap[id] ? `${filmMap[id].title} (${filmMap[id].release_year})` : id).join(', ')}`);
    }
  }

  // Infinity Stones / Comics Reading Guide
  if (/\b(infinity stones?|infinity gems?|six stones|6 stones|space stone|mind stone|reality stone|power stone|time stone|soul stone)\b/i.test(qLow) && db.kb.infinity_stones?.length) {
    sections.unshift(`INFINITY_STONES (ALL 6): ${db.kb.infinity_stones.map(s => `${s.stone} [${(s.films || []).join(', ')}]: ${s.note}`).join(' | ')}`);
  }
  if (/\b(comics?|reading guide|hickman|secret wars comic)\b/i.test(qLow) && db.kb.comics_reading_guide?.length) {
    sections.push(`COMICS_GUIDE: ${db.kb.comics_reading_guide.slice(0, 8).map(b => `${b.title} (${b.creators})`).join(', ')}`);
  }

  if (/who built|who made|who created|creator|developer|aman/.test(qLow)) {
    sections.push('SITE_CREATOR: The Convergence was designed and built by Aman Kauroo — Website: amankauroo.com | Instagram: @amankauroo | LinkedIn: @amankauroo (linkedin.com/in/amankauroo).');
  }
  if (/crash course|5[- ]?min|catch me up|tldr/.test(qLow)) {
    const steps = (db.kb.doomsday?.crash_course || []).map(s => `${s.step}. ${s.headline}: ${clip(s.detail, 115)}`).join(' | ');
    if (steps) sections.push(`CRASH_COURSE: ${steps}`);
  }

  return sections.join('\n').slice(0, 6200);
}

/* ---------- Security & Rate-Limiting Helpers ---------- */
function getApiKey() {
  return (process.env.GEMINI_API_KEY || process.env.gemini_api || process.env.GOOGLE_API_KEY || '').trim();
}

function getClientIp(req) {
  const xff = req.headers?.['x-forwarded-for'];
  if (typeof xff === 'string' && xff.trim()) return xff.split(',')[0].trim();
  const realIp = req.headers?.['x-real-ip'];
  if (typeof realIp === 'string' && realIp.trim()) return realIp.trim();
  return req.socket?.remoteAddress || 'unknown';
}

function isOriginAllowed(req) {
  const origin = req.headers?.origin;
  if (!origin) return true; // Same-origin navigations / non-CORS tools
  const host = String(req.headers?.host || '').toLowerCase();
  if (origin === 'null' && /^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host)) return true;
  try {
    const o = new URL(origin);
    if (host && o.host.toLowerCase() === host) return true;
    const h = o.hostname.toLowerCase();
    if (h === 'localhost' || h === '127.0.0.1' || h.endsWith('.vercel.app') || h === 'amankauroo.com' || h.endsWith('.amankauroo.com')) {
      return true;
    }
    const extra = String(process.env.ALLOWED_ORIGINS || '').split(',').map(x => x.trim().toLowerCase()).filter(Boolean);
    if (extra.includes(origin.toLowerCase()) || extra.includes(h)) return true;
  } catch {
    return false;
  }
  return false;
}

function pruneWindow(arr, cutoff) {
  while (arr.length && arr[0] < cutoff) arr.shift();
}

function checkRateLimit(ip, now) {
  const minCut = now - 60 * 1000;
  const dayCut = now - 24 * 60 * 60 * 1000;

  pruneWindow(globalBucket.min, minCut);
  pruneWindow(globalBucket.day, dayCut);

  let rec = ipBuckets.get(ip);
  if (!rec) {
    // Cap tracked IP map size to avoid unbounded memory growth
    if (ipBuckets.size > 4000) {
      const oldestKey = ipBuckets.keys().next().value;
      ipBuckets.delete(oldestKey);
    }
    rec = { min: [], day: [] };
    ipBuckets.set(ip, rec);
  }
  pruneWindow(rec.min, minCut);
  pruneWindow(rec.day, dayCut);

  if (now < upstreamCooldownUntil) {
    return { ok: false, reason: 'upstream_cooldown', retryAfter: Math.ceil((upstreamCooldownUntil - now) / 1000), remaining: Math.max(0, LIMITS.perIpDay - rec.day.length) };
  }
  if (globalBucket.day.length >= LIMITS.globalDay) {
    return { ok: false, reason: 'global_daily_cap', retryAfter: 3600, remaining: 0 };
  }
  if (globalBucket.min.length >= LIMITS.globalMin) {
    return { ok: false, reason: 'global_burst_cap', retryAfter: 25, remaining: Math.max(0, LIMITS.perIpDay - rec.day.length) };
  }
  if (rec.day.length >= LIMITS.perIpDay) {
    return { ok: false, reason: 'ip_daily_cap', retryAfter: 3600, remaining: 0 };
  }
  if (rec.min.length >= LIMITS.perIpMin) {
    const oldest = rec.min[0] || now;
    return { ok: false, reason: 'ip_burst_cap', retryAfter: Math.max(5, Math.ceil((oldest + 60000 - now) / 1000)), remaining: Math.max(0, LIMITS.perIpDay - rec.day.length) };
  }
  return { ok: true, rec, remaining: Math.max(0, LIMITS.perIpDay - rec.day.length) };
}

function recordUsage(rec, now) {
  rec.min.push(now);
  rec.day.push(now);
  globalBucket.min.push(now);
  globalBucket.day.push(now);
}

function getCached(key, now) {
  const hit = responseCache.get(key);
  if (!hit) return null;
  if (now - hit.ts > LIMITS.cacheTtlMs) {
    responseCache.delete(key);
    return null;
  }
  return hit;
}

function setCached(key, value, now) {
  if (responseCache.size >= LIMITS.cacheMaxEntries) {
    const oldest = responseCache.keys().next().value;
    responseCache.delete(oldest);
  }
  responseCache.set(key, { ...value, ts: now });
}

/* ---------- Gemini REST Call ---------- */
async function callGemini({ apiKey, model, systemText, contents, temperature, maxOutputTokens = LIMITS.maxOutputTokens }) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
  const payload = {
    systemInstruction: { parts: [{ text: systemText }] },
    contents,
    generationConfig: {
      temperature,
      topP: 0.92,
      maxOutputTokens
    },
    safetySettings: [
      { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_ONLY_HIGH' },
      { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
      { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
      { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_ONLY_HIGH' }
    ]
  };

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 22000);
  try {
    const resp = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey
      },
      body: JSON.stringify(payload),
      signal: controller.signal
    });
    const data = await resp.json().catch(() => ({}));
    return { status: resp.status, data };
  } finally {
    clearTimeout(timer);
  }
}

async function readJsonBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') {
    if (Buffer.byteLength(req.body, 'utf8') > LIMITS.maxBodyBytes) throw Object.assign(new Error('payload_too_large'), { status: 413 });
    return JSON.parse(req.body || '{}');
  }
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', chunk => {
      size += chunk.length;
      if (size > LIMITS.maxBodyBytes) {
        reject(Object.assign(new Error('payload_too_large'), { status: 413 }));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}'));
      } catch {
        reject(Object.assign(new Error('invalid_json'), { status: 400 }));
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res, status, obj) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(obj));
}

/* ---------- Main Serverless Request Handler ---------- */
module.exports = async function handler(req, res) {
  if (!isOriginAllowed(req)) {
    return sendJson(res, 403, { error: 'origin_not_allowed', fallback: true });
  }
  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }

  const apiKey = getApiKey();
  const now = Date.now();
  const ip = getClientIp(req);

  // Lightweight status check (costs zero Gemini quota!)
  if (req.method === 'GET') {
    const rl = checkRateLimit(ip, now);
    return sendJson(res, 200, {
      live: Boolean(apiKey),
      model: MODEL_PRIMARY,
      remaining: rl.remaining,
      limitPerDay: LIMITS.perIpDay,
      limitPerMin: LIMITS.perIpMin
    });
  }

  if (req.method !== 'POST') {
    return sendJson(res, 405, { error: 'method_not_allowed' });
  }

  if (!apiKey) {
    return sendJson(res, 503, { error: 'api_key_missing', fallback: true });
  }

  let body;
  try {
    body = await readJsonBody(req);
  } catch (err) {
    return sendJson(res, err.status || 400, { error: err.message || 'bad_request', fallback: true });
  }

  const rawMessage = typeof body.message === 'string' ? body.message.trim() : '';
  if (!rawMessage) {
    return sendJson(res, 400, { error: 'empty_message' });
  }
  const message = rawMessage.slice(0, LIMITS.maxMsgChars);
  const personaKey = PERSONAS[body.persona] ? body.persona : 'jarvis';
  const persona = PERSONAS[personaKey];

  // Sanitize conversation history (keeps exact thread across mid-chat persona switches!)
  const rawHistory = Array.isArray(body.history) ? body.history : [];
  const history = rawHistory
    .filter(h => h && (h.role === 'user' || h.role === 'model') && typeof h.text === 'string' && h.text.trim())
    .slice(-LIMITS.maxHistoryTurns)
    .map(h => ({
      role: h.role,
      persona: PERSONAS[h.persona] ? h.persona : null,
      text: h.text.trim().slice(0, LIMITS.maxTurnChars)
    }));

  const readiness = body.readiness && typeof body.readiness === 'object' ? body.readiness : null;

  // Check response cache for standalone, non-personalized queries (0 Gemini tokens burned!)
  const isPersonalized = /\b(my|watch next|readiness|how ready|watched|marathon|should i watch)\b/i.test(message);
  const cacheKey = history.length === 0 && !isPersonalized
    ? `${personaKey}::${norm(message)}`
    : null;

  if (cacheKey) {
    const cached = getCached(cacheKey, now);
    if (cached) {
      const rlStatus = checkRateLimit(ip, now);
      return sendJson(res, 200, {
        reply: cached.reply,
        persona: personaKey,
        model: cached.model,
        cached: true,
        remaining: rlStatus.remaining,
        limitPerDay: LIMITS.perIpDay
      });
    }
  }

  // Enforce multi-layer rate limits BEFORE calling Gemini
  const rl = checkRateLimit(ip, now);
  if (!rl.ok) {
    return sendJson(res, 429, {
      error: rl.reason,
      fallback: true,
      retryAfter: rl.retryAfter,
      remaining: rl.remaining,
      limitPerDay: LIMITS.perIpDay
    });
  }

  // Build RAG archive context from the local JSON database
  const archiveContext = retrieveArchiveContext(message, history, readiness);

  // Adapt length dynamically if user asks for a short vs long/detailed explanation or complete list/roster (including follow-ups like "all of them"!)
  const wantsMultiItem = /\b(all (?:the )?\d+|all six|each|every|paragraph)\b/i.test(message);
  const wantsShort = !wantsMultiItem && /\b(short|brief|quick|tl;?dr|one[- ]?line|1 sentence|2 sentences|2 line|in short|concise)\b/i.test(message);
  const wantsShortParagraph = wantsMultiItem && /\b(short|brief|concise)\b/i.test(message);
  const hasFullRosterInCtx = /DOOMSDAY_CONFIRMED_CAST|ALL_UNIVERSES|ALL_SERIES|DOOMSDAY_FACTIONS_FULL|ESSENTIAL_CORE_12/.test(archiveContext);
  const wantsList = !wantsShort && !wantsShortParagraph && (
    hasFullRosterInCtx
    || /\b(list all|all of them|every single one|all actors?|full cast|entire cast|roster|every actor|all movies|all films|all series|all universes|all factions|complete list|list .* in doomsday|name them|who else|the rest)\b/i.test(message)
  );
  const wantsLong = !wantsShort && !wantsShortParagraph && (wantsList || /\b(long|detailed|deep|in[- ]?depth|full|thorough|everything about|explain fully)\b/i.test(message));
  const maxOut = wantsShort ? LIMITS.maxOutputTokensShort : wantsLong ? LIMITS.maxOutputTokensLong : LIMITS.maxOutputTokens;
  const lengthRule = wantsShort
    ? '- The user explicitly asked for a SHORT answer: respond in 2–3 crisp, punchy sentences max — no giant walls of text.'
    : wantsShortParagraph
      ? '- The user asked for a concise, single short paragraph covering every item requested (e.g. all 6 Infinity Stones): weave all items cleanly into one crisp, vivid paragraph (~90–160 words) without omitting any.'
      : wantsList
        ? '- CRITICAL LIST INSTRUCTION: The user wants the COMPLETE list/roster! You MUST list EVERY SINGLE name and role provided in ARCHIVE_CONTEXT (for Doomsday cast, list ALL 31 Confirmed Cast, plus Additional Reprising, Expected to Return, and Reported/Unconfirmed — NEVER skip names or say "and more" or refuse to list them!). Keep your in-character intro and closing brief (1–2 sentences each) so the full structured list fits cleanly.'
        : wantsLong
          ? '- The user explicitly asked for a LONG / DETAILED answer: write a rich, thorough, engaging multi-paragraph breakdown with vivid details and structure (~250–380 words).'
          : '- Keep normal replies genuinely conversational, lively, and well-paced (typically 1–3 natural short paragraphs, ~60–170 words). Match the user’s energy!';

  const systemText = [
    persona.prompt,
    '',
    'CONVERSATION & GROUNDING RULES:',
    '- You are a truly conversational, talkative, charismatic AI companion inside "The Convergence", a 3D interactive Marvel Multiverse archive built by Aman Kauroo preparing viewers for Avengers: Doomsday (December 18, 2026).',
    '- Behave like a real intelligent conversational partner — NOT a stiff database lookup bot! If the user says "hello", "hru", "how are you", jokes around, or makes small talk, chat back naturally and warmly/wittily in character, ask them a playful follow-up question, and keep the banter flowing.',
    '- NEVER repeat canned greetings or open with robotic prefixes like "Certainly. Compiling the verified archive telemetry now:".',
    lengthRule,
    '- Mid-chat persona continuity: Earlier assistant replies in the conversation history may have been spoken by a DIFFERENT AI persona (marked internally like `[Earlier reply by J.A.R.V.I.S.]`). Continue the EXACT SAME conversation seamlessly, remembering everything discussed, while responding 100% in YOUR OWN voice and personality. Do NOT echo bracket tags like `[Earlier reply by ...]` in your response.',
    '- Base factual claims about films, Disney+ series (including VisionQuest 2026), characters, universes, convergences, and Avengers: Doomsday strictly on ARCHIVE_CONTEXT below. Never invent fake cast, dates, or plot leaks; if a detail is not in the archive, say so naturally in-character.',
    '- Keep conversations anchored in Marvel, The Convergence archive, VisionQuest, Avengers: Doomsday prep, or friendly banter with the user. Gently steer totally unrelated or off-topic requests back to the multiverse in-character.',
    '',
    'ARCHIVE_CONTEXT:',
    archiveContext || 'Archive contains 97 Marvel films & series (1986–2026, including VisionQuest), 185 characters, 20 universes, and 17 convergences leading to Avengers: Doomsday (Dec 18, 2026).'
  ].join('\n');

  // Assemble Gemini multi-turn contents (strictly alternating user/model where needed)
  const contents = [];
  for (const turn of history) {
    const text = turn.role === 'model' && turn.persona && turn.persona !== personaKey
      ? `[Earlier reply by ${PERSONAS[turn.persona].name}]: ${turn.text}`
      : turn.text;
    // Merge consecutive identical roles if any occurred
    if (contents.length && contents[contents.length - 1].role === turn.role) {
      contents[contents.length - 1].parts[0].text += `\n${text}`;
    } else {
      contents.push({ role: turn.role, parts: [{ text }] });
    }
  }
  if (contents.length && contents[contents.length - 1].role === 'user') {
    contents[contents.length - 1].parts[0].text += `\n${message}`;
  } else {
    contents.push({ role: 'user', parts: [{ text: message }] });
  }
  // Gemini requires contents to start with a user turn
  while (contents.length > 1 && contents[0].role !== 'user') contents.shift();

  // Call Gemini (primary flash-lite; fallback ONLY if model name 404s — NEVER retry on 429!)
  let usedModel = MODEL_PRIMARY;
  let result;
  try {
    result = await callGemini({ apiKey, model: usedModel, systemText, contents, temperature: persona.temperature, maxOutputTokens: maxOut });
    if (result.status === 404 && usedModel !== MODEL_FALLBACK) {
      usedModel = MODEL_FALLBACK;
      result = await callGemini({ apiKey, model: usedModel, systemText, contents, temperature: persona.temperature, maxOutputTokens: maxOut });
    }
  } catch (err) {
    return sendJson(res, 502, { error: 'upstream_timeout', fallback: true, remaining: rl.remaining, limitPerDay: LIMITS.perIpDay });
  }

  if (result.status === 429 || result.status === 503) {
    upstreamCooldownUntil = Date.now() + 20 * 1000;
    return sendJson(res, 429, {
      error: 'upstream_quota',
      fallback: true,
      retryAfter: 20,
      remaining: rl.remaining,
      limitPerDay: LIMITS.perIpDay
    });
  }

  if (result.status < 200 || result.status >= 300) {
    return sendJson(res, 502, {
      error: 'upstream_error',
      fallback: true,
      remaining: rl.remaining,
      limitPerDay: LIMITS.perIpDay
    });
  }

  let candidate = result.data?.candidates?.[0];
  let parts = candidate?.content?.parts || [];
  let reply = parts.map(p => p.text || '').join('').trim();
  // Clean accidental internal marker echo if model ever repeats it
  reply = reply.replace(/^\[Earlier reply by [^\]]+\]:\s*/i, '').trim();

  // Recover from false-positive Gemini SAFETY blocks on harmless fictional Marvel lore (e.g. Ultron discussing Soul Stone / Thanos!)
  if (!reply && candidate?.finishReason === 'SAFETY' && archiveContext) {
    try {
      const calmSystem = systemText + '\nNOTE: Discussing fictional comic-book lore only; keep phrasing strictly PG-13 and witty without graphic violence or self-harm wording.';
      const retry = await callGemini({ apiKey, model: usedModel, systemText: calmSystem, contents, temperature: Math.min(0.68, persona.temperature), maxOutputTokens: maxOut });
      if (retry.status >= 200 && retry.status < 300) {
        candidate = retry.data?.candidates?.[0];
        parts = candidate?.content?.parts || [];
        reply = parts.map(p => p.text || '').join('').trim().replace(/^\[Earlier reply by [^\]]+\]:\s*/i, '').trim();
      }
    } catch { /* fall through cleanly */ }
  }

  if (!reply) {
    const finish = candidate?.finishReason || 'empty';
    // If a verified Marvel archive topic still hit a false-positive filter, fall back to Local Archive instead of scolding the user!
    if (finish === 'SAFETY' && archiveContext) {
      return sendJson(res, 200, {
        error: 'safety_fallback',
        fallback: true,
        remaining: rl.remaining,
        limitPerDay: LIMITS.perIpDay
      });
    }
    return sendJson(res, 200, {
      reply: finish === 'SAFETY'
        ? 'That request falls outside my archive clearance protocols. Let’s keep our focus on the Marvel Multiverse and preparing for *Avengers: Doomsday*.'
        : 'Signal interference across the multiverse — try rephrasing your question.',
      persona: personaKey,
      model: usedModel,
      filtered: finish === 'SAFETY',
      remaining: rl.remaining,
      limitPerDay: LIMITS.perIpDay
    });
  }

  // Record usage ONLY on successful Gemini call
  recordUsage(rl.rec, now);
  const remainingAfter = Math.max(0, LIMITS.perIpDay - rl.rec.day.length);

  if (cacheKey) {
    setCached(cacheKey, { reply, model: usedModel }, now);
  }

  return sendJson(res, 200, {
    reply,
    persona: personaKey,
    model: usedModel,
    cached: false,
    remaining: remainingAfter,
    limitPerDay: LIMITS.perIpDay
  });
};
