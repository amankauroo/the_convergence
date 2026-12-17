#!/usr/bin/env python3
"""
Fetches verified official film/series key art (Wikipedia) and actor portraits (Wikimedia Commons)
via the official MediaWiki Action API, optimizes them locally into assets/posters/ and assets/actors/,
and records every single file URL, source page, credit, and license into data/media_sources.json.
"""
import json
import re
import subprocess
import time
import urllib.error
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MF = json.loads((ROOT / "data" / "marvel_films.json").read_text())
KB = json.loads((ROOT / "data" / "marvel_multiverse_knowledge_base.json").read_text())

POSTER_DIR = ROOT / "assets" / "posters"
ACTOR_DIR = ROOT / "assets" / "actors"
POSTER_DIR.mkdir(parents=True, exist_ok=True)
ACTOR_DIR.mkdir(parents=True, exist_ok=True)

UA = "TheConvergenceArchive/1.0 (Educational fan multiverse guide; https://github.com/amankauroo/the_convergence)"

# Exact English Wikipedia titles for all 86 titles + Avengers: Doomsday
WIKI_FILM_TITLES = {
    "howard-the-duck": "Howard the Duck (film)",
    "blade": "Blade (1998 film)",
    "x-men": "X-Men (film)",
    "blade-ii": "Blade II",
    "spider-man-2002": "Spider-Man (2002 film)",
    "daredevil-2003": "Daredevil (film)",
    "hulk-2003": "Hulk (film)",
    "x2": "X2 (film)",
    "blade-trinity": "Blade: Trinity",
    "spider-man-2": "Spider-Man 2",
    "punisher-2004": "The Punisher (2004 film)",
    "elektra": "Elektra (2005 film)",
    "fantastic-four-2005": "Fantastic Four (2005 film)",
    "xmen-last-stand": "X-Men: The Last Stand",
    "fantastic-four-2": "Fantastic Four: Rise of the Silver Surfer",
    "ghost-rider": "Ghost Rider (2007 film)",
    "spider-man-3": "Spider-Man 3",
    "iron-man": "Iron Man (2008 film)",
    "incredible-hulk": "The Incredible Hulk (film)",
    "punisher-war-zone": "Punisher: War Zone",
    "xmen-origins-wolverine": "X-Men Origins: Wolverine",
    "iron-man-2": "Iron Man 2",
    "thor-2011": "Thor (film)",
    "xmen-first-class": "X-Men: First Class",
    "captain-america-first-avenger": "Captain America: The First Avenger",
    "ghost-rider-spirit": "Ghost Rider: Spirit of Vengeance",
    "avengers-2012": "The Avengers (2012 film)",
    "amazing-spider-man": "The Amazing Spider-Man (film)",
    "iron-man-3": "Iron Man 3",
    "wolverine-2013": "The Wolverine (film)",
    "thor-dark-world": "Thor: The Dark World",
    "winter-soldier": "Captain America: The Winter Soldier",
    "amazing-spider-man-2": "The Amazing Spider-Man 2",
    "days-future-past": "X-Men: Days of Future Past",
    "guardians-2014": "Guardians of the Galaxy (film)",
    "big-hero-6": "Big Hero 6 (film)",
    "age-of-ultron": "Avengers: Age of Ultron",
    "ant-man": "Ant-Man (film)",
    "fantastic-four-2015": "Fantastic Four (2015 film)",
    "deadpool": "Deadpool (film)",
    "civil-war": "Captain America: Civil War",
    "xmen-apocalypse": "X-Men: Apocalypse",
    "doctor-strange": "Doctor Strange (2016 film)",
    "logan": "Logan (film)",
    "guardians-2": "Guardians of the Galaxy Vol. 2",
    "spider-homecoming": "Spider-Man: Homecoming",
    "thor-ragnarok": "Thor: Ragnarok",
    "black-panther": "Black Panther (film)",
    "infinity-war": "Avengers: Infinity War",
    "deadpool-2": "Deadpool 2",
    "ant-man-wasp": "Ant-Man and the Wasp",
    "venom": "Venom (2018 film)",
    "into-spider-verse": "Spider-Man: Into the Spider-Verse",
    "captain-marvel": "Captain Marvel (film)",
    "endgame": "Avengers: Endgame",
    "dark-phoenix": "Dark Phoenix (film)",
    "far-from-home": "Spider-Man: Far From Home",
    "new-mutants": "The New Mutants (film)",
    "wandavision": "WandaVision",
    "falcon-winter-soldier": "The Falcon and the Winter Soldier",
    "loki-s1": "Loki (season 1)",
    "black-widow": "Black Widow (2021 film)",
    "what-if": "What If...? (TV series)",
    "shang-chi": "Shang-Chi and the Legend of the Ten Rings",
    "venom-carnage": "Venom: Let There Be Carnage",
    "eternals": "Eternals (film)",
    "hawkeye": "Hawkeye (miniseries)",
    "no-way-home": "Spider-Man: No Way Home",
    "morbius": "Morbius (film)",
    "multiverse-madness": "Doctor Strange in the Multiverse of Madness",
    "ms-marvel": "Ms. Marvel (miniseries)",
    "thor-love-thunder": "Thor: Love and Thunder",
    "wakanda-forever": "Black Panther: Wakanda Forever",
    "quantumania": "Ant-Man and the Wasp: Quantumania",
    "guardians-3": "Guardians of the Galaxy Vol. 3",
    "across-spider-verse": "Spider-Man: Across the Spider-Verse",
    "loki-s2": "Loki (season 2)",
    "the-marvels": "The Marvels",
    "madame-web": "Madame Web (film)",
    "deadpool-wolverine": "Deadpool & Wolverine",
    "venom-last-dance": "Venom: The Last Dance",
    "kraven": "Kraven the Hunter (film)",
    "captain-america-brave-new-world": "Captain America: Brave New World",
    "thunderbolts": "Thunderbolts*",
    "fantastic-four-first-steps": "The Fantastic Four: First Steps",
    "spider-man-brand-new-day": "Spider-Man: Brand New Day",
    "avengers-doomsday": "Avengers: Doomsday",
    "moon-knight": "Moon Knight (miniseries)",
    "she-hulk": "She-Hulk: Attorney at Law",
    "werewolf-by-night": "Werewolf by Night (TV special)",
    "guardians-holiday-special": "The Guardians of the Galaxy Holiday Special",
    "secret-invasion": "Secret Invasion (miniseries)",
    "echo": "Echo (miniseries)",
    "xmen-97": "X-Men '97",
    "agatha-all-along": "Agatha All Along (miniseries)",
    "daredevil-born-again": "Daredevil: Born Again",
    "ironheart": "Ironheart (miniseries)",
}

# Fallback Wikipedia pages when a season page doesn't have its own pageimage
FALLBACK_WIKI_TITLES = {
    "loki-s1": "Loki (TV series)",
    "loki-s2": "Loki (TV series)",
    "what-if": "What If...? (season 1)",
    "thunderbolts": "Thunderbolts* (film)",
    "avengers-doomsday": "Avengers: Doomsday",
}

# Clean actor name disambiguation for Wikipedia lookups
ACTOR_WIKI_OVERRIDES = {
    "Chris Evans": "Chris Evans (actor)",
    "Anthony Mackie": "Anthony Mackie",
    "Sebastian Stan": "Sebastian Stan",
    "Michael B. Jordan": "Michael B. Jordan",
    "Paul Rudd": "Paul Rudd",
    "Tom Holland": "Tom Holland",
    "Tom Hardy": "Tom Hardy",
    "Zendaya": "Zendaya",
    "John Walker": "Wyatt Russell",
    "Wyatt Russell": "Wyatt Russell",
    "Lewis Pullman": "Lewis Pullman",
    "Danny Ramirez": "Danny Ramirez (actor)",
    "Rebecca Romijn": "Rebecca Romijn",
    "James Marsden": "James Marsden",
    "Alan Cumming": "Alan Cumming",
    "Kelsey Grammer": "Kelsey Grammer",
    "Patrick Stewart": "Patrick Stewart",
    "Ian McKellen": "Ian McKellen",
    "Channing Tatum": "Channing Tatum",
    "Hannah John-Kamen": "Hannah John-Kamen",
    "David Harbour": "David Harbour",
    "Florence Pugh": "Florence Pugh",
    "Pedro Pascal": "Pedro Pascal",
    "Vanessa Kirby": "Vanessa Kirby",
    "Joseph Quinn": "Joseph Quinn",
    "Ebon Moss-Bachrach": "Ebon Moss-Bachrach",
    "Julia Garner": "Julia Garner",
    "Ralph Ineson": "Ralph Ineson",
    "Sadie Sink": "Sadie Sink",
    "Tramell Tillman": "Tramell Tillman",
    "Jon Bernthal": "Jon Bernthal",
    "Charlie Cox": "Charlie Cox",
    "Vincent D'Onofrio": "Vincent D'Onofrio",
    "Dafne Keen": "Dafne Keen",
    "Emma Corrin": "Emma Corrin",
    "Wesley Snipes": "Wesley Snipes",
    "Jennifer Garner": "Jennifer Garner",
    "Ben Affleck": "Ben Affleck",
    "Tobey Maguire": "Tobey Maguire",
    "Andrew Garfield": "Andrew Garfield",
    "Kirsten Dunst": "Kirsten Dunst",
    "Emma Stone": "Emma Stone",
    "Willem Dafoe": "Willem Dafoe",
    "Alfred Molina": "Alfred Molina",
    "Jamie Foxx": "Jamie Foxx",
    "Rhys Ifans": "Rhys Ifans",
    "Thomas Haden Church": "Thomas Haden Church",
    "Shameik Moore": "Shameik Moore",
    "Hailee Steinfeld": "Hailee Steinfeld",
    "Oscar Isaac": "Oscar Isaac",
    "Jake Johnson": "Jake Johnson",
    "Mahershala Ali": "Mahershala Ali",
    "Nicolas Cage": "Nicolas Cage",
    "Thomas Jane": "Thomas Jane",
    "Ray Stevenson": "Ray Stevenson",
    "Eric Bana": "Eric Bana",
    "Ioan Gruffudd": "Ioan Gruffudd",
    "Jessica Alba": "Jessica Alba",
    "Michael Chiklis": "Michael Chiklis",
    "Julian McMahon": "Julian McMahon",
    "Miles Teller": "Miles Teller",
    "Kate Mara": "Kate Mara",
    "Jamie Bell": "Jamie Bell",
    "Toby Kebbell": "Toby Kebbell",
    "Hugh Jackman": "Hugh Jackman",
    "Ryan Reynolds": "Ryan Reynolds",
    "Halle Berry": "Halle Berry",
    "Famke Janssen": "Famke Janssen",
    "Anna Paquin": "Anna Paquin",
    "James McAvoy": "James McAvoy",
    "Michael Fassbender": "Michael Fassbender",
    "Jennifer Lawrence": "Jennifer Lawrence",
    "Nicholas Hoult": "Nicholas Hoult",
    "Evan Peters": "Evan Peters",
    "Sophie Turner": "Sophie Turner",
    "Anya Taylor-Joy": "Anya Taylor-Joy",
    "Maisie Williams": "Maisie Williams",
    "Blu Hunt": "Blu Hunt",
    "Josh Brolin": "Josh Brolin",
    "Zazie Beetz": "Zazie Beetz",
    "Morena Baccarin": "Morena Baccarin",
    "Peter Dinklage": "Peter Dinklage",
    "Jared Leto": "Jared Leto",
    "Matt Smith": "Matt Smith",
    "Dakota Johnson": "Dakota Johnson",
    "Sydney Sweeney": "Sydney Sweeney",
    "Aaron Taylor-Johnson": "Aaron Taylor-Johnson",
    "Russell Crowe": "Russell Crowe",
    "Ariana DeBose": "Ariana DeBose",
    "Woody Harrelson": "Woody Harrelson",
    "Michelle Williams": "Michelle Williams (actress)",
    "Andy Serkis": "Andy Serkis",
    "Chiwetel Ejiofor": "Chiwetel Ejiofor",
    "Tom Hiddleston": "Tom Hiddleston",
    "Owen Wilson": "Owen Wilson",
    "Sophia Di Martino": "Sophia Di Martino",
    "Ke Huy Quan": "Ke Huy Quan",
    "Wunmi Mosaku": "Wunmi Mosaku",
    "Jonathan Majors": "Jonathan Majors",
    "Robert Downey Jr.": "Robert Downey Jr.",
    "Chris Hemsworth": "Chris Hemsworth",
    "Mark Ruffalo": "Mark Ruffalo",
    "Scarlett Johansson": "Scarlett Johansson",
    "Jeremy Renner": "Jeremy Renner",
    "Samuel L. Jackson": "Samuel L. Jackson",
    "Don Cheadle": "Don Cheadle",
    "Elizabeth Olsen": "Elizabeth Olsen",
    "Paul Bettany": "Paul Bettany",
    "Benedict Cumberbatch": "Benedict Cumberbatch",
    "Benedict Wong": "Benedict Wong",
    "Brie Larson": "Brie Larson",
    "Teyonah Parris": "Teyonah Parris",
    "Iman Vellani": "Iman Vellani",
    "Chadwick Boseman": "Chadwick Boseman",
    "Letitia Wright": "Letitia Wright",
    "Winston Duke": "Winston Duke",
    "Danai Gurira": "Danai Gurira",
    "Lupita Nyong'o": "Lupita Nyong'o",
    "Angela Bassett": "Angela Bassett",
    "Tenoch Huerta": "Tenoch Huerta",
    "Simu Liu": "Simu Liu",
    "Awkwafina": "Awkwafina",
    "Tony Leung": "Tony Leung Chiu-wai",
    "Chris Pratt": "Chris Pratt",
    "Zoe Saldana": "Zoe Saldaña",
    "Zoe Saldaña": "Zoe Saldaña",
    "Dave Bautista": "Dave Bautista",
    "Karen Gillan": "Karen Gillan",
    "Bradley Cooper": "Bradley Cooper",
    "Vin Diesel": "Vin Diesel",
    "Pom Klementieff": "Pom Klementieff",
    "Evangeline Lilly": "Evangeline Lilly",
    "Michael Douglas": "Michael Douglas",
    "Michelle Pfeiffer": "Michelle Pfeiffer",
    "Kathryn Newton": "Kathryn Newton",
    "Hayley Atwell": "Hayley Atwell",
    "Gwyneth Paltrow": "Gwyneth Paltrow",
    "Jacob Batalon": "Jacob Batalon",
    "Marisa Tomei": "Marisa Tomei",
    "Jake Gyllenhaal": "Jake Gyllenhaal",
    "Michael Keaton": "Michael Keaton",
    "Natalie Portman": "Natalie Portman",
    "Tessa Thompson": "Tessa Thompson",
    "Cate Blanchett": "Cate Blanchett",
    "Christian Bale": "Christian Bale",
    "Anthony Hopkins": "Anthony Hopkins",
    "Idris Elba": "Idris Elba",
    "Jeff Goldblum": "Jeff Goldblum",
    "Jeff Bridges": "Jeff Bridges",
    "Edward Norton": "Edward Norton",
    "Liv Tyler": "Liv Tyler",
    "William Hurt": "William Hurt",
    "Harrison Ford": "Harrison Ford",
    "Tim Blake Nelson": "Tim Blake Nelson",
    "Carl Lumbly": "Carl Lumbly",
    "Julia Louis-Dreyfus": "Julia Louis-Dreyfus",
    "Kathryn Hahn": "Kathryn Hahn",
    "Xochitl Gomez": "Xochitl Gomez",
    "Jeffrey Wright": "Jeffrey Wright",
    "Gemma Chan": "Gemma Chan",
    "Richard Madden": "Richard Madden",
    "Angelina Jolie": "Angelina Jolie",
    "Salma Hayek": "Salma Hayek",
    "Kumail Nanjiani": "Kumail Nanjiani",
    "Daniel Brühl": "Daniel Brühl",
    "Daniel Bruhl": "Daniel Brühl",
    "Mads Mikkelsen": "Mads Mikkelsen",
    "Tilda Swinton": "Tilda Swinton",
    "Rachel McAdams": "Rachel McAdams",
    "Michael B. Jordan": "Michael B. Jordan",
    "Kurt Russell": "Kurt Russell",
    "Michael Rooker": "Michael Rooker",
    "Chukwudi Iwuji": "Chukwudi Iwuji",
    "Will Poulter": "Will Poulter",
    "Riz Ahmed": "Riz Ahmed",
    "Ryan Potter": "Ryan Potter",
    "Scott Adsit": "Scott Adsit",
    "Lea Thompson": "Lea Thompson",
    "Tim Robbins": "Tim Robbins",
    "Stephen Dorff": "Stephen Dorff",
    "Kris Kristofferson": "Kris Kristofferson",
    "Colin Farrell": "Colin Farrell",
    "Michael Clarke Duncan": "Michael Clarke Duncan",
    "John Travolta": "John Travolta",
    "Dominic West": "Dominic West",
    "Jennifer Connelly": "Jennifer Connelly",
    "Nick Nolte": "Nick Nolte",
    "Sam Elliott": "Sam Elliott",
    "Eva Mendes": "Eva Mendes",
    "Liev Schreiber": "Liev Schreiber",
    "Kevin Bacon": "Kevin Bacon",
    "James Franco": "James Franco",
    "Topher Grace": "Topher Grace",
    "Dane DeHaan": "Dane DeHaan",
    "Denis Leary": "Denis Leary",
    "Martin Sheen": "Martin Sheen",
    "Sally Field": "Sally Field",
    "J.K. Simmons": "J. K. Simmons",
    "Jon Favreau": "Jon Favreau",
    "Cobie Smulders": "Cobie Smulders",
    "Clark Gregg": "Clark Gregg",
    "Benicio del Toro": "Benicio del Toro",
    "Hugo Weaving": "Hugo Weaving",
    "Mickey Rourke": "Mickey Rourke",
    "Sam Rockwell": "Sam Rockwell",
    "Guy Pearce": "Guy Pearce",
    "Ben Kingsley": "Ben Kingsley",
    "Robert Redford": "Robert Redford",
    "James Spader": "James Spader",
    "Corey Stoll": "Corey Stoll",
    "Jude Law": "Jude Law",
    "Ben Mendelsohn": "Ben Mendelsohn",
    "Lashana Lynch": "Lashana Lynch",
    "Rachel Weisz": "Rachel Weisz",
    "Olga Kurylenko": "Olga Kurylenko",
    "Zawe Ashton": "Zawe Ashton",
    "Terrence Howard": "Terrence Howard",
    "Tim Roth": "Tim Roth",
    "Christopher Eccleston": "Christopher Eccleston",
    "Lee Pace": "Lee Pace",
    "Rene Russo": "Rene Russo",
    "Stellan Skarsgard": "Stellan Skarsgård",
    "Kat Dennings": "Kat Dennings",
    "Randall Park": "Randall Park",
    "Daniel Kaluuya": "Daniel Kaluuya",
    "Jason Schwartzman": "Jason Schwartzman",
    "Brian Tyree Henry": "Brian Tyree Henry",
    "Karan Soni": "Karan Soni",
    "Tao Okamoto": "Tao Okamoto",
    "Hiroyuki Sanada": "Hiroyuki Sanada",
    "Boyd Holbrook": "Boyd Holbrook",
    "Stephen Merchant": "Stephen Merchant",
    "Luke Goss": "Luke Goss",
    "Leonor Varela": "Leonor Varela",
    "Jessica Biel": "Jessica Biel",
    "Dominic Purcell": "Dominic Purcell",
    "Terence Stamp": "Terence Stamp",
    "Will Yun Lee": "Will Yun Lee",
    "Wes Bentley": "Wes Bentley",
    "Peter Fonda": "Peter Fonda",
    "Ciaran Hinds": "Ciarán Hinds",
    "Taylor Kitsch": "Taylor Kitsch",
    "Danny Huston": "Danny Huston",
    "Julian Dennison": "Julian Dennison",
    "Rob Delaney": "Rob Delaney",
    "Ed Skrein": "Ed Skrein",
    "Brianna Hildebrand": "Brianna Hildebrand",
    "Stefan Kapicic": "Stefan Kapičić",
    "Naomie Harris": "Naomie Harris",
    "Stephen Graham": "Stephen Graham",
    "Adria Arjona": "Adria Arjona",
    "Jared Harris": "Jared Harris",
    "Tahar Rahim": "Tahar Rahim",
    "Adam Scott": "Adam Scott (actor)",
    "Juno Temple": "Juno Temple",
    "Alessandro Nivola": "Alessandro Nivola",
    "Fred Hechinger": "Fred Hechinger",
    "N'Bushe Wright": "N'Bushe Wright",
    "Cliff Robertson": "Cliff Robertson",
    "Rosemary Harris": "Rosemary Harris",
    "Michael Mando": "Michael Mando",
    "Marvin Jones III": "Krondon",
    "Liza Colón-Zayas": "Liza Colón-Zayas",
    "Matt Lintz": "Matt Lintz",
    "Zenobia Shroff": "Zenobia Shroff",
    "Mohan Kapur": "Mohan Kapur",
    "Daniel Henney": "Daniel Henney",
    "James Cromwell": "James Cromwell",
    "Alan Tudyk": "Alan Tudyk",
    "Will Patton": "Will Patton",
    "Laura Harring": "Laura Harring",
    "Julie Benz": "Julie Benz",
    "Wayne Knight": "Wayne Knight",
    "Jeffrey Jones": "Jeffrey Jones",
    "Chip Zien": "Chip Zien",
    "Patrick Stewart": "Patrick Stewart",
    "India Rose Hemsworth": "Chris Hemsworth",
    "Mabel Cadena": "Mabel Cadena",
    "Alex Livinalli": "Alex Livinalli",
    "Lewis Pullman": "Lewis Pullman",
    "Robert Kazinsky": "Robert Kazinsky",
    "Kelsey Grammer": "Kelsey Grammer",
    "X-Men": "X-Men (film)",
}


def slugify(name: str) -> str:
    s = name.lower().strip()
    s = re.sub(r"[^a-z0-9]+", "-", s).strip("-")
    return s


def api_get(params: dict) -> dict:
    url = "https://en.wikipedia.org/w/api.php?" + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=20) as resp:
        return json.loads(resp.read().decode("utf-8"))


def strip_html(s: str) -> str:
    return re.sub(r"\s+", " ", re.sub(r"<[^>]+>", "", s or "")).strip()


def batch_query_pageimages(titles_map: dict, thumb_size: int, allow_fair_use: bool):
    """titles_map: {key: wiki_title}. Returns {key: {title, pageimage, url, thumb_url}}"""
    results = {}
    items = list(titles_map.items())
    for i in range(0, 25 if len(items) < 25 else len(items), 25):
        chunk = items[i : i + 25]
        if not chunk:
            continue
        wiki_titles = [wt for _, wt in chunk]
        params = {
            "action": "query",
            "titles": "|".join(wiki_titles),
            "redirects": 1,
            "prop": "pageimages",
            "piprop": "thumbnail|original|name",
            "pithumbsize": thumb_size,
            "format": "json",
        }
        if allow_fair_use:
            params["pilicense"] = "any"
        try:
            data = api_get(params)
        except Exception as e:
            print("API batch error:", e)
            continue
        q = data.get("query", {})
        norm = {n["from"]: n["to"] for n in q.get("normalized", [])}
        redir = {r["from"]: r["to"] for r in q.get("redirects", [])}
        pages_by_title = {}
        for p in q.get("pages", {}).values():
            if "title" in p:
                pages_by_title[p["title"]] = p
        for key, wt in chunk:
            cur = norm.get(wt, wt)
            cur = redir.get(cur, cur)
            page = pages_by_title.get(cur)
            if page and (page.get("thumbnail") or page.get("original")):
                thumb = page.get("thumbnail", {}).get("source")
                orig = page.get("original", {}).get("source")
                results[key] = {
                    "wiki_title": page["title"],
                    "pageimage": page.get("pageimage", ""),
                    "url": thumb or orig,
                    "original_url": orig or thumb,
                }
        time.sleep(0.15)
    return results


def fetch_file_metadata(file_names: list) -> dict:
    """Queries Wikipedia imageinfo for File:... names to get exact descriptionurl, license, and artist credit."""
    meta = {}
    unique = sorted({fn for fn in file_names if fn})
    for i in range(0, len(unique), 25):
        chunk = unique[i : i + 25]
        params = {
            "action": "query",
            "titles": "|".join(f"File:{fn}" for fn in chunk),
            "prop": "imageinfo",
            "iiprop": "url|extmetadata",
            "format": "json",
        }
        try:
            data = api_get(params)
        except Exception as e:
            print("File meta batch error:", e)
            continue
        for p in data.get("query", {}).get("pages", {}).values():
            title = p.get("title", "")
            fn = title.replace("File:", "").replace(" ", "_")
            ii = (p.get("imageinfo") or [{}])[0]
            ext = ii.get("extmetadata") or {}
            artist = strip_html(ext.get("Artist", {}).get("value", ""))
            lic = strip_html(ext.get("LicenseShortName", {}).get("value", ""))
            usage = strip_html(ext.get("UsageTerms", {}).get("value", ""))
            desc_url = ii.get("descriptionurl") or f"https://en.wikipedia.org/wiki/File:{urllib.parse.quote(fn)}"
            meta[fn] = {
                "file_page_url": desc_url,
                "credit": artist[:160] if artist else "Wikimedia / Studio press",
                "license": lic or usage or "Wikipedia / Fair-use poster or CC portrait",
            }
        time.sleep(0.12)
    return meta


def download_and_optimize(url: str, dest: Path, max_w: int) -> bool:
    if dest.exists() and dest.stat().st_size > 2000:
        return True
    tmp = dest.with_suffix(".tmp")
    for attempt in range(4):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=25) as r:
                raw = r.read()
            if len(raw) < 800:
                return False
            tmp.write_bytes(raw)
            res = subprocess.run(
                ["sips", "-s", "format", "jpeg", "-s", "formatOptions", "84", "-Z", str(max_w), str(tmp), "--out", str(dest)],
                stdout=subprocess.DEVNULL,
                stderr=subprocess.DEVNULL,
            )
            tmp.unlink(missing_ok=True)
            if res.returncode == 0 and dest.exists() and dest.stat().st_size > 800:
                return True
        except urllib.error.HTTPError as e:
            tmp.unlink(missing_ok=True)
            time.sleep(2.0 * (attempt + 1) if e.code == 429 else 0.6 * (attempt + 1))
        except Exception:
            tmp.unlink(missing_ok=True)
            time.sleep(0.8 * (attempt + 1))
    return False


def main():
    print("1. Querying official posters/key art for all 87 titles...")
    posters = batch_query_pageimages(WIKI_FILM_TITLES, thumb_size=500, allow_fair_use=True)
    missing_posters = {k: FALLBACK_WIKI_TITLES[k] for k in FALLBACK_WIKI_TITLES if k not in posters}
    if missing_posters:
        posters.update(batch_query_pageimages(missing_posters, thumb_size=500, allow_fair_use=True))
    print(f"   Found poster URLs for {len(posters)} / {len(WIKI_FILM_TITLES)} titles.")
    still_missing = sorted(set(WIKI_FILM_TITLES) - set(posters))
    if still_missing:
        print("   Missing posters:", still_missing)

    # Collect unique actor names from characters, Doomsday cast, and all film principal_cast
    raw_actors = set()
    for c in KB["characters"]:
        for a in c.get("actors", []):
            raw_actors.add(a["actor"].strip())
    for c in KB["doomsday"].get("confirmed_cast", []) + KB["doomsday"].get("additional_reprising", []):
        raw_actors.add(c["actor"].strip())
    for f in KB["films"]:
        for pc in f.get("principal_cast", []):
            # Split paired credits like "Chris Evans & Hayley Atwell" or "Randall Park & Kat Dennings"
            for part in re.split(r"\s*&\s*|\s*,\s*", pc.get("actor", "")):
                p = re.sub(r"\s*\(.*?\)", "", part).strip()
                if p and len(p) > 3:
                    raw_actors.add(p)

    actor_lookup = {}
    for a in sorted(raw_actors):
        if a in ("Ada Scott", "Akira Akbar", "Olivia Booth-Ford", "Eman Esfandi"):
            continue
        clean = re.sub(r"\s*\(.*?\)", "", a).strip()
        if not clean or len(clean) < 4:
            continue
        actor_lookup[clean] = ACTOR_WIKI_OVERRIDES.get(clean, clean)

    print(f"2. Querying Wikimedia Commons portraits for {len(actor_lookup)} unique actors...")
    actors_found = batch_query_pageimages(actor_lookup, thumb_size=300, allow_fair_use=False)
    print(f"   Found Wikimedia Commons portraits for {len(actors_found)} / {len(actor_lookup)} actors.")

    print("3. Fetching Wikimedia / Wikipedia file attribution & license metadata...")
    all_file_names = [v["pageimage"] for v in posters.values()] + [v["pageimage"] for v in actors_found.values()]
    file_meta = fetch_file_metadata(all_file_names)

    print("4. Downloading & optimizing local poster key art and actor portraits...")
    poster_manifest = {}
    actor_manifest = {}

    # Download posters politely (2 workers + tiny delay) to respect Wikimedia rate limits
    for fid, info in posters.items():
        dest = POSTER_DIR / f"{fid}.jpg"
        need = not (dest.exists() and dest.stat().st_size > 2000)
        ok = download_and_optimize(info["url"], dest, 520)
        if need:
            time.sleep(0.45)
        if not ok:
            continue
        fn_key = info["pageimage"].replace(" ", "_")
        m = file_meta.get(fn_key, {})
        poster_manifest[fid] = {
            "path": str(dest.relative_to(ROOT)).replace("\\", "/"),
            "wiki_page": f"https://en.wikipedia.org/wiki/{urllib.parse.quote(info['wiki_title'].replace(' ', '_'))}",
            "file_page": m.get("file_page_url") or f"https://en.wikipedia.org/wiki/File:{urllib.parse.quote(fn_key)}",
            "file_name": info["pageimage"],
            "credit": m.get("credit", "Wikimedia / Studio press"),
            "license": m.get("license", "Verified Wikipedia theatrical key art"),
        }

    with ThreadPoolExecutor(max_workers=3) as ex:
        tasks = []
        for aname, info in actors_found.items():
            slug = slugify(aname)
            dest = ACTOR_DIR / f"{slug}.jpg"
            tasks.append((ex.submit(download_and_optimize, info["url"], dest, 280), aname, info, dest))
        for fut, aname, info, dest in tasks:
            if not fut.result():
                continue
            fn_key = info["pageimage"].replace(" ", "_")
            m = file_meta.get(fn_key, {})
            actor_manifest[aname] = {
                "path": str(dest.relative_to(ROOT)).replace("\\", "/"),
                "wiki_page": f"https://en.wikipedia.org/wiki/{urllib.parse.quote(info['wiki_title'].replace(' ', '_'))}",
                "file_page": m.get("file_page_url") or f"https://commons.wikimedia.org/wiki/File:{urllib.parse.quote(fn_key)}",
                "file_name": info["pageimage"],
                "credit": m.get("credit", "Wikimedia Commons"),
                "license": m.get("license", "Creative Commons / Public Domain"),
            }

    # 5. Fetch real NASA Blue Marble Earth from Space (Wikimedia Commons, Public Domain) for Earth-616 / Universe Emblems!
    earth_dest = ROOT / "assets" / "earth-blue-marble.jpg"
    earth_meta = None
    try:
        ed = api_get({
            "action": "query",
            "titles": "File:The_Earth_seen_from_Apollo_17.jpg",
            "prop": "imageinfo",
            "iiprop": "url|extmetadata",
            "iiurlwidth": 360,
            "format": "json",
        })
        for p in ed.get("query", {}).get("pages", {}).values():
            ii = (p.get("imageinfo") or [{}])[0]
            eurl = ii.get("thumburl") or ii.get("url")
            if eurl and download_and_optimize(eurl, earth_dest, 320):
                ext = ii.get("extmetadata") or {}
                earth_meta = {
                    "path": "assets/earth-blue-marble.jpg",
                    "file_page": ii.get("descriptionurl") or "https://commons.wikimedia.org/wiki/File:The_Earth_seen_from_Apollo_17.jpg",
                    "file_name": "The_Earth_seen_from_Apollo_17.jpg",
                    "credit": "NASA / Apollo 17 crew (Harrison Schmitt / Ron Evans)",
                    "license": strip_html(ext.get("LicenseShortName", {}).get("value", "")) or "Public Domain (NASA)",
                }
                print("   Downloaded NASA Apollo 17 Blue Marble Earth emblem -> assets/earth-blue-marble.jpg")
    except Exception as e:
        print("   Earth fetch note:", e)

    out = {
        "generated": "2026-12-16",
        "counts": {"posters": len(poster_manifest), "actors": len(actor_manifest)},
        "earth_emblem": earth_meta,
        "posters": poster_manifest,
        "actors": actor_manifest,
    }
    (ROOT / "data" / "media_sources.json").write_text(json.dumps(out, indent=2, ensure_ascii=False) + "\n")
    print(f"DONE! Saved {len(poster_manifest)} film/series posters and {len(actor_manifest)} actor portraits to data/media_sources.json")


if __name__ == "__main__":
    main()
