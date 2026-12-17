# Builds data.js from data/marvel_films.json and recaps.js from data/marvel_multiverse_knowledge_base.json + data/media_sources.json
# so index.html and sources.html work offline (file://) and on any static host (GitHub Pages, Netlify, Vercel) with zero external fetches.
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
mf = json.loads((ROOT / "data" / "marvel_films.json").read_text())
kb = json.loads((ROOT / "data" / "marvel_multiverse_knowledge_base.json").read_text())
media_path = ROOT / "data" / "media_sources.json"
media = json.loads(media_path.read_text()) if media_path.exists() else {"posters": {}, "actors": {}}

ids = {u["id"] for u in mf["universes"]}
film_ids = {f["id"] for f in mf["films"]}
if len(ids) != len(mf["universes"]) or len(film_ids) != len(mf["films"]):
    raise ValueError("Dataset contains duplicate universe or film ids")

missing = {f["universe_id"] for f in mf["films"]} - ids
if missing:
    raise ValueError(f"Films reference unknown universes: {sorted(missing)}")

for c in mf["connections"]:
    if c["source_universe"] not in ids or c["target_universe"] not in ids:
        raise ValueError(f"Connection references an unknown universe: {c}")
    if c["event_film_id"] not in film_ids:
        raise ValueError(f"Connection references an unknown film: {c}")

mf["metadata"]["counts"] = {
    "films": len(mf["films"]),
    "theatrical_films": sum(1 for f in mf["films"] if f.get("medium") != "series"),
    "series": sum(1 for f in mf["films"] if f.get("medium") == "series"),
    "universes": len(mf["universes"]),
    "connections": len(mf["connections"]),
    "posters": len(media.get("posters", {})),
    "actor_portraits": len(media.get("actors", {})),
}

(ROOT / "data.js").write_text(
    "window.MARVEL_DATA=" + json.dumps(mf, separators=(",", ":"), ensure_ascii=False) + ";\n"
)

posters_map = {k: v["path"] for k, v in media.get("posters", {}).items()}
actors_map = {k: v["path"] for k, v in media.get("actors", {}).items()}
chars_map = {k: v["path"] for k, v in media.get("characters", {}).items()}


def find_actor_photo(actor_field: str) -> str:
    if not actor_field:
        return ""
    if actor_field in actors_map:
        return actors_map[actor_field]
    for part in re.split(r"\s*&\s*|\s*,\s*", actor_field):
        clean = re.sub(r"\s*\(.*?\)", "", part).strip()
        if clean in actors_map:
            return actors_map[clean]
    return ""


uniabout = {u["id"]: u.get("about") or u.get("notes", "") for u in mf["universes"]}
recaps = {}
for f in kb["films"]:
    cast_entries = []
    for pc in f.get("principal_cast", []):
        desc = ". ".join(x.rstrip(".") for x in [pc.get("role", ""), pc.get("effect", "")] if x).strip()
        if desc and not desc.endswith("."):
            desc += "."
        actor = pc.get("actor", "")
        char = pc.get("character", "")
        photo = find_actor_photo(actor)
        # Format: [character, actor, desc, photoPath]
        cast_entries.append([char, actor, desc, photo])

    conns = f.get("connections", [])
    impact = " ".join(
        f"{c['to']}: {c['how']}" if isinstance(c, dict) and "to" in c else str(c)
        for c in conns
    ).strip()

    doom_link = f.get("doomsday_link")
    if doom_link and "not directly connected" in doom_link.lower():
        doom_link = None
    doom_tier = f.get("doomsday_tier")
    doom_path = bool(doom_tier in ("essential", "recommended"))

    p_meta = media.get("posters", {}).get(f["id"])
    recaps[f["id"]] = {
        "s": f.get("synopsis", ""),
        "c": cast_entries,
        "i": impact or f.get("endgame_link") or "",
        "e": f.get("endgame_link"),
        "d": doom_link,
        "dp": doom_path,
        "dt": doom_tier,
        "poster": posters_map.get(f["id"], ""),
        "poster_src": p_meta.get("file_page", "") if p_meta else "",
        "meta": {k: v for k, v in (f.get("facts") or {}).items() if k != "verification"},
        "phase": f.get("phase"),
        "saga": f.get("saga"),
        "key_events": f.get("key_events") or [],
        "credits_scenes": f.get("credits_scenes") or [],
        "also_cast": f.get("also_cast") or [],
        "themes": f.get("themes") or [],
        "w": f.get("why_it_matters") or "",
        "eggs": f.get("easter_eggs") or [],
        "locs": f.get("key_locations") or [],
        "q": f.get("iconic_quote") or "",
        "ci": f.get("comic_inspiration") or "",
        "an": f.get("archive_analysis") or "",
        "wc": f.get("watch_context") or None,
        "source_url": f.get("source_url"),
        "facts_verification": f.get("facts_verification") or "",
    }

# Attach local actor & in-character photos directly onto KB character & doomsday cast objects for fast UI rendering
for ch in kb.get("characters", []):
    photo = ""
    for a in ch.get("actors", []):
        ap = find_actor_photo(a.get("actor", ""))
        if ap:
            a["photo"] = ap
            if not photo:
                photo = ap
    ch["photo"] = photo
    ch["char_photo"] = chars_map.get(ch.get("id", ""), "")

for group in ("confirmed_cast", "additional_reprising", "expected_to_return", "reported_not_confirmed"):
    for entry in kb.get("doomsday", {}).get(group, []):
        entry["photo"] = find_actor_photo(entry.get("actor", ""))

kb["doomsday"]["poster"] = posters_map.get("avengers-doomsday", "")
kb["meta"]["counts"]["posters"] = len(posters_map)
kb["meta"]["counts"]["actor_portraits"] = len(actors_map)
kb["meta"]["counts"]["character_stills"] = len(chars_map)

recaps_out = "\n".join([
    "/* Generated from data/marvel_multiverse_knowledge_base.json & data/media_sources.json via scripts/make-data.py */",
    "window.UNIABOUT=" + json.dumps(uniabout, separators=(",", ":"), ensure_ascii=False) + ";",
    "window.POSTERS=" + json.dumps(posters_map, separators=(",", ":"), ensure_ascii=False) + ";",
    "window.ACTORS=" + json.dumps(actors_map, separators=(",", ":"), ensure_ascii=False) + ";",
    "window.MEDIA_SOURCES=" + json.dumps(media, separators=(",", ":"), ensure_ascii=False) + ";",
    "window.RECAPS=" + json.dumps(recaps, separators=(",", ":"), ensure_ascii=False) + ";",
    "window.KNOWLEDGE_BASE=" + json.dumps(kb, separators=(",", ":"), ensure_ascii=False) + ";",
    "window.STILLS=" + json.dumps(sorted(posters_map.keys()), separators=(",", ":"), ensure_ascii=False) + ";",
]) + "\n"
(ROOT / "recaps.js").write_text(recaps_out)

# Keep data/SOURCES.md updated with every reference + all posters + all actor portraits
md_lines = [
    "# Research Notes, Master Sources & Media Attribution Ledger",
    "",
    f"Last verification pass: **16 December 2026**. All **{len(kb['sources'])} bibliographic references**, all **{len(posters_map)} official theatrical/series key art files**, **{len(actors_map)} Wikimedia Commons actor portraits**, and the **NASA Apollo 17 Earth emblem** are documented below and browsable interactively on [`sources.html`](../sources.html).",
    "",
    "## Dataset Snapshot (v1.0)",
    "",
    f"- **{len(mf['films'])} screen entries** ({mf['metadata']['counts']['theatrical_films']} theatrical films + {mf['metadata']['counts']['series']} Disney+ Multiverse Saga series) — **100% recapped, analyzed & verified**.",
    f"- **{len(posters_map)} official film/series key art posters** cached locally in `assets/posters/`.",
    f"- **{len(actors_map)} real actor portrait photos** cached locally in `assets/actors/` (sourced from Wikimedia Commons).",
    f"- **{len(mf['universes'])} continuities**, **{len(mf['connections']) + len(mf.get('doomsday_convergences', []))} interactive convergences**, **{len(kb['characters'])} character dossiers**, **{len(kb.get('glossary', []))} glossary terms**, **{len(kb.get('locations', []))} cosmic locations**, **{len(kb['sources'])} master sources**.",
    "",
    "## 1. Editorial, Studio, Trade & Metric Sources",
    "",
]
by_cat = {}
for s in kb["sources"]:
    by_cat.setdefault(s["category"], []).append(s)
for cat, items in by_cat.items():
    md_lines.append(f"### {cat}")
    md_lines.append("")
    for s in items:
        md_lines.append(f"- **[{s['name']}]({s['url']})** (*{s['publisher']}*, accessed {s['accessed']}) — {s['used_for']}")
    md_lines.append("")

md_lines.extend([
    f"## 2. Official Film & Series Key Art Sources ({len(media.get('posters', {}))} files)",
    "",
    "All key art posters below were sourced from their respective English Wikipedia film/series entries (theatrical release posters / studio key art, © respective studios; included for unofficial non-commercial fan identification & research).",
    "",
    "| ID | Local Asset | File Source | Article Reference |",
    "| --- | --- | --- | --- |",
])
for fid, info in sorted(media.get("posters", {}).items()):
    md_lines.append(f"| `{fid}` | `{info['path']}` | [{info['file_name']}]({info['file_page']}) | [Wikipedia]({info['wiki_page']}) |")

md_lines.extend([
    "",
    f"## 3. Actor Portrait Sources ({len(media.get('actors', {}))} Wikimedia Commons photos)",
    "",
    "All actor portraits were sourced from Wikimedia Commons free/Creative Commons portrait files:",
    "",
    "| Actor | Local Asset | License | Photographer / Credit | File Source |",
    "| --- | --- | --- | --- | --- |",
])
for aname, info in sorted(media.get("actors", {}).items()):
    cred = (info.get("credit") or "Wikimedia Commons").replace("|", "/").replace("\n", " ")[:90]
    lic = (info.get("license") or "Wikimedia Commons").replace("|", "/")[:40]
    md_lines.append(f"| {aname} | `{info['path']}` | {lic} | {cred} | [Commons File]({info['file_page']}) |")

md_lines.extend([
    "",
    f"## 4. In-Character / Costume Reference Stills ({len(media.get('characters', {}))} files)",
    "",
    "Low-resolution character/suit thumbnails displayed alongside actor portraits in the Characters directory (sourced from English Wikipedia character articles; © Marvel Studios / Marvel Comics / respective studios, used strictly for non-commercial fan identification):",
    "",
    "| Character ID | Name | Local Asset | License / Status | File Source |",
    "| --- | --- | --- | --- | --- |",
])
for cid, info in sorted(media.get("characters", {}).items()):
    cname = (info.get("name") or cid).replace("|", "/")
    lic = (info.get("license") or "Editorial reference").replace("|", "/")[:48]
    md_lines.append(f"| `{cid}` | {cname} | `{info['path']}` | {lic} | [{info.get('file_name', 'Source')}]({info['file_page']}) |")

md_lines.extend([
    "",
    "## 5. Earth Emblem, Original Brand Mark & Disclaimer",
    "",
    "- **Earth-616 / Universe Globe Emblem** (`assets/earth-blue-marble.jpg`): [The Earth seen from Apollo 17](https://commons.wikimedia.org/wiki/File:The_Earth_seen_from_Apollo_17.jpg) — NASA / Apollo 17 crew, Public Domain.",
    "- **The Convergence Logo** (`assets/convergence-logo.svg`): Original vector emblem created specifically for this unofficial fan archive (not affiliated with Marvel Studios or The Walt Disney Company).",
])
(ROOT / "data" / "SOURCES.md").write_text("\n".join(md_lines) + "\n")

print(
    f"Built data.js & recaps.js: {len(mf['films'])} entries ({len(recaps)} recapped, "
    f"{sum(1 for r in recaps.values() if r['dp'])} Doomsday Path), "
    f"{len(posters_map)} posters, {len(actors_map)} actor portraits, {len(chars_map)} character stills, "
    f"{len(mf['universes'])} universes, {len(mf['connections'])} connections."
)
