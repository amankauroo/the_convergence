#!/usr/bin/env python3
"""
1) Upgrades flagged/cropped/missing Wikimedia Commons actor portraits in assets/actors/.
2) Fetches curated official in-character / suit / costume reference images from English Wikipedia
   into assets/characters/<char-id>.jpg, optimizes them as lightweight ~260px thumbnails,
   and records full source URLs, credits, and licenses in data/media_sources.json.
"""
import html
import json
import re
import shutil
import subprocess
import time
import urllib.error
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
KB_PATH = ROOT / "data" / "marvel_multiverse_knowledge_base.json"
MS_PATH = ROOT / "data" / "media_sources.json"
ACTOR_DIR = ROOT / "assets" / "actors"
CHAR_DIR = ROOT / "assets" / "characters"
CHAR_DIR.mkdir(parents=True, exist_ok=True)

UA = "TheConvergenceArchive/1.0 (Educational fan multiverse guide; https://github.com/amankauroo/the_convergence)"

# --- 1. Curated Wikimedia Commons Actor Upgrades & Missing Additions ---
# Format: Actor Name -> (local_slug, commons_file_name, wiki_page, optional_crop_expr_ffmpeg)
ACTOR_UPGRADES = {
    "Samuel L. Jackson": (
        "samuel-l-jackson",
        "Samuel L. Jackson by Gage Skidmore 2.jpg",
        "https://en.wikipedia.org/wiki/Samuel_L._Jackson",
        None,
    ),
    "Terrence Howard": (
        "terrence-howard",
        "Terrence Howard TIFF 2011 (cropped).jpg",
        "https://en.wikipedia.org/wiki/Terrence_Howard",
        None,
    ),
    "William Hurt": (
        "william-hurt",
        "William Hurt (2005) (headshot).jpg",
        "https://en.wikipedia.org/wiki/William_Hurt",
        None,
    ),
    "Emma Corrin": (
        "emma-corrin",
        "Emma Corrin in 2024 by Gage Skidmore.jpg",
        "https://en.wikipedia.org/wiki/Emma_Corrin",
        None,
    ),
    "Julia Garner": (
        "julia-garner",
        "Julia Garner in 2020, cropped.jpg",
        "https://en.wikipedia.org/wiki/Julia_Garner",
        None,
    ),
    "Alfred Molina": (
        "alfred-molina",
        "Alfred Molina (2026).jpg",
        "https://en.wikipedia.org/wiki/Alfred_Molina",
        None,
    ),
    "Benedict Wong": (
        "benedict-wong",
        "Benedict Wong 2023 by Peter Guenzel 02.jpg",
        "https://en.wikipedia.org/wiki/Benedict_Wong",
        None,
    ),
    "Sacha Baron Cohen": (
        "sacha-baron-cohen",
        "Sacha Baron Cohen (2024) 01.jpg",
        "https://en.wikipedia.org/wiki/Sacha_Baron_Cohen",
        None,
    ),
    "Wesley Snipes": (
        "wesley-snipes",
        "Cannes 2014 4 (cropped).jpg",
        "https://en.wikipedia.org/wiki/Wesley_Snipes",
        None,
    ),
    "James Spader": (
        "james-spader",
        "James Spader (29629394161) (cropped).jpg",
        "https://en.wikipedia.org/wiki/James_Spader",
        None,
    ),
    "T'Nia Miller": (
        "tnia-miller",
        "T'Nia Miller.jpg",
        "https://en.wikipedia.org/wiki/T%27Nia_Miller",
        # Clean headshot crop removing blue sky top & waist bottom (original is portrait waist-up)
        "crop=iw*0.58:ih*0.44:iw*0.28:ih*0.14",
    ),
    "Danny Ramirez": (
        "danny-ramirez",
        "Guests at the 2026 Met Gala 416 (cropped 2).jpg",
        "https://en.wikipedia.org/wiki/Danny_Ramirez",
        None,
    ),
    "Carey Jones": (
        "carey-jones",
        "Carey Jones (53159179041).jpg",
        "https://en.wikipedia.org/wiki/Carey_Jones",
        None,
    ),
}

# --- 2. Curated Wikipedia In-Character / Suit / Costume Files for all 110 Characters ---
# Format: char_id -> (exact File: name on en.wikipedia.org OR None to resolve pageimage, wiki_article_title)
CHAR_FILES = {
    "tony-stark": ("Iron Man Mark III armor from Iron Man (2008 film).jpg", "Tony Stark (Marvel Cinematic Universe)"),
    "steve-rogers": ("Chris Evans as Steve Rogers Captain America.jpg", "Steve Rogers (Marvel Cinematic Universe)"),
    "thor": ("Chris Hemsworth as Thor.jpg", "Thor (Marvel Cinematic Universe)"),
    "bruce-banner": ('Mark Ruffalo as "Professor Hulk".jpeg', "Bruce Banner (Marvel Cinematic Universe)"),
    "natasha-romanoff": ("Scarlett Johansson as Black Widow.jpg", "Natasha Romanoff (Marvel Cinematic Universe)"),
    "clint-barton": ("Jeremy Renner as Hawkeye.jpg", "Clint Barton (Marvel Cinematic Universe)"),
    "bucky-barnes": ("Sebastian Stan as Bucky Barnes.jpg", "Bucky Barnes (Marvel Cinematic Universe)"),
    "sam-wilson": ("Anthony Mackie as Captain America.jpeg", "Sam Wilson (Marvel Cinematic Universe)"),
    "wanda-maximoff": ("Elizabeth Olsen as Wanda Maximoff.jpg", "Wanda Maximoff (Marvel Cinematic Universe)"),
    "vision": ("Paul Bettany as Vision.jpg", "Vision (Marvel Cinematic Universe)"),
    "rhodey": ("War Machine armor in the Marvel Cinematic Universe.webp", "James Rhodes (Marvel Cinematic Universe)"),
    "scott-lang": ("Paul Rudd as Ant-Man.jpg", "Scott Lang (Marvel Cinematic Universe)"),
    "peter-parker": ("Tom Holland as Spider-Man.jpg", "Peter Parker (Marvel Cinematic Universe)"),
    "stephen-strange": ("Benedict Cumberbatch as Doctor Strange.jpeg", "Stephen Strange (Marvel Cinematic Universe)"),
    "loki": ("Tom Hiddleston as Loki.jpg", "Loki (Marvel Cinematic Universe)"),
    "thanos": ("Josh Brolin as Thanos.jpeg", "Thanos (Marvel Cinematic Universe)"),
    "carol-danvers": ("Brie Larson as Carol Danvers.jpeg", "Carol Danvers (Marvel Cinematic Universe)"),
    "nick-fury": ("Samuel L. Jackson as Nick Fury in The Avengers (2012 film).jpg", "Nick Fury (Marvel Cinematic Universe)"),
    "peggy-carter": ("Hayley Atwell as Peggy Carter.jpg", "Peggy Carter (Marvel Cinematic Universe)"),
    "pepper-potts": ("Gwyneth Paltrow as Pepper Potts.jpg", "Pepper Potts (Marvel Cinematic Universe)"),
    "gamora": ("Zoe Saldana as Gamora.jpeg", "Gamora (Marvel Cinematic Universe)"),
    "nebula": ("Karen Gillan as Nebula.png", "Nebula (Marvel Cinematic Universe)"),
    "peter-quill": ("Chris Pratt as Peter Quill.jpeg", "Peter Quill (Marvel Cinematic Universe)"),
    "rocket": ("Rocket Raccoon singing in a spaceship, from Guardians of the Galaxy Vol 3, 2023.png", "Rocket (Marvel Cinematic Universe)"),
    "wong": ("Benedict Wong as Wong.jpg", "Wong (Marvel Cinematic Universe)"),
    "tchalla": ("Chadwick Boseman as T'Challa.jpg", "T'Challa (Marvel Cinematic Universe)"),
    "shuri": ("Letitia Wright as Shuri in Black Panther Wakanda Forever poster.jpg", "Shuri (Marvel Cinematic Universe)"),
    "mbaku": ("Manape.png", "Man-Ape"),
    "namor": ("Namor the Sub-Mariner.png", "Namor"),
    "yelena-belova": ("Florence Pugh as Yelena Belova.jpg", "Yelena Belova (Marvel Cinematic Universe)"),
    "red-guardian": ("Red Guardian.jpg", "Red Guardian"),
    "john-walker": ("U.S. Agent (John Walker).png", "U.S. Agent"),
    "ava-starr": ("Ghost (Marvel character).jpg", "Ghost (Marvel Comics)"),
    "bob-reynolds": ("Sentry (Robert Reynolds).png", "Sentry (Robert Reynolds)"),
    "valentina": ("Valentina Allegra de Fontaine.png", "Valentina Allegra de Fontaine"),
    "thaddeus-ross": ("Redhulk.png", "Thunderbolt Ross"),
    "ned-leeds": ("Ned Leeds.png", "Ned Leeds"),
    "mj": ("Zendaya as MJ.jpeg", "MJ (Marvel Cinematic Universe)"),
    "jean-grey": ("Jean Last Stand.jpg", "Jean Grey"),
    "frank-castle": ("Jon Bernthal as Frank Castle.jpg", "Frank Castle (Marvel Cinematic Universe)"),
    "reed-richards": ("Mister Fantastic.png", "Mister Fantastic"),
    "sue-storm": ("Invisible Woman.png", "Invisible Woman"),
    "johnny-storm": ("Human Torch (Johnny Storm).png", "Human Torch"),
    "ben-grimm": ("Thing (Marvel Comics).png", "Thing (Marvel Comics)"),
    "doctor-doom": ("Doctor Doom (circa 2019).png", "Doctor Doom"),
    "galactus": ("Galactus (2018).jpg", "Galactus"),
    "charles-xavier": ("Charles Xavier (Patrick Stewart).jpg", "Charles Xavier (film character)"),
    "erik-lehnsherr": ("Magneto X-Men Films.webp", "Magneto (film character)"),
    "scott-summers": ("James Marsden as Cyclops.jpg", "Cyclops (Marvel Comics)"),
    "raven-darkholme": ("Mystique (Rebecca Romijn).jpg", "Mystique (character)"),
    "kurt-wagner": ("Nightcrawler from X2.jpg", "Nightcrawler (character)"),
    "hank-mccoy": ("Kelsey Grammer as Beast in X-Men The Last Stand.webp", "Beast (Marvel Comics)"),
    "remy-lebeau": ("Gambit (X-Men '97 character).png", "Gambit (Marvel Comics)"),
    "wolverine": ("Hugh Jackman as Wolverine.png", "Logan (film character)"),
    "deadpool": ("Ryan Reynolds as Deadpool 2016.jpg", "Wade Wilson (film character)"),
    "kang": ("Kang the Conqueror.png", "Kang the Conqueror"),
    "cassie-lang": ("Youngavengerspresents5.PNG", "Cassie Lang"),
    "america-chavez": ("America Chavez (Design from 2024).webp", "America Chavez"),
    "shang-chi": ("Simu Liu as Shang-Chi.jpg", "Shang-Chi (Marvel Cinematic Universe)"),
    "joaquin-torres": ('Falcon (Samuel Thomas "Sam" Wilson).png', "Falcon (comics)"),
    "sylvie": ("Sophia Di Martino as Sylvie.jpeg", "Sylvie (Marvel Cinematic Universe)"),
    "mobius": ("Mobius M. Mobius.jpg", "Mobius M. Mobius"),
    "ouroboros": ('Loki "Ouroboros" poster.jpg', "Loki (season 2)"),
    "he-who-remains": ("Time Variance Authority.jpeg", "Time Variance Authority"),
    "franklin-richards": ("Franklin Richards (Fantastic Four character).png", "Franklin Richards (character)"),
    "silver-surfer-shalla-bal": ("Shalla-Bal.jpg", "Shalla-Bal"),
    "cassandra-nova": ("Cassandra Nova Xavier.png", "Cassandra Nova"),
    "laura-x23": ("Dafne Keen as X-23 - Deadpool and Wolverine.jpg", "X-23"),
    "blade-snipes": ("Wesley Snipes as Blade.jpg", "Blade (New Line franchise character)"),
    "elektra-garner": ("Elektra 3.jpg", "Elektra (character)"),
    "peter-two-maguire": ("Tobey Maguire as Spider-Man.jpg", "Peter Parker (2002 film series character)"),
    "peter-three-garfield": ("Andrew Garfield as Spider-Man.jpg", "Peter Parker (The Amazing Spider-Man film series)"),
    "miles-morales": ("Miles Morales (Across the Spider-Verse).jpg", "Miles Morales"),
    "gwen-stacy-spider": ("Gwen Stacy (Spider-Woman) from Across the Spider-Verse.png", "Gwen Stacy (Spider-Verse)"),
    "miguel-ohara": ("Spider-Man (Miguel O'Hara).png", "Spider-Man 2099"),
    "eddie-brock-venom": ("Tom Hardy as Eddie Brock and Venom.jpg", "Venom (Sony's Spider-Man Universe)"),
    "matt-murdock": ("Charlie Cox Daredevil.jpg", "Matt Murdock (Marvel Cinematic Universe)"),
    "kamala-khan": ("Iman Vellani as Kamala Khan.png", "Kamala Khan (Marvel Cinematic Universe)"),
    "monica-rambeau": ("Monica Rambeau as Photon (2022).webp", "Monica Rambeau"),
    "kate-bishop": ("Hailee Steinfeld as Kate Bishop.jpg", "Kate Bishop (Marvel Cinematic Universe)"),
    "agatha-harkness": ("Kathryn Hahn as Agatha Harkness.png", "Agatha Harkness (Marvel Cinematic Universe)"),
    "the-watcher": ("Uatu-WhatIf-Poster.jpg", "Uatu"),
    "marc-spector": ("Oscar Isaac as Marc Spector, Steven Grant, and Jake Lockley in Moon Knight.jpg", "Marc Spector (Marvel Cinematic Universe)"),
    "jennifer-walters": ("She-Hulk (Jennifer Walters).png", "She-Hulk"),
    "billy-maximoff": ("YA Wiccan.png", "Wiccan (character)"),
    "wilson-fisk": ("Vincent D'Onofrio as Wilson Fisk in Daredevil (TV series).jpg", "Wilson Fisk (Marvel Cinematic Universe)"),
    "riri-williams": ("2020 Ironheart 1.jpg", "Ironheart (character)"),
    "storm-munroe": ("Storm Last Stand.jpg", "Storm (Marvel Comics)"),
    "rogue-marie": ("Anna Paquin Rogue.webp", "Rogue (Marvel Comics)"),
    "quicksilver-fox": ("Peter Maximoff.jpg", "Peter Maximoff"),
    "clea": ("Clea Strange.webp", "Clea Strange"),
    "maya-lopez": ("Alaqua Cox as Maya Lopez.png", "Echo (Marvel Comics)"),
    "giah": ("Super Skrull.jpg", "Super-Skrull"),
    "man-thing": ("Man Thing (circa 2011).webp", "Man-Thing"),
    "rio-vidal": ("Aubrey Plaza as Death Rio Vidal.jpg", "Death (Marvel Comics)"),
    "knull": ("Knull.jpeg", "Knull"),
    "ultron": ("Ultron (MCU).png", "Ultron"),
    "jarvis": ("J.A.R.V.I.S. (MCU).png", "J.A.R.V.I.S."),
    "valkyrie": ("Tessa Thompson as Valkyrie.jpg", "Valkyrie (Marvel Comics)"),
    "hope-van-dyne": ("Evangeline Lilly as Wasp.jpeg", "Hope van Dyne"),
    "okoye": ("Dora Milaje.jpg", "Dora Milaje"),
    "hunter-b15": ("Time Variance Authority.jpeg", "Time Variance Authority"),
    "captain-carter": ("Captain Carter in What If...? (TV series).jpeg", "Peggy Carter (Marvel Cinematic Universe)"),
    "norman-osborn": ("Green Goblin in Spider-Man (2002 film).png", "Norman Osborn (2002 film series character)"),
    "otto-octavius": ("Doc-ock-spiderman-promo-2004.jpeg", "Otto Octavius (film character)"),
    "baron-zemo": ("Helmut Zemo (2017 Design).webp", "Helmut Zemo"),
    "herbie": ("Herbie-MarvelComics.png", "H.E.R.B.I.E."),
    "mephisto": ("Mephisto (Marvel Comics character).png", "Mephisto (Marvel Comics)"),
    "tommy-maximoff": ("Speed (Marvel Character) in Young Avengers Number 12, comic artwork.png", "Speed (character)"),
    "jocasta": ("Jocasta (Marvel Character) Full Figure Profile Picture.jpg", "Jocasta (Marvel Comics)"),
}


def strip_html(text: str) -> str:
    if not text:
        return ""
    s = re.sub(r"<[^>]+>", "", text)
    s = html.unescape(s)
    return re.sub(r"\s+", " ", s).strip()


def api_json(host: str, params: dict) -> dict:
    url = f"https://{host}/w/api.php?" + urllib.parse.urlencode({**params, "format": "json"})
    for attempt in range(3):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=14) as resp:
                return json.loads(resp.read().decode())
        except Exception:
            if attempt == 2:
                raise
            time.sleep(0.8 * (attempt + 1))
    return {}


def get_imageinfo(host: str, file_name: str, thumb_w: int = 440):
    d = api_json(host, {
        "action": "query",
        "titles": f"File:{file_name}",
        "prop": "imageinfo",
        "iiprop": "url|extmetadata|mime|size",
        "iiurlwidth": thumb_w,
        "redirects": 1,
    })
    pages = d.get("query", {}).get("pages", {})
    for pid, p in pages.items():
        if "imageinfo" in p and p["imageinfo"]:
            ii = p["imageinfo"][0]
            meta = ii.get("extmetadata", {})
            artist = strip_html(meta.get("Artist", {}).get("value", ""))
            credit = strip_html(meta.get("Credit", {}).get("value", ""))
            lic = strip_html(meta.get("LicenseShortName", {}).get("value", ""))
            if not lic:
                lic = "Fair use (editorial reference)" if host == "en.wikipedia.org" else "CC / Wikimedia Commons"
            best_credit = artist or credit or ("Marvel Studios / Marvel Comics" if host == "en.wikipedia.org" else "Wikimedia Commons")
            if len(best_credit) > 120:
                best_credit = best_credit[:117] + "..."
            return {
                "url": ii.get("thumburl") or ii.get("url"),
                "orig_url": ii.get("url"),
                "descriptionurl": ii.get("descriptionurl", ""),
                "file_name": p.get("title", f"File:{file_name}").replace("File:", ""),
                "credit": best_credit,
                "license": lic,
            }
    return None


def download_and_optimize(url: str, dest: Path, max_dim: int = 280, crop_expr: str = None):
    tmp = dest.with_suffix(".tmp_dl")
    for attempt in range(3):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=20) as resp:
                tmp.write_bytes(resp.read())
            break
        except Exception:
            if attempt == 2:
                raise
            time.sleep(1.0 * (attempt + 1))

    vf_parts = []
    if crop_expr:
        vf_parts.append(crop_expr)
    # Fit within max_dim while preserving aspect ratio (no stretching)
    vf_parts.append(f"scale='min({max_dim},iw)':'min({max_dim},ih)':force_original_aspect_ratio=decrease")
    vf = ",".join(vf_parts)
    try:
        subprocess.run(
            ["ffmpeg", "-y", "-loglevel", "error", "-i", str(tmp), "-vf", vf, "-q:v", "4", "-frames:v", "1", str(dest)],
            check=True,
        )
    finally:
        tmp.unlink(missing_ok=True)


def main():
    ms = json.loads(MS_PATH.read_text())
    ms.setdefault("actors", {})
    ms.setdefault("characters", {})

    print("=== Step 1: Upgrading & adding Commons actor portraits ===")
    for actor_name, (slug, fname, wiki_page, crop_expr) in ACTOR_UPGRADES.items():
        try:
            info = get_imageinfo("commons.wikimedia.org", fname, thumb_w=640)
            if not info or not info.get("url"):
                print(f"  WARN actor {actor_name}: could not resolve {fname}")
                continue
            dest = ACTOR_DIR / f"{slug}.jpg"
            download_and_optimize(info["url"], dest, max_dim=300, crop_expr=crop_expr)
            ms["actors"][actor_name] = {
                "path": f"assets/actors/{slug}.jpg",
                "wiki_page": wiki_page,
                "file_page": info["descriptionurl"] or f"https://commons.wikimedia.org/wiki/File:{urllib.parse.quote(info['file_name'].replace(' ', '_'))}",
                "file_name": info["file_name"],
                "credit": info["credit"],
                "license": info["license"],
            }
            print(f"  OK actor  {actor_name:22s} <- {info['file_name']} ({info['license']})")
        except Exception as e:
            print(f"  ERR actor {actor_name}: {e}")
        time.sleep(0.18)

    print("\n=== Step 2: Fetching 110 in-character / suit images from Wikipedia ===")
    kb = json.loads(KB_PATH.read_text())

    def fetch_char(c):
        cid = c["id"]
        if cid == "ultron" and (ROOT / "assets" / "ultron-robot.jpg").exists():
            dest = CHAR_DIR / "ultron.jpg"
            shutil.copy2(ROOT / "assets" / "ultron-robot.jpg", dest)
            return cid, {
                "path": "assets/characters/ultron.jpg",
                "name": c["name"],
                "wiki_page": "https://en.wikipedia.org/wiki/Ultron",
                "file_page": "https://en.wikipedia.org/wiki/File:Ultron_(MCU).png",
                "file_name": "Ultron (MCU).png",
                "credit": "Marvel Studios (Avengers: Age of Ultron)",
                "license": "Non-free promotional still (Wikipedia fair use)",
            }, "reused assets/ultron-robot.jpg"

        entry = CHAR_FILES.get(cid)
        if not entry:
            return cid, None, "no mapping"
        fname, wiki_title = entry
        try:
            # Try en.wikipedia.org first (handles both local fair-use AND Commons images transparently!)
            info = get_imageinfo("en.wikipedia.org", fname, thumb_w=420)
            if not info or not info.get("url"):
                info = get_imageinfo("commons.wikimedia.org", fname, thumb_w=420)
            if not info or not info.get("url"):
                return cid, None, f"not found: {fname}"
            dest = CHAR_DIR / f"{cid}.jpg"
            download_and_optimize(info["url"], dest, max_dim=280)
            rec = {
                "path": f"assets/characters/{cid}.jpg",
                "name": c["name"],
                "wiki_page": f"https://en.wikipedia.org/wiki/{urllib.parse.quote(wiki_title.replace(' ', '_'))}",
                "file_page": info["descriptionurl"] or f"https://en.wikipedia.org/wiki/File:{urllib.parse.quote(info['file_name'].replace(' ', '_'))}",
                "file_name": info["file_name"],
                "credit": info["credit"],
                "license": info["license"],
            }
            return cid, rec, info["file_name"]
        except Exception as e:
            return cid, None, f"ERR: {e}"

    ok = 0
    failed = []
    # Polite 4 workers so Wikimedia doesn't 429
    with ThreadPoolExecutor(max_workers=4) as ex:
        futs = [ex.submit(fetch_char, c) for c in kb["characters"]]
        for fut in as_completed(futs):
            cid, rec, msg = fut.result()
            if rec:
                ms["characters"][cid] = rec
                ok += 1
                print(f"  OK char   {cid:26s} <- {msg}")
            else:
                failed.append((cid, msg))
                print(f"  MISS char {cid:26s} -- {msg}")

    # Sort keys nicely & update counts
    ms["actors"] = dict(sorted(ms["actors"].items()))
    ms["characters"] = dict(sorted(ms["characters"].items()))
    ms["counts"]["actors"] = len(ms["actors"])
    ms["counts"]["characters"] = len(ms["characters"])
    MS_PATH.write_text(json.dumps(ms, indent=2, ensure_ascii=False) + "\n")
    print(f"\nDONE! Characters fetched: {ok}/{len(kb['characters'])}, Actors total: {len(ms['actors'])}, Failed: {len(failed)}")
    if failed:
        print("Failed list:", failed)


if __name__ == "__main__":
    main()
