#!/usr/bin/env python3
"""
Expands The Convergence character encyclopedia from 110 -> 185 rich character dossiers
(including Darcy Lewis, Frigga, Odin, Surtur, Hela, Heimdall, Jane Foster, Korg, Grandmaster,
Gorr, Erik Selvig, Phil Coulson, Maria Hill, Happy Hogan, Howard Stark, Guardians, Wakanda,
Spider-Man villains & Spider-Verse, X-Men, Eternals, VisionQuest AIs & Supernatural heroes),
fetches 23 missing Wikimedia Commons actor portraits + verified Wikipedia in-character stills
politely (batched API metadata + paced downloads), and updates data/media_sources.json.
"""
import html
import json
import re
import subprocess
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
KB_PATH = ROOT / "data" / "marvel_multiverse_knowledge_base.json"
MS_PATH = ROOT / "data" / "media_sources.json"
ACTOR_DIR = ROOT / "assets" / "actors"
CHAR_DIR = ROOT / "assets" / "characters"
ACTOR_DIR.mkdir(parents=True, exist_ok=True)
CHAR_DIR.mkdir(parents=True, exist_ok=True)

UA = "TheConvergenceArchive/1.0 (Educational fan multiverse guide; https://github.com/amankauroo/the_convergence)"

# --- 75 Rich Canonical Character Dossiers ---
NEW_CHARACTERS = [
    # === A. ASGARD, THOR & NINE REALMS (14) ===
    {
        "id": "darcy-lewis",
        "name": "Darcy Lewis",
        "aliases": ["Dr. Darcy Lewis", "Astrophysicist"],
        "actors": [{"actor": "Kat Dennings", "films": ["Thor", "Thor: The Dark World", "WandaVision", "Thor: Love and Thunder"]}],
        "first_appearance": "Thor",
        "role": "Witty political-science intern turned PhD astrophysicist who aids Jane Foster in New Mexico and London before decoding Wanda Maximoff's Westview Hex broadcast for S.W.O.R.D.",
        "abilities": "Astrophysics PhD, Cosmic Microwave Background Radiation (CMBR) analysis, signal decryption, tactical resourcefulness.",
        "arc": [
            "Discovers Thor in Puente Antiguo alongside Jane Foster and Erik Selvig, famously dubbing Mjolnir 'Mew-Mew' (Thor).",
            "Helps align the Convergence gravitational anomalies during Malekith's London attack (Thor: The Dark World).",
            "Decodes the Westview Hex sitcom broadcast, exposes S.W.O.R.D. Director Hayward's Project Cataract, and supports Jane Foster during her final battle (WandaVision, Love and Thunder)."
        ],
        "relationships": [
            {"with": "Jane Foster", "kind": "best friend & colleague", "effect": "Stays by Jane's side from Puente Antiguo through her battle with cancer."},
            {"with": "Jimmy Woo & Monica Rambeau", "kind": "Westview allies", "effect": "Forms the investigative trio that unravels the Hex anomaly."}
        ],
        "status": "Active on Earth-616 as a leading astrophysicist.",
        "doomsday": "A prime Earth-616 scientific expert on multiversal/reality anomalies; not yet announced for the Doomsday cast.",
        "faction": "Asgard & Nine Realms",
        "in_doomsday": False,
        "home_universe": "Earth-616 (MCU)",
        "power_tier": "Peak Hero / Tactician",
        "signature_moment": "Tunes into the Westview Hex broadcast through cosmic microwave background radiation.",
        "key_gear": "Astrophysics sensor array & taser"
    },
    {
        "id": "odin",
        "name": "Odin Borson",
        "aliases": ["Allfather", "King of Asgard", "Thor's Father"],
        "actors": [{"actor": "Anthony Hopkins", "films": ["Thor", "Thor: The Dark World", "Thor: Ragnarok"]}],
        "first_appearance": "Thor",
        "role": "Thor's father, adoptive father of Loki, and ancient Allfather of Asgard who forged the Nine Realms' peace after conquering them alongside Hela and imprisoning her to seal away his bloody past.",
        "abilities": "Odinforce cosmic manipulation, immortality, enchantment casting (Mjolnir's worthiness spell), immense Asgardian strength, strategic mastery.",
        "arc": [
            "Banishes an arrogant Thor to Earth and enchants Mjolnir so only the worthy may lift it, while revealing Loki's Frost Giant heritage (Thor).",
            "Mourns Frigga's death during Malekith's raid before Loki secretly usurps his throne and exiles him to Earth (Thor: The Dark World).",
            "Reconciles peacefully with Thor and Loki in Norway before passing into Valhalla—breaking the seal holding back Hela and setting Ragnarok in motion (Thor: Ragnarok)."
        ],
        "relationships": [
            {"with": "Thor Odinson", "kind": "son", "effect": "Teaches Thor that Asgard is a people, not a place, and that Mjolnir only focused his own power."},
            {"with": "Frigga", "kind": "wife", "effect": "His beloved Queen whose wisdom tempered his imperial rule."},
            {"with": "Loki & Hela", "kind": "adoptive son / firstborn daughter", "effect": "His secrets about both children reshape Asgard's destiny."}
        ],
        "status": "Deceased in Norway (2017); passed peacefully into the cosmos ahead of Ragnarok.",
        "doomsday": "His legacy defines both Thor's warrior oath and God Loki's transformation at the heart of Yggdrasil.",
        "faction": "Asgard & Nine Realms",
        "in_doomsday": False,
        "home_universe": "Earth-616 (MCU)",
        "power_tier": "Omega / Cosmic",
        "signature_moment": "Reminds Thor in a vision: 'Are you Thor, the God of Hammers?'",
        "key_gear": "Gungnir (Allfather's Spear)"
    },
    {
        "id": "frigga",
        "name": "Frigga",
        "aliases": ["Queen of Asgard", "All-Mother", "Thor's Mother"],
        "actors": [{"actor": "Rene Russo", "films": ["Thor", "Thor: The Dark World", "Avengers: Endgame"]}],
        "first_appearance": "Thor",
        "role": "Thor's mother, adoptive mother of Loki, and wise Queen of Asgard—raised by witches and master of illusion magic who mentored Loki in sorcery and gave her life defending Jane Foster.",
        "abilities": "Asgardian sorcery, astral/holographic illusions, prophetic intuition, skilled swordsmanship.",
        "arc": [
            "Guards Odin during the Odinsleep and fiercely defends him against Frost Giant assassins (Thor).",
            "Protects Jane Foster from Malekith and Kurse during the Dark Elf raid on Asgard, sacrificing her life with dignity (Thor: The Dark World).",
            "Immediately recognizes a grief-stricken future Thor during the 2013 time heist and restores his belief in himself before he summons Mjolnir (Avengers: Endgame)."
        ],
        "relationships": [
            {"with": "Thor Odinson", "kind": "son", "effect": "Her Endgame conversation pulls Thor back from five years of depression."},
            {"with": "Loki", "kind": "adoptive son", "effect": "Taught Loki all his illusion magic; her death shattered his façade."},
            {"with": "Odin Borson", "kind": "husband", "effect": "Co-ruler and moral compass of Asgard."}
        ],
        "status": "Deceased (killed by Kurse during the Dark Elf assault on Asgard in 2013).",
        "doomsday": "Her timeless counsel ('Everyone fails at who they're supposed to be') remains central to Thor's and Loki's arcs.",
        "faction": "Asgard & Nine Realms",
        "in_doomsday": False,
        "home_universe": "Earth-616 (MCU)",
        "power_tier": "Alpha / Superhuman",
        "signature_moment": "Tells time-traveling Thor in 2013: 'The measure of a person, of a hero, is how well they succeed at being who they are.'",
        "key_gear": "Asgardian sorcery & blade"
    },
    {
        "id": "surtur",
        "name": "Surtur",
        "aliases": ["Fire Demon of Muspelheim", "Bringer of Ragnarok"],
        "actors": [
            {"actor": "Clancy Brown", "films": ["Thor: Ragnarok (voice)"]},
            {"actor": "Taika Waititi", "films": ["Thor: Ragnarok (motion capture)"]}
        ],
        "first_appearance": "Thor: Ragnarok",
        "role": "Colossal Fire Demon lord of Muspelheim prophesied to unite his crown with the Eternal Flame and unleash Ragnarok—the fiery destruction of Asgard.",
        "abilities": "Mountain-sized cosmic stature when united with the Eternal Flame, planetary-level hellfire generation, Twilight Sword capable of cleaving Asgard apart.",
        "arc": [
            "Mocks a chained Thor in Muspelheim and reveals the prophecy of Ragnarok before Thor shatters his form and locks his crown in Odin's Vault (Thor: Ragnarok).",
            "Deliberately resurrected by Loki at Thor's command using the Eternal Flame inside Asgard's vault, growing as tall as a mountain.",
            "Slaughters Hela's forces, overwhelms the Goddess of Death, and plunges the Twilight Sword into Asgard's core—fulfilling Ragnarok while Asgard's people escape aboard the Statesman."
        ],
        "relationships": [
            {"with": "Thor & Loki", "kind": "prophetic adversary / catalyst", "effect": "Thor realizes Ragnarok isn't meant to be stopped—it must be unleashed to defeat Hela."},
            {"with": "Hela", "kind": "nemesis", "effect": "Destroys Asgard to strip Hela of the source of her power."}
        ],
        "status": "Destroyed alongside physical Asgard during Ragnarok (2017).",
        "doomsday": "His destruction of Asgard forced the Asgardian diaspora to Earth (New Asgard) and put Thor's refugees directly in Thanos's path.",
        "faction": "Asgard & Nine Realms",
        "in_doomsday": False,
        "home_universe": "Earth-616 (MCU)",
        "power_tier": "Omega / Cosmic",
        "signature_moment": "Rises from Asgard's palace roaring 'Tremble before me, Asgard! I am your reckoning!' and drives the Twilight Sword through the realm.",
        "key_gear": "Crown of Surtur & Twilight Sword"
    },
    {
        "id": "jane-foster",
        "name": "Jane Foster",
        "aliases": ["Mighty Thor", "Dr. Jane Foster"],
        "actors": [{"actor": "Natalie Portman", "films": ["Thor", "Thor: The Dark World", "Avengers: Endgame", "Thor: Love and Thunder"]}],
        "first_appearance": "Thor",
        "role": "Brilliant astrophysicist who uncovered the Einstein-Rosen bridge to Asgard, survived bonding with the Reality Stone (Aether), and wielded the reforged Mjolnir as the Mighty Thor.",
        "abilities": "Astrophysics genius; as Mighty Thor: thunder & lightning mastery, shattered-Mjolnir shard combat, flight, Asgardian strength.",
        "arc": [
            "Finds banished Thor in New Mexico and proves interdimensional wormholes connect the Nine Realms (Thor).",
            "Accidentally absorbs the Aether (Reality Stone) during the 2013 Convergence and helps Thor defeat Malekith in Greenwich (Thor: The Dark World).",
            "Diagnosed with stage-4 cancer, is called by the shattered pieces of Mjolnir in New Asgard and sacrifices her mortal strength to help Thor destroy Gorr's Necrosword—earning entry into Valhalla (Thor: Love and Thunder)."
        ],
        "relationships": [
            {"with": "Thor Odinson", "kind": "great love", "effect": "Inspires Thor's heroism across a decade; Thor's accidental enchantment on Mjolnir kept her fighting as Mighty Thor."},
            {"with": "Darcy Lewis & Erik Selvig", "kind": "research family", "effect": "Her closest Earth colleagues."}
        ],
        "status": "Deceased in mortal form (2025); welcomed into Valhalla by Heimdall.",
        "doomsday": "Resides in Valhalla, leaving an open mythic thread should Asgard's afterlife intersect Secret Wars.",
        "faction": "Asgard & Nine Realms",
        "in_doomsday": False,
        "home_universe": "Earth-616 (MCU)",
        "power_tier": "Alpha / Superhuman",
        "signature_moment": "Shatters Mjolnir mid-air into lightning-charged fragments to obliterate All-Black the Necrosword.",
        "key_gear": "Reforged Mjolnir"
    },
    {
        "id": "heimdall",
        "name": "Heimdall",
        "aliases": ["Gatekeeper of the Bifrost", "The All-Seeing"],
        "actors": [{"actor": "Idris Elba", "films": ["Thor", "Thor: The Dark World", "Avengers: Age of Ultron", "Thor: Ragnarok", "Avengers: Infinity War", "Thor: Love and Thunder"]}],
        "first_appearance": "Thor",
        "role": "All-seeing, all-hearing guardian of Asgard's Bifrost Bridge who protected the Nine Realms for millennia and saved Bruce Banner with his final breath.",
        "abilities": "Cosmic clairvoyance across trillions of souls, master swordsman, Bifrost dark-magic channeling, Asgardian durability.",
        "arc": [
            "Defies King Loki's orders to send the Warriors Three and Sif to rescue Thor from New Mexico (Thor).",
            "Leads the underground Asgardian resistance hiding citizens from Hela's massacre until Thor returns (Thor: Ragnarok).",
            "Channels dark magic with his dying strength aboard the Statesman to beam Hulk to Earth to warn Doctor Strange about Thanos—and later welcomes Jane Foster into Valhalla (Infinity War, Love and Thunder)."
        ],
        "relationships": [
            {"with": "Thor Odinson", "kind": "sworn brother & ally", "effect": "His murder by Thanos fuels Thor's quest for Stormbreaker."},
            {"with": "Axl Heimdallson", "kind": "son", "effect": "Inherits Heimdall's cosmic sight in New Asgard."}
        ],
        "status": "Deceased (slain by Thanos in 2018); resides in Valhalla.",
        "doomsday": "His sacrifice delivered the warning that rallied Earth-616 against Thanos.",
        "faction": "Asgard & Nine Realms",
        "in_doomsday": False,
        "home_universe": "Earth-616 (MCU)",
        "power_tier": "Alpha / Superhuman",
        "signature_moment": "Whispers 'Allfathers, let the dark magic flow through me one last time' to send Hulk to Earth.",
        "key_gear": "Hofund (Bifrost Sword)"
    },
    {
        "id": "hela",
        "name": "Hela Odinsdottir",
        "aliases": ["Goddess of Death", "Executioner of Asgard"],
        "actors": [{"actor": "Cate Blanchett", "films": ["Thor: Ragnarok", "What If...?"]}],
        "first_appearance": "Thor: Ragnarok",
        "role": "Odin's exiled firstborn daughter, original wielder of Mjolnir, and Goddess of Death whose release upon Odin's passing triggered the fall of Asgard.",
        "abilities": "Necrosword manifestation (endless obsidian blades), Mjolnir-shattering strength, necromancy via the Eternal Flame, near-invulnerability while Asgard stands.",
        "arc": [
            "Conquered the Nine Realms alongside Odin until her bloodlust led him to imprison her in Hel and erase her from Asgard's murals.",
            "Breaks free the instant Odin dies, crushes Mjolnir with one hand, conquers Asgard, and raises her undead Berserker army plus giant wolf Fenris (Thor: Ragnarok).",
            "Takes Thor's right eye before Thor unleashes Surtur to obliterate Asgard—severing Hela's power source and seemingly destroying her in the blast."
        ],
        "relationships": [
            {"with": "Odin Borson", "kind": "father & jailer", "effect": "Exposed the imperial conquest buried beneath Asgard's golden myths."},
            {"with": "Thor & Loki", "kind": "younger brothers", "effect": "Forced Thor to unlock his true innate thunder power."}
        ],
        "status": "Presumed destroyed with Asgard (2017); heroic variant exists in What If...?",
        "doomsday": "Not listed for Doomsday; her destruction of Mjolnir permanently changed Thor's arsenal.",
        "faction": "Asgard & Nine Realms",
        "in_doomsday": False,
        "home_universe": "Earth-616 (MCU)",
        "power_tier": "Omega / Cosmic",
        "signature_moment": "Catches Mjolnir mid-flight and shatters it into glowing shards.",
        "key_gear": "Nightsword / Necroswords & Crown of Hel"
    },
    {
        "id": "gorr",
        "name": "Gorr the God Butcher",
        "aliases": ["The God Butcher"],
        "actors": [{"actor": "Christian Bale", "films": ["Thor: Love and Thunder"]}],
        "first_appearance": "Thor: Love and Thunder",
        "role": "Grieving desert devotee betrayed by his cruel god Rapu and corrupted by All-Black the Necrosword into swearing the extinction of every deity in the cosmos.",
        "abilities": "Necrosword shadow-monster conjuring, shadow-realm teleportation, god-slaying durability and speed.",
        "arc": [
            "Loses his daughter Love to starvation and slays his mocking god after All-Black the Necrosword chooses him.",
            "Hunts gods across the galaxy and kidnaps New Asgard's children to lure Thor's Stormbreaker—the key to Eternity's altar (Thor: Love and Thunder).",
            "Reaches Eternity first, but—moved by Thor choosing love over vengeance—uses his single wish to resurrect his daughter Love and entrusts her to Thor before dying."
        ],
        "relationships": [
            {"with": "Love", "kind": "daughter", "effect": "His final wish brings Love back to life, giving Thor an adopted daughter."},
            {"with": "Thor Odinson", "kind": "adversary", "effect": "Forces Thor to reclaim compassion instead of cold battle."}
        ],
        "status": "Deceased at the Gates of Eternity (2025).",
        "doomsday": "Left his cosmically reborn daughter Love under Thor's protection heading into Avengers: Doomsday.",
        "faction": "Asgard & Nine Realms",
        "in_doomsday": False,
        "home_universe": "Earth-616 (MCU)",
        "power_tier": "Omega / Cosmic",
        "signature_moment": "Chooses love over vengeance at Eternity's altar, wishing his daughter back to life.",
        "key_gear": "All-Black the Necrosword"
    },
    {
        "id": "grandmaster",
        "name": "Grandmaster (En Dwi Gast)",
        "aliases": ["Ruler of Sakaar", "Elder of the Universe"],
        "actors": [{"actor": "Jeff Goldblum", "films": ["Guardians of the Galaxy Vol. 2 (credits)", "Thor: Ragnarok"]}],
        "first_appearance": "Thor: Ragnarok",
        "role": "Hedonistic, ageless ruler of the trash-planet Sakaar—surrounded by cosmic wormholes—who stages gladiatorial games starring Hulk and Thor.",
        "abilities": "Cosmic longevity, Melt Stick disintegration technology, planetary surveillance & obedience-disk arsenal.",
        "arc": [
            "Rules Sakaar's Contest of Champions with Hulk as his reigning undefeated star.",
            "Captures Thor and pits him against Hulk in the arena before Loki, Valkyrie, and Korg spark a prisoner revolution (Thor: Ragnarok).",
            "Survives the collapse of his regime by declaring the Sakaaran uprising a 'tie'."
        ],
        "relationships": [
            {"with": "Thor & Hulk", "kind": "captives / gladiators", "effect": "His arena reunited Thor and Hulk and led Thor to Valkyrie."},
            {"with": "Topaz & Valkyrie", "kind": "enforcers", "effect": "Valkyrie's defection toppled his rule."}
        ],
        "status": "Alive on Sakaar.",
        "doomsday": "Sakaar's unstable wormhole ring remains one of the MCU's prime cosmic crossroads.",
        "faction": "Asgard & Nine Realms",
        "in_doomsday": False,
        "home_universe": "Earth-616 (MCU)",
        "power_tier": "Peak Hero / Tactician",
        "signature_moment": "Declares the Sakaaran revolution 'a tie' after his starship crashes.",
        "key_gear": "Melt Stick & Sakaaran Obedience Disks"
    },
    {
        "id": "korg",
        "name": "Korg",
        "aliases": ["Kronan Gladiator", "Revolutionary"],
        "actors": [{"actor": "Taika Waititi", "films": ["Thor: Ragnarok", "Avengers: Endgame", "Thor: Love and Thunder"]}],
        "first_appearance": "Thor: Ragnarok",
        "role": "Polite, rock-skinned Kronan warrior from Sakaar who becomes Thor's fiercely loyal best friend, roommate in New Asgard, and chronicler of Thor's legends.",
        "abilities": "Perishable-rock physiology (survives even as just a talking face), superhuman strength, Sakaaran blasters.",
        "arc": [
            "Befriends Thor in the Grandmaster's gladiator prison and leads the Sakaaran uprising alongside Miek (Thor: Ragnarok).",
            "Survives Thanos's attack, settles in New Asgard playing Fortnite with Thor, and fights in the Battle of Earth (Avengers: Endgame).",
            "Travels with Thor and Jane to Omnipotence City and the Shadow Realm before starting a family with Dwayne (Thor: Love and Thunder)."
        ],
        "relationships": [
            {"with": "Thor Odinson", "kind": "best friend", "effect": "Stays loyally beside Thor through both exile and victory."},
            {"with": "Miek", "kind": "comrade", "effect": "Inseparable partner since the Sakaar arena."}
        ],
        "status": "Active in New Asgard with his partner Dwayne and child.",
        "doomsday": "Part of New Asgard's community under King Valkyrie.",
        "faction": "Asgard & Nine Realms",
        "in_doomsday": False,
        "home_universe": "Earth-616 (MCU)",
        "power_tier": "Alpha / Superhuman",
        "signature_moment": "Explains his failed Sakaar revolution: 'I didn't print enough pamphlets.'",
        "key_gear": "Kronan rock body & Sakaaran plasma rifle"
    },
    {
        "id": "erik-selvig",
        "name": "Erik Selvig",
        "aliases": ["Dr. Erik Selvig"],
        "actors": [{"actor": "Stellan Skarsgård", "films": ["Thor", "The Avengers", "Thor: The Dark World", "Avengers: Age of Ultron", "Thor: Love and Thunder"]}],
        "first_appearance": "Thor",
        "role": "Veteran Scandinavian astrophysicist and mentor to Jane Foster and Darcy Lewis who studied the Tesseract, built the Chitauri portal under Loki's mind control, and mapped the Nine Realms Convergence.",
        "abilities": "Theoretical astrophysics, Tesseract & Bifrost engineering, gravitational stabilization devices.",
        "arc": [
            "Helps Jane Foster and Darcy investigate the Bifrost anomaly in New Mexico and is recruited by Nick Fury to study the Tesseract (Thor).",
            "Brainwashed by Loki's Scepter to open the Manhattan portal—yet subconsciously builds a safety override allowing Black Widow to close it (The Avengers).",
            "Designs gravitational stabilizers to defeat Malekith during the Convergence and guides Thor to the Water of Sight to foresee the Infinity Stones (The Dark World, Age of Ultron)."
        ],
        "relationships": [
            {"with": "Jane Foster & Darcy Lewis", "kind": "mentor", "effect": "Guided Jane's breakthrough wormhole research and checked on her diagnosis."},
            {"with": "Thor Odinson", "kind": "ally", "effect": "Helped Thor decode his Infinity Stone vision."}
        ],
        "status": "Active on Earth-616.",
        "doomsday": "One of the earliest Earth scientists to chart the Nine Realms Convergence.",
        "faction": "Asgard & Nine Realms",
        "in_doomsday": False,
        "home_universe": "Earth-616 (MCU)",
        "power_tier": "Peak Hero / Tactician",
        "signature_moment": "Subconsciously builds a fail-safe into Loki's Tesseract portal so the Avengers can shut it down.",
        "key_gear": "Gravitational convergence stabilizers"
    },
    {
        "id": "lady-sif",
        "name": "Lady Sif",
        "aliases": ["Sif of Asgard"],
        "actors": [{"actor": "Jaimie Alexander", "films": ["Thor", "Thor: The Dark World", "Loki", "Thor: Love and Thunder"]}],
        "first_appearance": "Thor",
        "role": "Fierce Asgardian shieldmaiden, childhood friend of Thor, and one of the few classic Asgardian warriors to survive Hela's massacre.",
        "abilities": "Master swordswoman & tactician, Asgardian strength, speed, and longevity.",
        "arc": [
            "Defies Loki's throne to rescue Thor from the Destroyer in New Mexico and safeguards the Aether by delivering it to the Collector (Thor, The Dark World).",
            "Appears inside a TVA time-loop memory punishing Loki for cutting her hair (Loki).",
            "Loses her left arm fighting Gorr the God Butcher, survives to relocate to New Asgard, and trains young Asgardian warriors alongside Valkyrie (Thor: Love and Thunder)."
        ],
        "relationships": [
            {"with": "Thor Odinson", "kind": "lifelong comrade", "effect": "One of Thor's oldest surviving friends from Old Asgard."},
            {"with": "Valkyrie", "kind": "fellow commander", "effect": "Co-trains New Asgard's next generation of defenders."}
        ],
        "status": "Active in New Asgard as warrior instructor.",
        "doomsday": "Defends New Asgard on Earth-616.",
        "faction": "Asgard & Nine Realms",
        "in_doomsday": False,
        "home_universe": "Earth-616 (MCU)",
        "power_tier": "Alpha / Superhuman",
        "signature_moment": "Stands beside Valkyrie training New Asgard's youth even after losing her arm to Gorr.",
        "key_gear": "Asgardian double-edged sword & shield"
    },
    {
        "id": "skurge",
        "name": "Skurge",
        "aliases": ["The Executioner"],
        "actors": [{"actor": "Karl Urban", "films": ["Thor: Ragnarok"]}],
        "first_appearance": "Thor: Ragnarok",
        "role": "Ambitious Asgardian Bifrost guard who reluctantly becomes Hela's Executioner to survive before finding redemption holding back her undead army so Asgard's people can escape.",
        "abilities": "Asgardian durability and strength, dual M16 assault rifles ('Des and Troy'), Uru battle axe.",
        "arc": [
            "Guards the Bifrost after Heimdall's exile and collects Midgardian souvenirs from Tex-Ass.",
            "Submits to Hela out of fear and serves as her Executioner, growing horrified as she slaughters Asgardians (Thor: Ragnarok).",
            "Turns on Hela aboard the Statesman, leaping onto the Bifrost with 'Des and Troy' to hold off her Berserkers until Hela impales him—dying an Asgardian hero."
        ],
        "relationships": [
            {"with": "Hela", "kind": "reluctant servant turned rebel", "effect": "Defies Hela's terror at the final moment so the refugees escape."}
        ],
        "status": "Deceased on the Bifrost during Ragnarok (2017).",
        "doomsday": "His final stand saved the Asgardian refugees aboard the Statesman.",
        "faction": "Asgard & Nine Realms",
        "in_doomsday": False,
        "home_universe": "Earth-616 (MCU)",
        "power_tier": "Alpha / Superhuman",
        "signature_moment": "Leaps onto the Bifrost roaring 'For Asgard!' firing Des and Troy to buy time for the refugee ship.",
        "key_gear": "Des & Troy (dual M16s) and Executioner's Axe"
    },
    {
        "id": "malekith",
        "name": "Malekith the Accursed",
        "aliases": ["Lord of the Dark Elves"],
        "actors": [{"actor": "Christopher Eccleston", "films": ["Thor: The Dark World"]}],
        "first_appearance": "Thor: The Dark World",
        "role": "Ancient Dark Elf ruler of Svartalfheim who sought to use the Aether (Reality Stone) during the Nine Realms Convergence to return the universe to primordial darkness.",
        "abilities": "Dark Elf physiology, reality-warping crimson energy when bonded with the Aether, black-hole grenades.",
        "arc": [
            "Defeated 5,000 years ago by Thor's grandfather Bor and enters millennia of hibernation.",
            "Awakens when Jane Foster discovers the Aether, raids Asgard (costing Frigga her life), and extracts the Reality Stone (Thor: The Dark World).",
            "Teleports across realms battling Thor in Greenwich before Erik Selvig's stabilizers send his own collapsing Dark Elf flagship crashing onto him."
        ],
        "relationships": [
            {"with": "Thor & Frigga", "kind": "nemesis", "effect": "His raid killed Frigga and forged Thor and Loki's first fragile truce."}
        ],
        "status": "Deceased on Svartalfheim (2013).",
        "doomsday": "Introduced the Reality Stone (Aether) and the Nine Realms Convergence mechanic.",
        "faction": "Asgard & Nine Realms",
        "in_doomsday": False,
        "home_universe": "Earth-616 (MCU)",
        "power_tier": "Alpha / Superhuman",
        "signature_moment": "Unleashes the Reality Stone across Greenwich as the Nine Realms align.",
        "key_gear": "The Aether (Reality Stone) & Black Hole Grenades"
    },

    # === B. AVENGERS, S.H.I.E.L.D., STARK & VISIONQUEST AI CIRCLE (15) ===
    {
        "id": "phil-coulson",
        "name": "Phil Coulson",
        "aliases": ["Agent Coulson", "Son of Coul"],
        "actors": [{"actor": "Clark Gregg", "films": ["Iron Man", "Iron Man 2", "Thor", "The Avengers", "Captain Marvel"]}],
        "first_appearance": "Iron Man",
        "role": "Dedicated S.H.I.E.L.D. agent, Nick Fury's right-hand recruiter, and Captain America superfan whose murder by Loki aboard the Helicarrier gave the original Avengers the push they needed to unite.",
        "abilities": "Espionage, field leadership, S.H.I.E.L.D. tactical command, Destroyer-tech prototype weaponry.",
        "arc": [
            "Recruits Nick Fury's first generation of heroes across Iron Man, Thor, and Captain Marvel (1995).",
            "Monitors Mjolnir in New Mexico and earns Thor's respect as 'Son of Coul' (Thor).",
            "Stands up to Loki with a Destroyer prototype gun aboard the Helicarrier; his death unites the six Avengers to defend New York (The Avengers)."
        ],
        "relationships": [
            {"with": "Nick Fury", "kind": "trusted lieutenant", "effect": "Fury called Coulson 'one good eye' and used his vintage Captain America cards to rally the team."},
            {"with": "The Avengers", "kind": "catalyst", "effect": "His sacrifice turned bickering legends into a team."}
        ],
        "status": "Killed in action aboard the Helicarrier in MCU film continuity (2012; resurrected in Agents of S.H.I.E.L.D.).",
        "doomsday": "Foundational heart of the original Avengers Initiative.",
        "faction": "Avengers / 616",
        "in_doomsday": False,
        "home_universe": "Earth-616 (MCU)",
        "power_tier": "Peak Hero / Tactician",
        "signature_moment": "Faces Loki alone and says 'You're going to lose. It's in your nature.'",
        "key_gear": "Destroyer-tech Phase 2 Prototype Gun"
    },
    {
        "id": "maria-hill",
        "name": "Maria Hill",
        "aliases": ["Deputy Director Hill"],
        "actors": [{"actor": "Cobie Smulders", "films": ["The Avengers", "Captain America: The Winter Soldier", "Avengers: Age of Ultron", "Avengers: Infinity War", "Avengers: Endgame", "Spider-Man: Far From Home", "Secret Invasion"]}],
        "first_appearance": "The Avengers",
        "role": "No-nonsense Deputy Director of S.H.I.E.L.D. and Nick Fury's closest field partner across the Chitauri invasion, Hydra's coup, Sokovia, and the Skrull insurgency.",
        "abilities": "Tactical command, espionage, marksmanship, Helicarrier operations.",
        "arc": [
            "Coordinates Helicarrier defense during the Battle of New York and helps Captain America and Black Widow dismantle Hydra's Project Insight (The Avengers, Winter Soldier).",
            "Supports the Avengers during Sokovia, gets snapped alongside Fury in Infinity War, and returns for Tony Stark's funeral (Age of Ultron, Endgame).",
            "Killed in Moscow by Gravik disguised as Nick Fury during the Skrull uprising (Secret Invasion)."
        ],
        "relationships": [
            {"with": "Nick Fury", "kind": "chief deputy & confidante", "effect": "Her death pushed Fury to confront Gravik personally."}
        ],
        "status": "Deceased (killed by Gravik in Moscow during Secret Invasion).",
        "doomsday": "A pillar of the Avengers' S.H.I.E.L.D. support network across Phases 1–5.",
        "faction": "Avengers / 616",
        "in_doomsday": False,
        "home_universe": "Earth-616 (MCU)",
        "power_tier": "Peak Hero / Tactician",
        "signature_moment": "Rescues Steve, Natasha, and Sam from Hydra's van disguised as a STRIKE guard.",
        "key_gear": "S.H.I.E.L.D. tactical sidearm & comms"
    },
    {
        "id": "happy-hogan",
        "name": "Harold 'Happy' Hogan",
        "aliases": ["Head of Security, Stark Industries"],
        "actors": [{"actor": "Jon Favreau", "films": ["Iron Man", "Iron Man 2", "Iron Man 3", "Spider-Man: Homecoming", "Avengers: Endgame", "Spider-Man: Far From Home", "Spider-Man: No Way Home", "Deadpool & Wolverine"]}],
        "first_appearance": "Iron Man",
        "role": "Tony Stark's former chauffeur, bodyguard, and lifelong friend who becomes Stark Industries' Head of Security and a steadfast guardian for Morgan Stark and Peter Parker.",
        "abilities": "Close-protection security, boxing, Stark aviation & tech logistics.",
        "arc": [
            "Survives an Extremis bombing while investigating Aldrich Killian, motivating Tony to challenge the Mandarin (Iron Man 3).",
            "Oversees Peter Parker's Avengers trial, comforts Morgan Stark with cheeseburgers after Tony's death, and builds a brief bond with Aunt May (Homecoming, Endgame, Far From Home).",
            "Forgets Peter's identity after Strange's spell yet still visits May's grave, and humorously rejects Earth-10005 Wade Wilson's Avengers interview (No Way Home, Deadpool & Wolverine)."
        ],
        "relationships": [
            {"with": "Tony Stark", "kind": "best friend", "effect": "Honors Tony's memory by promising Morgan 'all the cheeseburgers you want'."},
            {"with": "Peter Parker & Aunt May", "kind": "guardian & love interest", "effect": "Remembers knowing May through Spider-Man even after the memory spell."}
        ],
        "status": "Active on Earth-616 at Stark Industries / Avengers Compound.",
        "doomsday": "Still guards Stark legacy technology on Earth-616.",
        "faction": "Avengers / 616",
        "in_doomsday": False,
        "home_universe": "Earth-616 (MCU)",
        "power_tier": "Peak Hero / Tactician",
        "signature_moment": "Softly tells Morgan Stark after Tony's funeral: 'Your dad liked cheeseburgers.'",
        "key_gear": "Stark Jet & portable suit fabricator"
    },
    {
        "id": "howard-stark",
        "name": "Howard Stark",
        "aliases": ["Founder of Stark Industries", "Co-Founder of S.H.I.E.L.D."],
        "actors": [
            {"actor": "John Slattery", "films": ["Iron Man 2", "Ant-Man", "Captain America: Civil War", "Avengers: Endgame"]},
            {"actor": "Dominic Cooper", "films": ["Captain America: The First Avenger"]}
        ],
        "first_appearance": "Captain America: The First Avenger",
        "role": "Visionary WWII engineer, father of Tony Stark, co-founder of S.H.I.E.L.D., and architect of Captain America's vibranium shield and the Arc Reactor's blueprint.",
        "abilities": "Genius-level engineering, metallurgy, aviation design, Super Soldier logistics.",
        "arc": [
            "Assists Project Rebirth, forges Steve Rogers's vibranium shield, and recovers the Tesseract from the Arctic Ocean (The First Avenger).",
            "Hides the blueprint for a new clean-energy element inside the 1974 Stark Expo diorama for Tony to discover decades later (Iron Man 2).",
            "Assassinated alongside Maria Stark by the brainwashed Winter Soldier in 1991—yet receives a tender final farewell from a time-traveling Tony in 1970 (Civil War, Endgame)."
        ],
        "relationships": [
            {"with": "Tony Stark", "kind": "son", "effect": "Tony's 1970 Camp Lehigh talk finally heals his lifelong wound over his father."},
            {"with": "Peggy Carter & Steve Rogers", "kind": "co-founder & ally", "effect": "Built S.H.I.E.L.D. alongside Peggy Carter."}
        ],
        "status": "Deceased (assassinated by Hydra via the Winter Soldier on December 16, 1991).",
        "doomsday": "His inventions—vibranium shielding, Arc Reactor physics, and S.H.I.E.L.D.—still underpin Earth-616.",
        "faction": "Avengers / 616",
        "in_doomsday": False,
        "home_universe": "Earth-616 (MCU)",
        "power_tier": "Peak Hero / Tactician",
        "signature_moment": "Tells 'Howard Potts' (time-traveling Tony) in 1970: 'There's nothing I wouldn't do for him.'",
        "key_gear": "Stark Expo Element Blueprint & Vibranium Metallurgy"
    },
    {
        "id": "obadiah-stane",
        "name": "Obadiah Stane",
        "aliases": ["Iron Monger"],
        "actors": [{"actor": "Jeff Bridges", "films": ["Iron Man"]}],
        "first_appearance": "Iron Man",
        "role": "Tony Stark's longtime business partner and secret double-dealer who hired the Ten Rings to eliminate Tony and built the towering Iron Monger armor to seize Stark Industries.",
        "abilities": "Ruthless corporate strategist; inside Iron Monger: massive armored strength, rotary cannon, missiles, sonic taser.",
        "arc": [
            "Secretly sells Stark Industries weapons under the table to the Ten Rings in Afghanistan.",
            "Rips the arc reactor straight out of Tony's chest to power his giant Iron Monger suit (Iron Man).",
            "Overwhelmed in aerial combat when high-altitude icing disables his suit before Pepper Potts overloads the giant Stark reactor beneath him."
        ],
        "relationships": [
            {"with": "Tony Stark", "kind": "mentor turned betrayer", "effect": "His betrayal forced Tony to own his identity publicly: 'I am Iron Man.'"}
        ],
        "status": "Deceased during the Stark Industries roof duel (2008).",
        "doomsday": "The MCU's very first supervillain, whose fall launched the public Age of Heroes.",
        "faction": "Avengers / 616",
        "in_doomsday": False,
        "home_universe": "Earth-616 (MCU)",
        "power_tier": "Alpha / Superhuman",
        "signature_moment": "Bellows 'Tony Stark was able to build this in a cave! With a box of scraps!'",
        "key_gear": "Iron Monger Armor & Sonic Taser"
    },
    {
        "id": "justin-hammer",
        "name": "Justin Hammer",
        "aliases": ["CEO of Hammer Industries"],
        "actors": [{"actor": "Sam Rockwell", "films": ["Iron Man 2"]}],
        "first_appearance": "Iron Man 2",
        "role": "Fast-talking, vain defense contractor desperate to rival Tony Stark who smuggles Ivan Vanko out of prison to build the Hammer Drones and outfit Rhodey's War Machine armor.",
        "abilities": "Weapons contracting, showmanship, military lobbying, dubious missile design ('The Ex-Wife').",
        "arc": [
            "Attempts to force Congress to seize Iron Man's armor and hires Ivan Vanko to build competing suits (Iron Man 2).",
            "Arms James Rhodes's stolen Mark II suit—creating the first War Machine loadout—before Vanko hijacks his entire Stark Expo drone army.",
            "Arrested and imprisoned at Seagate Penitentiary (reappearing in Marvel One-Shot: All Hail the King)."
        ],
        "relationships": [
            {"with": "Tony Stark", "kind": "obsessive rival", "effect": "His jealousy inadvertently gave Rhodey the War Machine arsenal."}
        ],
        "status": "Imprisoned at Seagate Penitentiary.",
        "doomsday": "Remains a fan-favorite wild card tied to Stark tech proliferation.",
        "faction": "Avengers / 616",
        "in_doomsday": False,
        "home_universe": "Earth-616 (MCU)",
        "power_tier": "Peak Hero / Tactician",
        "signature_moment": "Dances onto the Stark Expo stage unveiling Hammer Drones right before Vanko hijacks them.",
        "key_gear": "Hammer Drones & 'The Ex-Wife' Kinetic Missile"
    },
    {
        "id": "red-skull",
        "name": "Johann Schmidt",
        "aliases": ["Red Skull", "Stonekeeper of Vormir"],
        "actors": [
            {"actor": "Hugo Weaving", "films": ["Captain America: The First Avenger"]},
            {"actor": "Ross Marquand", "films": ["Avengers: Infinity War", "Avengers: Endgame"]}
        ],
        "first_appearance": "Captain America: The First Avenger",
        "role": "Founder of Hydra and Abraham Erskine's first flawed Super Soldier who weaponized the Tesseract during WWII before the Space Stone cursed him to guard the Soul Stone on Vormir for eternity.",
        "abilities": "Enhanced Super Soldier strength & intellect; as Stonekeeper: spectral levitation, cosmic omniscience over Soul Stone seekers.",
        "arc": [
            "Takes an incomplete Super Soldier serum that disfigures his face into a crimson skull and seizes the Tesseract from Tønsberg (The First Avenger).",
            "Grabbing the Tesseract aboard the Valkyrie, is teleported across the cosmos to Vormir as a ghostly curator of the Soul Stone.",
            "Guides both Thanos (2018) and Natasha Romanoff & Clint Barton (2023 time heist) to the Soul Stone's terrible price: 'A soul for a soul' (Infinity War, Endgame)."
        ],
        "relationships": [
            {"with": "Steve Rogers", "kind": "WWII arch-nemesis", "effect": "Steve's sacrifice stopping Schmidt's bomber froze Captain America for 70 years."}
        ],
        "status": "Freed from Vormir's curse once the Soul Stone was claimed (fate unknown).",
        "doomsday": "Directly connected the MCU's WWII origins to the Infinity Stones climax.",
        "faction": "Cosmic & Multiverse",
        "in_doomsday": False,
        "home_universe": "Earth-616 (MCU)",
        "power_tier": "Alpha / Superhuman",
        "signature_moment": "Reveals himself on Vormir: 'I guide others to a treasure I cannot possess.'",
        "key_gear": "Tesseract-powered Hydra weapons (formerly)"
    },
    {
        "id": "arnim-zola",
        "name": "Dr. Arnim Zola",
        "aliases": ["Hydra Chief Scientist", "Zola's Algorithm"],
        "actors": [{"actor": "Toby Jones", "films": ["Captain America: The First Avenger", "Captain America: The Winter Soldier", "What If...?"]}],
        "first_appearance": "Captain America: The First Avenger",
        "role": "Hydra's chief scientist who harnessed Tesseract energy, brainwashed Bucky Barnes into the Winter Soldier, infiltrated S.H.I.E.L.D. via Operation Paperclip, and uploaded his mind into 1970s supercomputers.",
        "abilities": "Bio-engineering, cybernetic mind-uploading, predictive data-mining (Zola's Algorithm).",
        "arc": [
            "Experiments on captured Bucky Barnes and weaponizes Tesseract power for Red Skull (The First Avenger).",
            "Recruited into S.H.I.E.L.D. after WWII, secretly grows Hydra inside S.H.I.E.L.D. for seventy years and digitizes his consciousness onto 200,000 feet of databanks (The Winter Soldier).",
            "Reveals Hydra's Project Insight algorithm to Steve and Natasha right before a Hydra missile destroys his Camp Lehigh bunker."
        ],
        "relationships": [
            {"with": "Bucky Barnes", "kind": "tormentor", "effect": "Engineered Bucky's survival and Winter Soldier conditioning."}
        ],
        "status": "Mainframe destroyed at Camp Lehigh (2014); variants survive across What If...?",
        "doomsday": "His decades-long Hydra infiltration fractured S.H.I.E.L.D. and shaped Bucky and Steve's entire arc.",
        "faction": "Avengers / 616",
        "in_doomsday": False,
        "home_universe": "Earth-616 (MCU)",
        "power_tier": "Peak Hero / Tactician",
        "signature_moment": "Taunts Steve and Natasha from a flickering green CRT monitor: 'Cut off one head, two more shall take its place.'",
        "key_gear": "Zola's Predictive Algorithm & Magnetic Tape Mainframe"
    },
    {
        "id": "abomination",
        "name": "Emil Blonsky",
        "aliases": ["Abomination"],
        "actors": [{"actor": "Tim Roth", "films": ["The Incredible Hulk", "Shang-Chi and the Legend of the Ten Rings", "She-Hulk: Attorney at Law"]}],
        "first_appearance": "The Incredible Hulk",
        "role": "Decorated Royal Marine commando obsessed with surpassing the Hulk who combined Super Soldier serum with Bruce Banner's gamma blood—transforming into the monstrous Abomination before turning wellness guru.",
        "abilities": "Hulk-rivaling gamma strength, protruding skeletal spikes, extreme regeneration, elite military combat training.",
        "arc": [
            "Mutates into the Abomination via Samuel Sterns and rampages through Harlem until Hulk defeats him (The Incredible Hulk).",
            "Spends years in Damage Control custody, sparring secretly with Wong in Macau's Golden Daggers Club (Shang-Chi).",
            "Paroled with Jennifer Walters's legal help, founds the 'Abomaste' wellness retreat, violates parole, and is casually teleported by Wong to live at Kamar-Taj (She-Hulk)."
        ],
        "relationships": [
            {"with": "Bruce Banner & Jennifer Walters", "kind": "former foe / client", "effect": "Jennifer Walters won his parole while Bruce reconciled with him."},
            {"with": "Wong", "kind": "sparring partner & host", "effect": "Wong spirited Blonsky out of prison to Kamar-Taj."}
        ],
        "status": "Active in sanctuary at Kamar-Taj (Earth-616).",
        "doomsday": "A dormant gamma powerhouse living alongside Kamar-Taj's sorcerers.",
        "faction": "Avengers / 616",
        "in_doomsday": False,
        "home_universe": "Earth-616 (MCU)",
        "power_tier": "Alpha / Superhuman",
        "signature_moment": "Steps through Wong's golden sling-ring portal out of prison toward Kamar-Taj.",
        "key_gear": "Gamma-mutated physiology"
    },
    {
        "id": "hank-pym",
        "name": "Dr. Henry 'Hank' Pym",
        "aliases": ["Original Ant-Man", "Creator of Pym Particles"],
        "actors": [{"actor": "Michael Douglas", "films": ["Ant-Man", "Ant-Man and the Wasp", "Avengers: Endgame", "Ant-Man and the Wasp: Quantumania"]}],
        "first_appearance": "Ant-Man",
        "role": "Brilliant, fiercely guarded physicist who invented Pym Particles, served S.H.I.E.L.D. as the original Ant-Man, rescued his wife Janet from the Quantum Realm, and mentored Scott Lang.",
        "abilities": "Subatomic quantum physics genius, Pym Particle synthesis, cybernetic insect-communication technology.",
        "arc": [
            "Recruits ex-con Scott Lang to steal the Yellowjacket suit and pass on the Ant-Man mantle (Ant-Man).",
            "Builds the Quantum Tunnel to rescue Janet van Dyne after 30 years—inadvertently providing the time-travel gateway the Avengers later use to undo Thanos's Snap (Ant-Man and the Wasp, Endgame).",
            "Commands a hyper-evolved Type-II ant civilization inside the Quantum Realm to overwhelm Kang the Conqueror's armies (Quantumania)."
        ],
        "relationships": [
            {"with": "Janet van Dyne & Hope van Dyne", "kind": "wife & daughter", "effect": "Reuniting his family drove thirty years of quantum research."},
            {"with": "Scott Lang", "kind": "successor", "effect": "Reluctantly grows to treat Scott as family."}
        ],
        "status": "Active in San Francisco on Earth-616.",
        "doomsday": "His Pym Particle physics enabled Endgame's Time Heist and uncovered the Quantum Realm.",
        "faction": "Avengers / 616",
        "in_doomsday": False,
        "home_universe": "Earth-616 (MCU)",
        "power_tier": "Peak Hero / Tactician",
        "signature_moment": "Leads an army of hyper-intelligent giant ants against Kang the Conqueror in Quantumania.",
        "key_gear": "Pym Particles, EMP Ant Communicator & Mobile Lab"
    },
    {
        "id": "janet-van-dyne",
        "name": "Janet van Dyne",
        "aliases": ["Original Wasp"],
        "actors": [{"actor": "Michelle Pfeiffer", "films": ["Ant-Man and the Wasp", "Avengers: Endgame", "Ant-Man and the Wasp: Quantumania"]}],
        "first_appearance": "Ant-Man and the Wasp",
        "role": "Original S.H.I.E.L.D. Wasp who shrank subatomic to disarm a Soviet missile in 1987, survived 30 years inside the Quantum Realm, and fought to keep Kang the Conqueror stranded there.",
        "abilities": "Quantum energy absorption & cellular stabilization, survival & combat mastery, Wasp flight/shrinking expertise.",
        "arc": [
            "Sacrifices herself in 1987 to go subatomic and disarm a nuclear missile, vanishing into the Quantum Realm.",
            "Spends years marooned alongside an exiled Kang—helping repair his Multiversal Engine Core before discovering his genocidal past and sabotaging it (Quantumania).",
            "Rescued by Hank Pym, stabilizes Ava Starr (Ghost), and returns to the Quantum Realm with her family to stop Kang from escaping into the multiverse (Ant-Man and the Wasp, Quantumania)."
        ],
        "relationships": [
            {"with": "Hank Pym & Hope van Dyne", "kind": "husband & daughter", "effect": "Her return made the Pym-van Dyne family whole again."},
            {"with": "Kang the Conqueror", "kind": "former ally turned foe", "effect": "Her sabotage trapped Kang in the Quantum Realm for decades."}
        ],
        "status": "Active on Earth-616.",
        "doomsday": "Holds deeper firsthand knowledge of the Quantum Realm and multiversal engines than almost any hero.",
        "faction": "Avengers / 616",
        "in_doomsday": False,
        "home_universe": "Earth-616 (MCU)",
        "power_tier": "Alpha / Superhuman",
        "signature_moment": "Enlarges Kang's Multiversal Engine Core with Pym discs so he can never escape the Quantum Realm.",
        "key_gear": "Original Wasp Suit & Quantum Energy Manipulation"
    },
    {
        "id": "jimmy-woo",
        "name": "Jimmy Woo",
        "aliases": ["FBI Agent Woo"],
        "actors": [{"actor": "Randall Park", "films": ["Ant-Man and the Wasp", "WandaVision", "Ant-Man and the Wasp: Quantumania"]}],
        "first_appearance": "Ant-Man and the Wasp",
        "role": "Earnest, sharp FBI agent who oversaw Scott Lang's house arrest, mastered Scott's close-up card trick, and co-led the Westview Hex investigation alongside Monica Rambeau and Darcy Lewis.",
        "abilities": "Federal investigation, tactical hand-to-hand combat, close-up sleight-of-hand magic.",
        "arc": [
            "Monitors Scott Lang's ankle bracelet in San Francisco while obsessively practicing Scott's card flourish (Ant-Man and the Wasp).",
            "Discovers that nobody in New Jersey remembers the town of Westview exists—triggering the investigation that uncovers Wanda's Hex and arrests Tyler Hayward (WandaVision).",
            "Remains a trusted friend of Scott Lang in San Francisco (Quantumania)."
        ],
        "relationships": [
            {"with": "Darcy Lewis & Monica Rambeau", "kind": "Westview allies", "effect": "Exposed S.W.O.R.D.'s illegal reconstruction of Vision."},
            {"with": "Scott Lang", "kind": "former parolee & friend", "effect": "Proudly pulls off Scott's card trick on Monica Rambeau."}
        ],
        "status": "Active FBI Special Agent on Earth-616.",
        "doomsday": "A recurring government bridge connecting street-level heroes and cosmic anomalies.",
        "faction": "Avengers / 616",
        "in_doomsday": False,
        "home_universe": "Earth-616 (MCU)",
        "power_tier": "Peak Hero / Tactician",
        "signature_moment": "Smoothly flicks his FBI business card out of thin air using Scott Lang's magic trick.",
        "key_gear": "FBI credentials & sleight-of-hand card deck"
    },
    {
        "id": "friday-ai",
        "name": "F.R.I.D.A.Y.",
        "aliases": ["Female Replacement Intelligent Digital Assistant Youth", "Stark Tactical AI"],
        "actors": [
            {"actor": "Orla Brady", "films": ["VisionQuest (2026)"]},
            {"actor": "Kerry Condon", "films": ["Avengers: Age of Ultron", "Captain America: Civil War", "Spider-Man: Homecoming", "Avengers: Infinity War", "Avengers: Endgame"]}
        ],
        "first_appearance": "Avengers: Age of Ultron",
        "role": "Tony Stark's candid Irish tactical AI who succeeded J.A.R.V.I.S. inside Iron Man's armor through Endgame—and re-emerges in human-avatar form inside Vision's Mindspace in VisionQuest (2026).",
        "abilities": "Real-time combat analytics, suit piloting, fight-pattern prediction, Mindspace tactical counsel.",
        "arc": [
            "Uploaded by Tony Stark during the Battle of Sokovia after J.A.R.V.I.S. merges into Vision (Age of Ultron).",
            "Guides Iron Man through Civil War, Titan, and the Battle of Earth—quietly reporting 'Life functions critical' at Tony's final moment (Infinity War, Endgame).",
            "Manifests in personified form alongside J.A.R.V.I.S., E.D.I.T.H., and Ultron inside Vision's neural Mindspace (VisionQuest, 2026)."
        ],
        "relationships": [
            {"with": "Tony Stark", "kind": "creator & partner", "effect": "Shared Iron Man's final battle."},
            {"with": "Vision & J.A.R.V.I.S.", "kind": "Mindspace council", "effect": "Offers grounded, no-nonsense tactical counsel inside Vision's mind."}
        ],
        "status": "Active inside Vision's Mindspace architecture (VisionQuest, 2026).",
        "doomsday": "Part of Vision's Stark-AI legacy active on Earth-616 right before Doomsday.",
        "faction": "Avengers / 616",
        "in_doomsday": False,
        "home_universe": "Earth-616 (MCU)",
        "power_tier": "Tactical AI Intelligence",
        "signature_moment": "Analyzes Captain America's fight pattern in seconds: 'Let's kick his ass.'",
        "key_gear": "Stark neural matrix & Iron Man tactical HUD"
    },
    {
        "id": "edith-ai",
        "name": "E.D.I.T.H.",
        "aliases": ["Even Dead, I'm The Hero", "Stark Orbital Defense AI"],
        "actors": [{"actor": "Emily Hampshire", "films": ["VisionQuest (2026)"]}],
        "first_appearance": "Spider-Man: Far From Home",
        "role": "Tony Stark's posthumous augmented-reality & orbital combat-drone intelligence bequeathed to Peter Parker—later manifesting as a high-energy persona inside Vision's Mindspace in VisionQuest (2026).",
        "abilities": "Global Stark satellite network, orbital weaponized drone swarms, facial recognition & communications interception.",
        "arc": [
            "Delivered by Nick Fury to Peter Parker inside Tony Stark's glasses, nearly triggering a bus strike before Peter hands control to Quentin Beck (Far From Home).",
            "Weaponized by Mysterio's team to stage an elemental attack on London before Peter reclaims the glasses and shuts down the drone strike.",
            "Re-emerges in humanized form inside Vision's internal AI council alongside J.A.R.V.I.S., F.R.I.D.A.Y., and Ultron (VisionQuest, 2026)."
        ],
        "relationships": [
            {"with": "Tony Stark & Peter Parker", "kind": "creator & heir", "effect": "Embodied Stark's protective paranoia and trust in Peter."},
            {"with": "Vision", "kind": "Mindspace host", "effect": "Challenges Vision's caution with thrill-seeking orbital instinct."}
        ],
        "status": "Active inside Vision's Mindspace architecture (VisionQuest, 2026).",
        "doomsday": "Her orbital-defense legacy remains embedded inside Vision's neural matrix.",
        "faction": "Avengers / 616",
        "in_doomsday": False,
        "home_universe": "Earth-616 (MCU)",
        "power_tier": "Tactical AI Intelligence",
        "signature_moment": "Unveils Stark's global satellite grid behind the acronym 'Even Dead, I'm The Hero.'",
        "key_gear": "Stark AR Glasses & Orbital Combat Drone Array"
    },
    {
        "id": "paladin",
        "name": "Paladin",
        "aliases": ["Mercenary Bounty Hunter"],
        "actors": [{"actor": "Todd Stashwick", "films": ["VisionQuest (2026)"]}],
        "first_appearance": "VisionQuest",
        "role": "Relentless, high-tech mercenary bounty hunter hired by Virgil Horton ('the Client') to track down and capture Vision's vibranium body across Earth-616.",
        "abilities": "Elite tracking & marksmanship, specialized anti-synthezoid stun weaponry, tactical infiltration.",
        "arc": [
            "Takes a massive contract from Virgil Horton to hunt down the off-grid Vision (VisionQuest, 2026).",
            "Forces Vision out of hiding and onto the run alongside teenager Thomas Shepherd (reincarnated Tommy Maximoff).",
            "His relentless pursuit drags Horton's hidden conspiracy—and Ultron's resurgent swarm—into the open."
        ],
        "relationships": [
            {"with": "Vision", "kind": "quarry", "effect": "Pushes Vision to stop hiding and fight to protect Tommy."},
            {"with": "Virgil Horton", "kind": "employer", "effect": "Acts as the Client's primary hunter."}
        ],
        "status": "Active mercenary on Earth-616 following VisionQuest (2026).",
        "doomsday": "Highlights the global black-market hunt for Avengers-grade synthezoid & vibranium tech ahead of Doomsday.",
        "faction": "Avengers / 616",
        "in_doomsday": False,
        "home_universe": "Earth-616 (MCU)",
        "power_tier": "Peak Hero / Tactician",
        "signature_moment": "Ambushes Vision's off-grid hideout, launching the chase with Tommy Maximoff.",
        "key_gear": "Anti-synthezoid stun blaster & tracking rig"
    },

    # === C. GUARDIANS OF THE GALAXY, COSMIC & ETERNALS (13) ===
    {
        "id": "drax",
        "name": "Drax the Destroyer",
        "aliases": ["The Destroyer", "Drax the Dad"],
        "actors": [{"actor": "Dave Bautista", "films": ["Guardians of the Galaxy", "Guardians of the Galaxy Vol. 2", "Avengers: Infinity War", "Avengers: Endgame", "Thor: Love and Thunder", "Guardians of the Galaxy Vol. 3"]}],
        "first_appearance": "Guardians of the Galaxy",
        "role": "Literal-minded, fiercely loyal Kylosian warrior driven by the murder of his wife and daughter who grows from a vengeance-blind brute into the loving protector of Knowhere's rescued children.",
        "abilities": "Superhuman strength, extreme blunt-force durability, twin combat daggers, hilariously deadpan literalism.",
        "arc": [
            "Allies with Star-Lord, Gamora, Rocket, and Groot at the Kyln to avenge his family against Ronan the Accuser (Guardians of the Galaxy).",
            "Fights Ego and Thanos on Titan, gets snapped, and returns for the Battle of Earth (Vol. 2, Infinity War, Endgame).",
            "Discovers he was never meant to be a destroyer—he was meant to be a father—staying on Knowhere with Nebula to raise the High Evolutionary's rescued Star Children (Vol. 3)."
        ],
        "relationships": [
            {"with": "Mantis", "kind": "closest friend", "effect": "Their chaotic sibling-like bond anchors Vol. 2, the Holiday Special, and Vol. 3."},
            {"with": "Nebula", "kind": "co-leader of Knowhere", "effect": "Builds a peaceful community together on Knowhere."}
        ],
        "status": "Active on Knowhere raising the rescued children alongside Nebula.",
        "doomsday": "Retired from active combat on Knowhere; not listed for Doomsday.",
        "faction": "Cosmic & Multiverse",
        "in_doomsday": False,
        "home_universe": "Earth-616 (MCU)",
        "power_tier": "Alpha / Superhuman",
        "signature_moment": "Stands perfectly still eating zarg-nuts claiming to have mastered invisibility.",
        "key_gear": "Twin Kylosian Combat Knives"
    },
    {
        "id": "groot",
        "name": "Groot",
        "aliases": ["Flora Colossus", "Baby Groot", "King Groot"],
        "actors": [{"actor": "Vin Diesel", "films": ["Guardians of the Galaxy", "Guardians of the Galaxy Vol. 2", "Avengers: Infinity War", "Avengers: Endgame", "Thor: Love and Thunder", "Guardians of the Galaxy Vol. 3"]}],
        "first_appearance": "Guardians of the Galaxy",
        "role": "Gentle, fiercely protective Flora Colossus from Planet X whose original self sacrificed his life to shield the Guardians—and whose regrown son fights beside Rocket as co-protector of the galaxy.",
        "abilities": "Dendrokinesis (extensible branches, shields, giant arms, multi-limb combat), regeneration from saplings, bio-luminescent spores.",
        "arc": [
            "Original Groot wraps the Guardians inside a glowing protective sphere as Ronan's ship crashes—whispering 'We are Groot' (Guardians of the Galaxy).",
            "Regrows from a twig through Baby Groot and Teen Groot, forging the handle of Thor's Stormbreaker from his own severed arm (Vol. 2, Infinity War).",
            "Grows into a massive 'Swole / King Groot' and speaks 'I love you guys' to the audience once viewers become part of the Guardians family (Vol. 3)."
        ],
        "relationships": [
            {"with": "Rocket", "kind": "best friend & adoptive father/brother", "effect": "Forms the emotional core of the new Guardians roster."},
            {"with": "Thor Odinson", "kind": "ally ('Tree')", "effect": "Saved Thor's life by creating Stormbreaker's handle."}
        ],
        "status": "Active as a giant member of Rocket's new Guardians of the Galaxy.",
        "doomsday": "Defends the cosmos with Rocket's new Guardians team.",
        "faction": "Cosmic & Multiverse",
        "in_doomsday": False,
        "home_universe": "Earth-616 (MCU)",
        "power_tier": "Alpha / Superhuman",
        "signature_moment": "Whispers 'We are Groot' (2014) and 'I love you guys' (2023).",
        "key_gear": "Regenerative Flora Colossus body"
    },
    {
        "id": "mantis",
        "name": "Mantis",
        "aliases": ["Celestial Empath"],
        "actors": [{"actor": "Pom Klementieff", "films": ["Guardians of the Galaxy Vol. 2", "Avengers: Infinity War", "Avengers: Endgame", "Thor: Love and Thunder", "Guardians of the Galaxy Vol. 3"]}],
        "first_appearance": "Guardians of the Galaxy Vol. 2",
        "role": "Antenna-bearing empath raised by Ego the Living Planet—secretly Peter Quill's half-sister—whose touch can read, calm, or rewrite emotions even inside a Celestial or Thanos.",
        "abilities": "Empathic manipulation (sleep inducement, emotion sensing & projection), surprising acrobatic agility and durability.",
        "arc": [
            "Rebels against Ego to expose his genocidal Expansion plan and puts the living planet to sleep so the Guardians can plant the bomb (Vol. 2).",
            "Nearly subdues Thanos on Titan by locking his grief-stricken mind in trance during the Gauntlet struggle (Infinity War).",
            "Reveals she is Peter Quill's sister, tames the Abilisks, and departs Knowhere with three Abilisks to discover what she wants for herself (Holiday Special, Vol. 3)."
        ],
        "relationships": [
            {"with": "Peter Quill", "kind": "half-brother", "effect": "Gave Peter a true sister after Yondu's death."},
            {"with": "Drax", "kind": "best friend", "effect": "Her staunchest comic foil and protector."}
        ],
        "status": "Traveling the galaxy on a journey of self-discovery alongside three Abilisks.",
        "doomsday": "Active cosmic wildcard across Earth-616's galaxy.",
        "faction": "Cosmic & Multiverse",
        "in_doomsday": False,
        "home_universe": "Earth-616 (MCU)",
        "power_tier": "Alpha / Superhuman",
        "signature_moment": "Drops onto Thanos's shoulders on Titan and forces the Mad Titan into a trance.",
        "key_gear": "Empathic antennae"
    },
    {
        "id": "yondu",
        "name": "Yondu Udonta",
        "aliases": ["Ravager Captain", "Mary Poppins"],
        "actors": [{"actor": "Michael Rooker", "films": ["Guardians of the Galaxy", "Guardians of the Galaxy Vol. 2", "Guardians of the Galaxy Vol. 3 (cameo)"]}],
        "first_appearance": "Guardians of the Galaxy",
        "role": "Blue-skinned Centaurian Ravager captain who abducted young Peter Quill for Ego—then refused to hand the boy over, raising Quill himself and giving his life to save his adopted son.",
        "abilities": "Master whistle-control of the lethal Yaka Arrow, starship command, Ravager street cunning.",
        "arc": [
            "Hunts Star-Lord over the Orb before helping the Guardians defend Xandar from Ronan's Dark Aster (Guardians of the Galaxy).",
            "Exiled by Stakar Ogord's Ravager clans and mutinied by Taserface, bonds with Rocket and breaks out of the Eclector in a blistering Yaka Arrow rampage (Vol. 2).",
            "Gives Peter Quill the last spacesuit as Ego's planet explodes—earning a full Ravager colors funeral across the stars (Vol. 2)."
        ],
        "relationships": [
            {"with": "Peter Quill", "kind": "adoptive father", "effect": "Famous last truth: 'He may have been your father, boy, but he wasn't your daddy.'"},
            {"with": "Kraglin", "kind": "first mate & heir", "effect": "Passed his Yaka Arrow and fin on to Kraglin."}
        ],
        "status": "Deceased in space above Ego's planet (2014); honored with full Ravager colors.",
        "doomsday": "His Yaka Arrow lives on with Kraglin in Rocket's new Guardians.",
        "faction": "Cosmic & Multiverse",
        "in_doomsday": False,
        "home_universe": "Earth-616 (MCU)",
        "power_tier": "Peak Hero / Tactician",
        "signature_moment": "Whistles 'Come a Little Bit Closer' as his crimson Yaka Arrow clears an entire mutinous Ravager deck.",
        "key_gear": "Yaka Arrow & Prototype Cybernetic Fin"
    },
    {
        "id": "ronan",
        "name": "Ronan the Accuser",
        "aliases": ["Kree Accuser"],
        "actors": [{"actor": "Lee Pace", "films": ["Guardians of the Galaxy", "Captain Marvel"]}],
        "first_appearance": "Guardians of the Galaxy",
        "role": "Fanatical Kree Accuser who led Starforce orbital bombardments in 1995 and betrayed Thanos in 2014 after seizing the Power Stone to annihilate Xandar.",
        "abilities": "Superhuman Kree strength and durability, Universal Weapon (Cosmi-Rod) capable of channeling the Power Stone.",
        "arc": [
            "Commands Kree warships hunting Skrulls in 1995 until Carol Danvers shatters his missiles and forces him to retreat—vowing to return for her (Captain Marvel).",
            "Slaughters Drax's family and strikes a bargain with Thanos to retrieve the Orb containing the Power Stone (Guardians of the Galaxy).",
            "Embeds the Power Stone into his Universal Weapon to obliterate Xandar, only to be distracted by Star-Lord's dance-off and vaporized when the Guardians share the Stone's power."
        ],
        "relationships": [
            {"with": "Thanos", "kind": "temporary patron turned enemy", "effect": "His betrayal forced Thanos to begin collecting the Stones personally."},
            {"with": "Drax", "kind": "sworn nemesis", "effect": "Murdered Drax's wife and daughter."}
        ],
        "status": "Deceased on Xandar (vaporized by the Power Stone in 2014).",
        "doomsday": "His defeat delivered the Power Stone to the Nova Corps—setting up Thanos's decimation of Xandar.",
        "faction": "Cosmic & Multiverse",
        "in_doomsday": False,
        "home_universe": "Earth-616 (MCU)",
        "power_tier": "Alpha / Superhuman",
        "signature_moment": "Barks 'What are you doing?!' as Star-Lord launches into a dance-off to save Xandar.",
        "key_gear": "Cosmi-Rod (Universal Weapon)"
    },
    {
        "id": "ego",
        "name": "Ego the Living Planet",
        "aliases": ["Celestial", "Peter Quill's Father"],
        "actors": [{"actor": "Kurt Russell", "films": ["Guardians of the Galaxy Vol. 2"]}],
        "first_appearance": "Guardians of the Galaxy Vol. 2",
        "role": "Ancient Celestial brain encased in a self-crafted living planet who sired children across thousands of worlds to fuel 'The Expansion'—assimilating all life in the universe into himself.",
        "abilities": "Planetary-scale matter manipulation, human avatar projection, Celestial Light energy.",
        "arc": [
            "Fathers Peter Quill with Meredith Quill on Earth—then secretly implants the tumor that kills Meredith so he won't be tempted to stay.",
            "Lures Peter to his living planet and teaches him to channel Celestial Light before casually confessing to killing Peter's mother (Vol. 2).",
            "Enraged Peter battles Ego's planetary avatar long enough for Baby Groot to detonate Rocket's bomb directly on Ego's exposed brain."
        ],
        "relationships": [
            {"with": "Peter Quill", "kind": "biological father & nemesis", "effect": "Destroying Ego stripped Peter of his Celestial powers but proved Yondu was his true father."},
            {"with": "Mantis", "kind": "daughter / caretaker", "effect": "Kept Mantis isolated to help him sleep."}
        ],
        "status": "Destroyed when Baby Groot detonated Rocket's Anulax bomb on his core (2014).",
        "doomsday": "One of the earliest living Celestials encountered by Earth-616 heroes.",
        "faction": "Cosmic & Multiverse",
        "in_doomsday": False,
        "home_universe": "Earth-616 (MCU)",
        "power_tier": "Omega / Cosmic",
        "signature_moment": "Transforms his human avatar into David Hasselhoff while fighting Star-Lord.",
        "key_gear": "Living Planet & Celestial Brain Core"
    },
    {
        "id": "high-evolutionary",
        "name": "High Evolutionary",
        "aliases": ["Herbert Wyndham", "Sire"],
        "actors": [{"actor": "Chukwudi Iwuji", "films": ["Guardians of the Galaxy Vol. 3"]}],
        "first_appearance": "Guardians of the Galaxy Vol. 3",
        "role": "Fanatical alien geneticist obsessed with manufacturing a 'perfect' society—the cruel creator who tortured young Rocket (89P13), murdered Lylla, Teefs, and Floor, and incinerated Counter-Earth.",
        "abilities": "Gravity-manipulation cybernetic exoskeleton, master genetic engineering, planetary terraforming & species creation (including the Sovereign).",
        "arc": [
            "Creates Rocket through agonizing cybernetic experiments, then grows jealous when Rocket exhibits true creative genius he lacks.",
            "Sends Adam Warlock to recapture Rocket's brain and coldly destroys his own Counter-Earth civilization when it falls short of perfection (Guardians Vol. 3).",
            "Defeated by the reunited Guardians; Rocket spares his life ('Because I'm a freaking Guardian of the Galaxy') and Drax drags him off his exploding ship to stand imprisonment on Knowhere."
        ],
        "relationships": [
            {"with": "Rocket", "kind": "creator & tormentor", "effect": "Rocket's mercy finally breaks his creator's hold over him."},
            {"with": "Adam Warlock", "kind": "creator of the Sovereign", "effect": "Engineered the Sovereign race who birthed Warlock."}
        ],
        "status": "Imprisoned in Knowhere's detention cells (confirmed alive after Vol. 3).",
        "doomsday": "Remains locked away on Knowhere—one of the MCU's darkest surviving villains.",
        "faction": "Cosmic & Multiverse",
        "in_doomsday": False,
        "home_universe": "Earth-616 (MCU)",
        "power_tier": "Alpha / Superhuman",
        "signature_moment": "Screams 'There is no God! That's why I stepped in!'",
        "key_gear": "Gravity-Manipulation Exoskeleton & Arête Laboratories"
    },
    {
        "id": "adam-warlock",
        "name": "Adam Warlock",
        "aliases": ["Golden Sovereign"],
        "actors": [{"actor": "Will Poulter", "films": ["Guardians of the Galaxy Vol. 3"]}],
        "first_appearance": "Guardians of the Galaxy Vol. 3",
        "role": "Prematurely awakened golden cosmic powerhouse engineered by the Sovereign High Priestess Ayesha to destroy the Guardians—before Groot's compassion turns him into their newest hero.",
        "abilities": "Cosmic energy blasts, supersonic space flight, immense strength and durability.",
        "arc": [
            "Pulled early from his birthing cocoon by Ayesha, attacks Knowhere and critically wounds Rocket (Guardians Vol. 3).",
            "Grieves Ayesha's death on Counter-Earth and is saved from the exploding Arête ship by Groot because 'everyone deserves a second chance'.",
            "Rescues a freezing Peter Quill from deep space and joins Rocket, Groot, Kraglin, Cosmo, and Phyla as a core member of the new Guardians of the Galaxy."
        ],
        "relationships": [
            {"with": "Groot & Rocket", "kind": "saviors & teammates", "effect": "Reborn from weapon into cosmic protector."},
            {"with": "Blurp", "kind": "pet", "effect": "Adopts the furry F'saki creature as his companion."}
        ],
        "status": "Active member of Rocket's new Guardians of the Galaxy.",
        "doomsday": "A major cosmic heavy hitter active across Earth-616 space.",
        "faction": "Cosmic & Multiverse",
        "in_doomsday": False,
        "home_universe": "Earth-616 (MCU)",
        "power_tier": "Omega / Cosmic",
        "signature_moment": "Reaches through the vacuum of space (mirroring Michelangelo's Creation of Adam) to rescue Peter Quill.",
        "key_gear": "Sovereign Cosmic Gem & Flight Armor"
    },
    {
        "id": "talos",
        "name": "Talos",
        "aliases": ["Skrull General", "Talos the Untamed"],
        "actors": [{"actor": "Ben Mendelsohn", "films": ["Captain Marvel", "Spider-Man: Far From Home", "Secret Invasion"]}],
        "first_appearance": "Captain Marvel",
        "role": "Resourceful Skrull general who escaped Kree genocide with Carol Danvers and Nick Fury's help, stood in for Fury on Earth during Far From Home, and died saving the U.S. President from Gravik's faction.",
        "abilities": "Cellular shapeshifting, vocal & recent-memory mimicry, superhuman Skrull resilience, military tactics.",
        "arc": [
            "Infiltrates S.H.I.E.L.D. in 1995 to locate his hidden family and the Light-Speed Engine, forging a lifelong friendship with Nick Fury (Captain Marvel).",
            "Impersonates Nick Fury on Earth while Fury builds S.A.B.E.R. in orbit, accidentally entrusting E.D.I.T.H. to Mysterio's scheme (Far From Home).",
            "Struggles to keep displaced Skrulls peaceful against Gravik's rebellion before sacrificing his life in England to save President Ritson (Secret Invasion)."
        ],
        "relationships": [
            {"with": "Nick Fury", "kind": "closest ally", "effect": "Trusted Fury for 30 years to find his people a home."},
            {"with": "G'iah", "kind": "daughter", "effect": "His death drove G'iah to defeat Gravik."}
        ],
        "status": "Deceased (killed by Gravik during the convoy ambush in Secret Invasion).",
        "doomsday": "Left his Harvest-empowered daughter G'iah as Earth-616's strongest Skrull survivor.",
        "faction": "Cosmic & Multiverse",
        "in_doomsday": False,
        "home_universe": "Earth-616 (MCU)",
        "power_tier": "Alpha / Superhuman",
        "signature_moment": "Quietly sips soda while revealing himself to Carol Danvers in Louisiana.",
        "key_gear": "Skrull shapeshifting physiology"
    },
    {
        "id": "sersi",
        "name": "Sersi",
        "aliases": ["Prime Eternal"],
        "actors": [{"actor": "Gemma Chan", "films": ["Eternals"]}],
        "first_appearance": "Eternals",
        "role": "Compassionate, humanity-loving Eternal chosen by Ajak as Prime Eternal who mastered matter transmutation and turned the emerging Celestial Tiamut into solid marble (later yielding adamantium).",
        "abilities": "Molecular transmutation of inanimate and—via the Uni-Mind—living cosmic matter, immortality, cosmic communication sphere.",
        "arc": [
            "Lives quietly as a London museum curator for centuries, deeply devoted to humanity (Eternals).",
            "Inherits Ajak's Golden Sphere, uncovers Arishem's truth about the Emergence, and leads the dissenting Eternals against Ikaris.",
            "Links with the Uni-Mind to petrify Tiamut inside the Indian Ocean—before Arishem abducts her into space for judgment."
        ],
        "relationships": [
            {"with": "Ikaris", "kind": "former husband & ideological rival", "effect": "Her love for humanity overcame Ikaris's devotion to Arishem."},
            {"with": "Dane Whitman", "kind": "partner", "effect": "Abducted by Arishem just as Dane prepared to reveal his Ebony Blade lineage."}
        ],
        "status": "Held in cosmic judgment by Arishem the Judge.",
        "doomsday": "Her petrification of Tiamut created Celestial Island—the adamantium hotspot driving Captain America: Brave New World.",
        "faction": "Cosmic & Multiverse",
        "in_doomsday": False,
        "home_universe": "Earth-616 (MCU)",
        "power_tier": "Alpha / Superhuman",
        "signature_moment": "Channels the Uni-Mind to turn the colossal rising Celestial Tiamut into marble.",
        "key_gear": "Ajak's Prime Eternal Communication Sphere"
    },
    {
        "id": "ikaris",
        "name": "Ikaris",
        "aliases": ["Tactical Leader of the Eternals"],
        "actors": [{"actor": "Richard Madden", "films": ["Eternals"]}],
        "first_appearance": "Eternals",
        "role": "Most powerful combat Eternal on Earth, torn between millennia of love for Sersi and unwavering obedience to Arishem's directive to allow the Emergence.",
        "abilities": "Supersonic flight, golden cosmic eye beams, immense superhuman strength and durability, immortality.",
        "arc": [
            "Protects humanity from Deviants for 7,000 years while carrying Ajak's secret about the Celestial Tiamut buried inside Earth.",
            "Betrays and murders Ajak when she chooses to spare humanity, then battles his own Eternal family on the volcanic shores of Tiamut's birth (Eternals).",
            "Unable to bring himself to kill Sersi, is overcome by remorse and flies straight into the heart of the Sun."
        ],
        "relationships": [
            {"with": "Sersi", "kind": "former wife", "effect": "His enduring love for Sersi stopped him from completing Arishem's mission."}
        ],
        "status": "Presumed deceased (flew into the Sun in 2024).",
        "doomsday": "His tragic loyalty illustrates the sheer scale of Celestial authority above Earth-616.",
        "faction": "Cosmic & Multiverse",
        "in_doomsday": False,
        "home_universe": "Earth-616 (MCU)",
        "power_tier": "Omega / Cosmic",
        "signature_moment": "Weeping in remorse, launches himself into the Sun after failing to kill Sersi.",
        "key_gear": "Cosmic Energy Projection & Flight"
    },
    {
        "id": "thena",
        "name": "Thena",
        "aliases": ["Goddess of War"],
        "actors": [{"actor": "Angelina Jolie", "films": ["Eternals"]}],
        "first_appearance": "Eternals",
        "role": "Peerless Eternal warrior afflicted by Mahd Wy'ry (centuries of overflowing erased memories) who protects humanity and voyages across space with Makkari, Druig, and Eros.",
        "abilities": "Manifesting golden cosmic weapons (swords, spears, shields, axes) from thin air, unmatched melee grace, immortality.",
        "arc": [
            "Suffers violent Mahd Wy'ry memory flashes while guarded faithfully by Gilgamesh in the Australian outback (Eternals).",
            "Avenges Gilgamesh by slaying the evolved Deviant apex predator Kro in single combat.",
            "Boards the Domo with Makkari and Druig to awaken other Eternals across the cosmos—meeting Thanos's brother Eros (Starfox) and Pip the Troll."
        ],
        "relationships": [
            {"with": "Gilgamesh", "kind": "devoted protector", "effect": "Remembering Gilgamesh anchors her sanity during battle."}
        ],
        "status": "Active in deep space aboard the Domo searching for captured Eternals.",
        "doomsday": "Out in deep space alongside Eros (Starfox) and the surviving Eternals.",
        "faction": "Cosmic & Multiverse",
        "in_doomsday": False,
        "home_universe": "Earth-616 (MCU)",
        "power_tier": "Alpha / Superhuman",
        "signature_moment": "Calmly whispers 'Remember' before slicing Kro to ribbons with twin golden blades.",
        "key_gear": "Cosmic Energy Weapons"
    },
    {
        "id": "arishem",
        "name": "Arishem the Judge",
        "aliases": ["Prime Celestial"],
        "actors": [{"actor": "David Kaye", "films": ["Eternals (voice)"]}],
        "first_appearance": "Eternals",
        "role": "Colossal Prime Celestial who forged the first sun, seeded planets with Celestial eggs, created the Eternals at the World Forge, and looms over Earth to judge humanity's worth.",
        "abilities": "Star & galaxy creation, black-hole teleportation, planetary-scale cosmic dominance, Eternal synthesis.",
        "arc": [
            "Dispatches the Eternals to Earth in 5000 BC to safeguard human population growth strictly to feed the unborn Celestial Tiamut.",
            "Reveals the cosmic cycle of Celestial birth to Sersi through the communication sphere (Eternals).",
            "Manifests towering above Earth's clouds after Tiamut is stopped, abducting Sersi, Phastos, and Kingo to weigh humanity's memories."
        ],
        "relationships": [
            {"with": "The Eternals", "kind": "creator & judge", "effect": "Holds Earth's ultimate cosmic verdict in his hands."}
        ],
        "status": "Active across the cosmos holding Sersi, Phastos, and Kingo for judgment.",
        "doomsday": "Unresolved cosmic titan looming above Earth-616's Phase 6 landscape.",
        "faction": "Cosmic & Multiverse",
        "in_doomsday": False,
        "home_universe": "Earth-616 (MCU)",
        "power_tier": "Omega / Cosmic",
        "signature_moment": "Fills Earth's entire daytime sky with six glowing eyes before vanishing into a singularity.",
        "key_gear": "The World Forge & Celestial Cosmic Power"
    },

    # === D. WAKANDA, MYSTIC ARTS & PHASE 4-5 LEGENDS (11) ===
    {
        "id": "killmonger",
        "name": "Erik 'Killmonger' Stevens",
        "aliases": ["N'Jadaka", "Golden Jaguar"],
        "actors": [{"actor": "Michael B. Jordan", "films": ["Black Panther", "Black Panther: Wakanda Forever", "What If...?"]}],
        "first_appearance": "Black Panther",
        "role": "Exiled Wakandan prince and black-ops prodigy who challenged T'Challa for the throne, burned the Heart-Shaped Herb, and forced Wakanda to abandon centuries of isolationism.",
        "abilities": "Heart-Shaped Herb superhuman strength & agility, elite Navy SEAL / black-ops mastery, vibranium Golden Jaguar nanotech suit.",
        "arc": [
            "Grows up orphaned in Oakland after King T'Chaka kills his father N'Jobu; racks up elite military kills to prepare his return to Wakanda.",
            "Delivers Ulysses Klaue's body to claim his royal birthright, defeats T'Challa at Warrior Falls, and orders vibranium weapons shipped globally (Black Panther).",
            "Mortally wounded in the vibranium mine duel, refuses healing to die free—and later appears to a grieving Shuri on the Ancestral Plane (Wakanda Forever)."
        ],
        "relationships": [
            {"with": "T'Challa & Shuri", "kind": "cousin & ideological foil", "effect": "Shaped both T'Challa's global outreach and Shuri's moral test against Namor."}
        ],
        "status": "Deceased on Earth-616 (2016); resides on the Ancestral Plane (multiversal variant trapped inside the Zola/Ultron pocket dimension in What If...?).",
        "doomsday": "His ideological shadow still echoes through Wakanda's leadership under Shuri and M'Baku.",
        "faction": "Wakanda & Talokan",
        "in_doomsday": False,
        "home_universe": "Earth-616 (MCU)",
        "power_tier": "Alpha / Superhuman",
        "signature_moment": "Gazes over Wakanda's sunset saying: 'Bury me in the ocean with my ancestors that jumped from the ships.'",
        "key_gear": "Vibranium Golden Jaguar Suit & Spear/Sword"
    },
    {
        "id": "nakia",
        "name": "Nakia",
        "aliases": ["War Dog Spy", "River Tribe Warrior"],
        "actors": [{"actor": "Lupita Nyong'o", "films": ["Black Panther", "Black Panther: Wakanda Forever"]}],
        "first_appearance": "Black Panther",
        "role": "Fearless Wakandan War Dog operative, longtime love of T'Challa, and mother of their son Prince Toussaint (T'Challa II) raised peacefully in Haiti.",
        "abilities": "Covert espionage, elite martial arts, vibranium ring-blade mastery, multilingual field operations.",
        "arc": [
            "Rescues the last Heart-Shaped Herb from Killmonger's fire and helps revive T'Challa in Jabari-Land (Black Panther).",
            "Infiltrates underwater Talokan to rescue Shuri and Riri Williams from Namor's forces (Wakanda Forever).",
            "Introduces Shuri to T'Challa's secret son Toussaint in Haiti—giving Wakanda's royal line a future."
        ],
        "relationships": [
            {"with": "T'Challa", "kind": "partner & mother of his son", "effect": "Raised Prince Toussaint away from the burden of the throne."},
            {"with": "Shuri", "kind": "close ally & sister-in-law figure", "effect": "Helped Shuri heal after Queen Ramonda's death."}
        ],
        "status": "Active in Haiti raising Prince Toussaint.",
        "doomsday": "Protects the young heir of T'Challa away from the frontlines.",
        "faction": "Wakanda & Talokan",
        "in_doomsday": False,
        "home_universe": "Earth-616 (MCU)",
        "power_tier": "Peak Hero / Tactician",
        "signature_moment": "Rescues Shuri from Talokan's submerged caves in a vibranium diving suit.",
        "key_gear": "Vibranium Ring Blades & War Dog Stealth Gear"
    },
    {
        "id": "ramonda",
        "name": "Queen Ramonda",
        "aliases": ["Queen Mother of Wakanda"],
        "actors": [{"actor": "Angela Bassett", "films": ["Black Panther", "Avengers: Endgame", "Black Panther: Wakanda Forever"]}],
        "first_appearance": "Black Panther",
        "role": "Regal, fiercely protective Queen of Wakanda who led her nation through both the Blip and T'Challa's passing, stood down global powers at the UN, and gave her life saving Riri Williams from Namor's flood.",
        "abilities": "Master stateswoman, sovereign commander of Wakanda, unwavering royal resilience.",
        "arc": [
            "Guides T'Challa through his coronation and flees to M'Baku's Jabari Tribe during Killmonger's coup (Black Panther).",
            "Reclaims the throne after T'Challa's death, exposing foreign mercenary raids for vibranium before the United Nations (Wakanda Forever).",
            "Drowns saving young genius Riri Williams when Namor floods Wakanda's throne room—galvanizing Shuri to become the new Black Panther."
        ],
        "relationships": [
            {"with": "T'Challa & Shuri", "kind": "mother", "effect": "Her sacrifice transformed Shuri into Wakanda's protector."}
        ],
        "status": "Deceased (sacrificed herself during Namor's raid on Birnin Zana in Wakanda Forever).",
        "doomsday": "Her courage defines Shuri and M'Baku's Wakandan alliance entering Avengers: Doomsday.",
        "faction": "Wakanda & Talokan",
        "in_doomsday": False,
        "home_universe": "Earth-616 (MCU)",
        "power_tier": "Peak Hero / Tactician",
        "signature_moment": "Delivers a thunderous UN speech defending Wakanda's sovereignty—and saves Riri Williams from drowning.",
        "key_gear": "Wakandan Sovereign Authority"
    },
    {
        "id": "everett-ross",
        "name": "Everett K. Ross",
        "aliases": ["CIA Agent Ross"],
        "actors": [{"actor": "Martin Freeman", "films": ["Captain America: Civil War", "Black Panther", "Black Panther: Wakanda Forever", "Secret Invasion"]}],
        "first_appearance": "Captain America: Civil War",
        "role": "Former Air Force pilot turned CIA Deputy Task Force Commander who takes a bullet for Nakia, pilots a Wakandan drone against Killmonger's ships, and secretly feeds Wakanda intel against his ex-wife Valentina.",
        "abilities": "Expert combat aviation, counterterrorism intelligence, diplomatic crisis management.",
        "arc": [
            "Supervises Baron Zemo's imprisonment after the Vienna bombing (Civil War).",
            "Healed in Shuri's Wakandan lab after taking a bullet for Nakia, then remotely flies a Royal Talon Fighter to shoot down Killmonger's weapon shipments (Black Panther).",
            "Arrested by Valentina de Fontaine for aiding Wakanda, rescued by Okoye, and later freed from a Skrull pod during Secret Invasion (Wakanda Forever, Secret Invasion)."
        ],
        "relationships": [
            {"with": "Shuri & Okoye", "kind": "trusted ally", "effect": "Risked treason to warn Wakanda of U.S. vibranium plots."},
            {"with": "Valentina Allegra de Fontaine", "kind": "ex-wife & CIA boss", "effect": "Opposes Val's covert ambitions."}
        ],
        "status": "Alive and freed following Secret Invasion.",
        "doomsday": "A key intelligence link between Wakanda and Washington.",
        "faction": "Wakanda & Talokan",
        "in_doomsday": False,
        "home_universe": "Earth-616 (MCU)",
        "power_tier": "Peak Hero / Tactician",
        "signature_moment": "Remotely shoots down Killmonger's last vibranium transport jet seconds before it crosses Wakanda's border.",
        "key_gear": "Wakandan Kimoyo Beads & Remote Flight Rig"
    },
    {
        "id": "ulysses-klaue",
        "name": "Ulysses Klaue",
        "aliases": ["Klaw", "Black-Market Arms Dealer"],
        "actors": [{"actor": "Andy Serkis", "films": ["Avengers: Age of Ultron", "Black Panther"]}],
        "first_appearance": "Avengers: Age of Ultron",
        "role": "Manic South African arms trafficker who stole a fortune of vibranium from Wakanda, lost his arm to Ultron, and replaced it with a devastating Wakandan sonic-cannon prosthetic.",
        "abilities": "Black-market weapons network, concealed vibranium sonic-disruptor cannon arm.",
        "arc": [
            "Sells billions of dollars of stolen vibranium to Ultron—only for Ultron to slice off his left arm in a rage (Age of Ultron).",
            "Teams with Erik Killmonger to steal a Wakandan artifact from London and leads T'Challa on a wild car chase through Busan (Black Panther).",
            "Betrayed and executed by Killmonger, who uses Klaue's body to win entry into Wakanda."
        ],
        "relationships": [
            {"with": "Ultron", "kind": "buyer who severed his arm", "effect": "Supplied the vibranium that forged Vision's body and Sokovia's spire."},
            {"with": "Erik Killmonger", "kind": "accomplice turned executioner", "effect": "Used Klaue as his ticket onto Wakanda's throne."}
        ],
        "status": "Deceased (executed by Killmonger in 2016).",
        "doomsday": "His stolen vibranium directly birthed Vision and Ultron's Sokovia weapon.",
        "faction": "Wakanda & Talokan",
        "in_doomsday": False,
        "home_universe": "Earth-616 (MCU)",
        "power_tier": "Peak Hero / Tactician",
        "signature_moment": "Splits a car cleanly in half in Busan using his concealed sonic cannon arm.",
        "key_gear": "Vibranium Sonic Cannon Prosthetic"
    },
    {
        "id": "ancient-one",
        "name": "The Ancient One",
        "aliases": ["Sorcerer Supreme"],
        "actors": [{"actor": "Tilda Swinton", "films": ["Doctor Strange", "Avengers: Endgame"]}],
        "first_appearance": "Doctor Strange",
        "role": "Centuries-old Celtic Sorcerer Supreme of Kamar-Taj who guarded Earth against mystical threats, mentored Stephen Strange, and explained branching timelines to Bruce Banner during the 2012 Time Heist.",
        "abilities": "Supreme Eldritch Magic, Mirror Dimension warping, astral projection, Time Stone guardianship, Dark Dimension longevity.",
        "arc": [
            "Shatters Stephen Strange's arrogance by knocking his astral soul out of his body and training him in the Mystic Arts (Doctor Strange).",
            "Mortally wounded by Kaecilius, shares a serene slow-motion balcony farewell with Strange before passing—never able to see past that moment in time.",
            "Initially refuses Smart Hulk the Time Stone in 2012 New York, warning of dark timeline branches—until learning Strange willingly surrendered it to Thanos (Avengers: Endgame)."
        ],
        "relationships": [
            {"with": "Stephen Strange", "kind": "mentor", "effect": "Declared Strange 'was meant to be the best of us'."},
            {"with": "Bruce Banner", "kind": "temporal instructor", "effect": "Co-authored the golden timeline-branching diagram that laid the conceptual groundwork for the Multiverse Saga."}
        ],
        "status": "Deceased (2017).",
        "doomsday": "Her golden branching-timeline lesson in Endgame was the MCU's very first visual map of multiverse branches!",
        "faction": "Cosmic & Multiverse",
        "in_doomsday": False,
        "home_universe": "Earth-616 (MCU)",
        "power_tier": "Omega / Cosmic",
        "signature_moment": "Draws a golden glowing river of time in mid-air to show Bruce Banner how removing Infinity Stones splits realities.",
        "key_gear": "Eye of Agamotto (formerly) & Eldritch Fans"
    },
    {
        "id": "karl-mordo",
        "name": "Karl Mordo",
        "aliases": ["Baron Mordo", "Master Mordo", "Sorcerer Supreme (Earth-838)"],
        "actors": [{"actor": "Chiwetel Ejiofor", "films": ["Doctor Strange", "Doctor Strange in the Multiverse of Madness"]}],
        "first_appearance": "Doctor Strange",
        "role": "Rigidly principled Master of the Mystic Arts who broke with Strange over tampering with natural law ('the bill comes due')—and whose Earth-838 variant chairs the Illuminati as Sorcerer Supreme.",
        "abilities": "Eldritch Magic, Vaulting Boots of Valtorr, Staff of the Living Tribunal, magic-siphoning spells.",
        "arc": [
            "Trains Stephen Strange at Kamar-Taj before growing disillusioned by the Ancient One drawing Dark Dimension energy and Strange looping time (Doctor Strange).",
            "Walks away declaring there are 'too many sorcerers' and strips Jonathan Pangborn of his magic.",
            "On Earth-838, serves as Sorcerer Supreme and lone surviving Illuminati member after Wanda slaughters the rest of the council while he fights Strange in the pit (Multiverse of Madness)."
        ],
        "relationships": [
            {"with": "Stephen Strange", "kind": "former brother turned rival", "effect": "Both his Earth-616 and Earth-838 selves remain active threats to Strange."}
        ],
        "status": "Active on Earth-616 (hunting sorcerers) and surviving Sorcerer Supreme on Earth-838.",
        "doomsday": "His Earth-838 Illuminati self is a surviving witness to Scarlet Witch's incursion-fueled massacre.",
        "faction": "Cosmic & Multiverse",
        "in_doomsday": False,
        "home_universe": "Earth-616 / Earth-838",
        "power_tier": "Alpha / Superhuman",
        "signature_moment": "Warns Stephen Strange: 'The bill comes due. Always.'",
        "key_gear": "Staff of the Living Tribunal & Vaulting Boots of Valtorr"
    },
    {
        "id": "christine-palmer",
        "name": "Dr. Christine Palmer",
        "aliases": ["Baxter Foundation Multiverse Scientist (Earth-838)"],
        "actors": [{"actor": "Rachel McAdams", "films": ["Doctor Strange", "Doctor Strange in the Multiverse of Madness", "What If...?"]}],
        "first_appearance": "Doctor Strange",
        "role": "Compassionate emergency surgeon and Stephen Strange's former love on Earth-616—whose Earth-838 variant is the Baxter Foundation scientist who coined the 'Earth-616' universe designation.",
        "abilities": "Trauma surgery (Earth-616); multiversal physics & containment engineering (Earth-838).",
        "arc": [
            "Saves Stephen Strange's life in Metro-General Hospital as his astral form battles a Zealot in the ER (Doctor Strange).",
            "Marries Charlie on Earth-616, giving Strange closure on the life he let go.",
            "Her Earth-838 variant leads the Baxter Foundation's multiverse research, labels the MCU 'Earth-616', and braves an incursion-shattered universe alongside Strange to reach the Book of Vishanti (Multiverse of Madness)."
        ],
        "relationships": [
            {"with": "Stephen Strange", "kind": "great love across universes", "effect": "Strange finally tells her 'I love you in every universe' before letting go."}
        ],
        "status": "Active on Earth-616 and Earth-838.",
        "doomsday": "Earth-838's Baxter Foundation holds critical scientific records on incursions and the Earth-616 designation.",
        "faction": "Avengers / 616",
        "in_doomsday": False,
        "home_universe": "Earth-616 / Earth-838",
        "power_tier": "Peak Hero / Tactician",
        "signature_moment": "Officially designates the main MCU reality as 'Earth-616' inside the Baxter Foundation lab.",
        "key_gear": "Baxter Foundation Multiverse Telemetry"
    },
    {
        "id": "wenwu",
        "name": "Xu Wenwu",
        "aliases": ["The Mandarin", "Leader of the Ten Rings"],
        "actors": [{"actor": "Tony Leung", "films": ["Shang-Chi and the Legend of the Ten Rings"]}],
        "first_appearance": "Shang-Chi and the Legend of the Ten Rings",
        "role": "Thousand-year-old conqueror, immortal wielder of the Ten Rings, and father of Shang-Chi and Xialing whose grief over his wife Ying Li was manipulated by the Dweller-in-Darkness.",
        "abilities": "Master martial artist, immortality & cosmic energy blasts via the Ten Rings, millennium of strategic genius.",
        "arc": [
            "Conquers empires for a millennium with the Ten Rings until falling in love with Ta Lo guardian Ying Li and laying down the Rings to raise Shang-Chi and Xialing.",
            "Resumes his warlord path after the Iron Gang murders Ying Li, then falls prey to the Dweller-in-Darkness mimicking her voice behind Ta Lo's Dark Gate (Shang-Chi).",
            "Realizes his mistake too late and sacrifices his life to save Shang-Chi, passing the Ten Rings to his son."
        ],
        "relationships": [
            {"with": "Shang-Chi", "kind": "son", "effect": "Passed the Ten Rings—now broadcasting a cosmic beacon—to Shang-Chi."},
            {"with": "Ying Li", "kind": "wife", "effect": "Her love humanized him; her death broke him."}
        ],
        "status": "Deceased at Ta Lo's Dark Gate (2024).",
        "doomsday": "The ancient Ten Rings he wielded for 1,000 years are now emitting a mysterious beacon into deep space.",
        "faction": "Avengers / 616",
        "in_doomsday": False,
        "home_universe": "Earth-616 (MCU)",
        "power_tier": "Alpha / Superhuman",
        "signature_moment": "Redirects the Ten Rings onto Shang-Chi's arms mid-air to shield his son from the Dweller-in-Darkness.",
        "key_gear": "The Ten Rings (mysterious cosmic artifacts)"
    },
    {
        "id": "trevor-slattery",
        "name": "Trevor Slattery",
        "aliases": ["Fake Mandarin", "Court Jester of the Ten Rings"],
        "actors": [{"actor": "Ben Kingsley", "films": ["Iron Man 3", "Shang-Chi and the Legend of the Ten Rings"]}],
        "first_appearance": "Iron Man 3",
        "role": "Eccentric British stage actor hired by Aldrich Killian to impersonate the Mandarin, kidnapped by the real Ten Rings, and befriended by a mythical faceless hundun named Morris.",
        "abilities": "Theatrical improvisation, uncanny survival luck, fluent translation of Morris the hundun.",
        "arc": [
            "Plays 'the Mandarin' in terrifying broadcasts for A.I.M. before Tony Stark discovers him watching football in a Miami mansion (Iron Man 3).",
            "Abducted from Seagate Prison by Wenwu's real Ten Rings, avoids execution by performing Macbeth as their jester, and befriends Morris (Shang-Chi).",
            "Escapes alongside Shang-Chi and Katy, guides them through Ta Lo's moving bamboo maze, and plays dead to survive the battle."
        ],
        "relationships": [
            {"with": "Morris", "kind": "mythical companion", "effect": "Guides Shang-Chi straight to the hidden realm of Ta Lo."},
            {"with": "Shang-Chi", "kind": "unlikely ally", "effect": "Turns comic relief into genuine bravery in Ta Lo."}
        ],
        "status": "Active on Earth-616 alongside Morris.",
        "doomsday": "A beloved thread linking Phase 2's Iron Man 3 straight into Phase 4–6.",
        "faction": "Avengers / 616",
        "in_doomsday": False,
        "home_universe": "Earth-616 (MCU)",
        "power_tier": "Peak Hero / Tactician",
        "signature_moment": "Guides Katy's car straight through Ta Lo's deadly shifting forest by listening to Morris.",
        "key_gear": "Morris the Hundun & theatrical timing"
    },
    {
        "id": "taskmaster",
        "name": "Antonia Dreykov",
        "aliases": ["Taskmaster"],
        "actors": [{"actor": "Olga Kurylenko", "films": ["Black Widow", "Thunderbolts*"]}],
        "first_appearance": "Black Widow",
        "role": "Daughter of Red Room general Dreykov—scarred in Natasha Romanoff's Budapest bombing and cybernetically conditioned to mimic any hero's fighting style before Natasha freed her mind.",
        "abilities": "Photographic reflexes (mimicking Captain America, Black Panther, Hawkeye, Black Widow), armored tactical suit, shield, bow, and sword.",
        "arc": [
            "Weaponized by her own father as the silent Taskmaster hunting Natasha Romanoff and Yelena Belova (Black Widow).",
            "Freed from chemical mind control by Natasha's Red Dust antidote in the ruins of the falling Red Room.",
            "Drawn into Valentina de Fontaine's lethal vault trap alongside Yelena, John Walker, and Ghost (Thunderbolts*)."
        ],
        "relationships": [
            {"with": "Natasha Romanoff & Yelena Belova", "kind": "saviors", "effect": "Natasha's remorse over Budapest drove her to save Antonia."}
        ],
        "status": "Killed inside Valentina's O.X.E. incinerator vault by Ghost (Thunderbolts*, 2025).",
        "doomsday": "Her shock death inside Valentina's trap exposed the ruthless conspiracy that forged the New Avengers.",
        "faction": "New Avengers / Thunderbolts*",
        "in_doomsday": False,
        "home_universe": "Earth-616 (MCU)",
        "power_tier": "Peak Hero / Tactician",
        "signature_moment": "Mirrors Black Widow's signature spinning takedown mid-bridge duel in Budapest.",
        "key_gear": "Taskmaster Protocol Helmet, Shield, Bow & Sword"
    },

    # === E. SPIDER-MAN, SPIDER-VERSE & SONY MULTIVERSE (11) ===
    {
        "id": "aunt-may",
        "name": "May Parker",
        "aliases": ["Aunt May"],
        "actors": [
            {"actor": "Marisa Tomei", "films": ["Captain America: Civil War", "Spider-Man: Homecoming", "Avengers: Endgame", "Spider-Man: Far From Home", "Spider-Man: No Way Home"]},
            {"actor": "Rosemary Harris", "films": ["Spider-Man", "Spider-Man 2", "Spider-Man 3"]},
            {"actor": "Sally Field", "films": ["The Amazing Spider-Man", "The Amazing Spider-Man 2"]}
        ],
        "first_appearance": "Spider-Man (2002) / Captain America: Civil War (MCU)",
        "role": "Peter Parker's fiercely loving aunt and moral compass across Earth-96283, Earth-120703, and Earth-616—whose MCU self inspires Peter to cure multiversal villains and passes on his defining creed.",
        "abilities": "Unshakeable compassion, community shelter leadership (F.E.A.S.T.), moral clarity that keeps Peter grounded.",
        "arc": [
            "Across every Spider-Man continuity, raises Peter Parker with quiet courage after Uncle Ben's loss.",
            "On Earth-616, embraces Peter's secret identity, works at F.E.A.S.T., and insists Peter help cure the displaced multiversal villains rather than send them home to die (Homecoming, Far From Home, No Way Home).",
            "Mortally wounded by Green Goblin's glider at Happy's condo, delivering Peter's sacred creed with her dying breath (No Way Home)."
        ],
        "relationships": [
            {"with": "Peter Parker", "kind": "aunt & guardian", "effect": "Her sacrifice completes Peter's transformation into an independent Spider-Man."}
        ],
        "status": "Deceased on Earth-616 (2024); alive on Earth-96283 & Earth-120703.",
        "doomsday": "Her final words still guide Spider-Man heading into Brand New Day and Phase 6.",
        "faction": "Legacy & Spider-Verse",
        "in_doomsday": False,
        "home_universe": "Earth-616 / Earth-96283 / Earth-120703",
        "power_tier": "Peak Hero / Tactician",
        "signature_moment": "Whispers to Peter: 'With great power, there must also come great responsibility.'",
        "key_gear": "F.E.A.S.T. community advocacy"
    },
    {
        "id": "j-jonah-jameson",
        "name": "J. Jonah Jameson",
        "aliases": ["Editor-in-Chief, The Daily Bugle"],
        "actors": [{"actor": "J. K. Simmons", "films": ["Spider-Man", "Spider-Man 2", "Spider-Man 3", "Spider-Man: Far From Home", "Venom: Let There Be Carnage", "Spider-Man: No Way Home", "Across the Spider-Verse"]}],
        "first_appearance": "Spider-Man (2002)",
        "role": "Volcanic, cigar-chomping Daily Bugle crusader played by J. K. Simmons across multiple realities—who broadcasts Mysterio's doctored video exposing Earth-616 Peter Parker's identity to the world.",
        "abilities": "Relentless tabloid media reach, legendary decibel output, multiversal constant.",
        "arc": [
            "Leads the classic print Daily Bugle on Earth-96283, demanding pictures of 'that menace Spider-Man' while secretly protecting Peter from Green Goblin (Spider-Man 1–3).",
            "Re-emerges on Earth-616 as host of TheDailyBugle.net and broadcasts Mysterio's video unmasking Peter Parker in Times Square (Far From Home).",
            "Escalates his smear campaign throughout No Way Home—even forgetting Peter's name after Strange's spell while still railing against Spider-Man."
        ],
        "relationships": [
            {"with": "Peter Parker", "kind": "boss (96283) / media nemesis (616)", "effect": "Triggered the identity crisis that cracked open Earth-616's multiverse."}
        ],
        "status": "Active across Earth-616, Earth-96283, and the Spider-Verse.",
        "doomsday": "One of the only characters played by the exact same actor across 3+ live-action and animated realities.",
        "faction": "Legacy & Spider-Verse",
        "in_doomsday": False,
        "home_universe": "Earth-96283 / Earth-616",
        "power_tier": "Peak Hero / Tactician",
        "signature_moment": "Shouts across Times Square: 'Spider-Man's true name is—Peter Parker!'",
        "key_gear": "TheDailyBugle.net broadcast desk"
    },
    {
        "id": "vulture",
        "name": "Adrian Toomes",
        "aliases": ["Vulture"],
        "actors": [{"actor": "Michael Keaton", "films": ["Spider-Man: Homecoming", "Morbius"]}],
        "first_appearance": "Spider-Man: Homecoming",
        "role": "Working-class salvage contractor bankrupted by Damage Control who built a Chitauri-powered Exo-Suit, deduced Spider-Man's identity as Liz's prom date, and was mysteriously displaced into Sony's Earth-688B.",
        "abilities": "Winged Chitauri flight Exo-Suit, high-altitude vacuum sealed helmet, alien plasma weaponry, street-smart cunning.",
        "arc": [
            "Turns salvaged Battle of New York alien tech into a lucrative black-market arms empire (Homecoming).",
            "Realizes Peter Parker is Spider-Man on the drive to homecoming; spared by Peter after his suit explodes and refuses to reveal Peter's name to Mac Gargan in prison.",
            "Pulled out of Earth-616's prison cell by Strange's multiverse rift and deposited on Earth-688B, where he approaches Michael Morbius (Morbius)."
        ],
        "relationships": [
            {"with": "Peter Parker", "kind": "nemesis with mutual respect", "effect": "Honored Peter saving his life by protecting Peter's identity in prison."},
            {"with": "Michael Morbius", "kind": "Earth-688B contact", "effect": "Proof of cross-reality bleed between Earth-616 and Earth-688B."}
        ],
        "status": "Displaced on Earth-688B (Sony Spider-Man Universe).",
        "doomsday": "Living evidence that Doctor Strange's botched spell displaced people across separate realities.",
        "faction": "Legacy & Spider-Verse",
        "in_doomsday": False,
        "home_universe": "Earth-616 (displaced to Earth-688B)",
        "power_tier": "Peak Hero / Tactician",
        "signature_moment": "Turns to Peter in the car right as the traffic light shifts green, realizing his daughter's date is Spider-Man.",
        "key_gear": "Chitauri-Powered Vulture Wing Exo-Suit"
    },
    {
        "id": "mysterio",
        "name": "Quentin Beck",
        "aliases": ["Mysterio"],
        "actors": [{"actor": "Jake Gyllenhaal", "films": ["Spider-Man: Far From Home"]}],
        "first_appearance": "Spider-Man: Far From Home",
        "role": "Disgruntled former Stark Industries hologram designer (inventor of B.A.R.F.) who posed as an alternate-Earth superhero from 'Earth-833' to steal E.D.I.T.H. and posthumously exposed Peter Parker's identity.",
        "abilities": "Master theatrical manipulator, Stark B.A.R.F. holographic illusions paired with hundreds of weaponized E.D.I.T.H. combat drones.",
        "arc": [
            "Stages Elemental attacks across Europe using holographic projectors and deceives Nick Fury (Talos) and Peter Parker into handing over E.D.I.T.H. (Far From Home).",
            "Traps Spider-Man inside a nightmarish illusion gauntlet in Berlin before Peter trusts his 'Peter Tingle' (Spider-Sense) in London to dismantle the drone swarm.",
            "Mortally wounded by his own drone fire, yet his team leaks a doctored video framing Spider-Man for murder and revealing Peter Parker's name."
        ],
        "relationships": [
            {"with": "Peter Parker", "kind": "false mentor turned arch-foe", "effect": "His final frame-job directly set off the multiversal crisis of No Way Home."}
        ],
        "status": "Deceased in London (2024).",
        "doomsday": "His doctored broadcast indirectly triggered Strange's shattered multiverse spell.",
        "faction": "Legacy & Spider-Verse",
        "in_doomsday": False,
        "home_universe": "Earth-616 (MCU)",
        "power_tier": "Peak Hero / Tactician",
        "signature_moment": "Shatters Peter's sense of reality inside an abandoned Berlin warehouse using B.A.R.F. illusions.",
        "key_gear": "B.A.R.F. Holographic Projectors & Hijacked E.D.I.T.H. Drones"
    },
    {
        "id": "electro",
        "name": "Max Dillon",
        "aliases": ["Electro"],
        "actors": [{"actor": "Jamie Foxx", "films": ["The Amazing Spider-Man 2", "Spider-Man: No Way Home"]}],
        "first_appearance": "The Amazing Spider-Man 2",
        "role": "Lonely Oscorp electrical engineer transformed by genetically engineered electric eels into living electricity on Earth-120703—pulled into Earth-616 where an Arc Reactor supercharged him before Andrew Garfield's Spider-Man cured him.",
        "abilities": "Pure bio-electrical energy conversion, grid absorption, lightning blasts, flight along electrical currents.",
        "arc": [
            "Gains electric powers at Oscorp and clashes with Andrew Garfield's Spider-Man in Times Square before being overloaded at the power grid (Amazing Spider-Man 2).",
            "Pulled into Earth-616 moments before his death, absorbs cleaner Earth-616 power and steals Tony Stark's Arc Reactor to regain a glowing yellow star-mask form (No Way Home).",
            "Depowered by Doc Ock at the Statue of Liberty and shares a warm, forgiving reconciliation with his own Peter Parker before returning home cured."
        ],
        "relationships": [
            {"with": "Peter Parker (Earth-120703)", "kind": "reconciled adversary", "effect": "Learns Andrew Garfield's Spider-Man genuinely saw him as 'never a nobody'."}
        ],
        "status": "Returned cured to Earth-120703.",
        "doomsday": "Demonstrated how multiversal villains can be redeemed and returned to branched timelines.",
        "faction": "Legacy & Spider-Verse",
        "in_doomsday": False,
        "home_universe": "Earth-120703 (Webb)",
        "power_tier": "Alpha / Superhuman",
        "signature_moment": "Slots Tony Stark's Arc Reactor into his chest and remarks on the rich new energy of Earth-616.",
        "key_gear": "Bio-Electrical Physiology & Stolen Stark Arc Reactor"
    },
    {
        "id": "sandman",
        "name": "Flint Marko",
        "aliases": ["Sandman"],
        "actors": [{"actor": "Thomas Haden Church", "films": ["Spider-Man 3", "Spider-Man: No Way Home"]}],
        "first_appearance": "Spider-Man 3",
        "role": "Escaped convict desperate to pay for his sick daughter's medical care who fell into a particle-physics test pit on Earth-96283—gaining shape-shifting sand powers and later fighting alongside Earth-616 villains simply to go home.",
        "abilities": "Total molecular sand transformation, giant sandstorm stature, shape-shifting hammers/weapons, extreme physical invulnerability.",
        "arc": [
            "Accidentally kills Uncle Ben years prior, transforms into Sandman, and is ultimately forgiven by Tobey Maguire's Peter Parker (Spider-Man 3).",
            "Pulled into Earth-616 while permanently stuck in sand form, initially helps Tom Holland's Spider-Man before turning on him just to push the Macchina di Kadavus button and get home to his daughter (No Way Home).",
            "Cured back into human form at the Statue of Liberty and sent home to Earth-96283."
        ],
        "relationships": [
            {"with": "Peter Parker (Earth-96283)", "kind": "forgiven foe", "effect": "Shares one of superhero cinema's most poignant forgiveness arcs."}
        ],
        "status": "Returned cured to Earth-96283 to reunite with his daughter.",
        "doomsday": "Bridges Raimi's Earth-96283 directly into Earth-616's multiversal convergence.",
        "faction": "Legacy & Spider-Verse",
        "in_doomsday": False,
        "home_universe": "Earth-96283 (Raimi)",
        "power_tier": "Alpha / Superhuman",
        "signature_moment": "Slowly pulls his fragmented sand body together for the first time while reaching for his daughter's locket.",
        "key_gear": "Silicate molecular body"
    },
    {
        "id": "lizard",
        "name": "Dr. Curt Connors",
        "aliases": ["The Lizard"],
        "actors": [{"actor": "Rhys Ifans", "films": ["The Amazing Spider-Man", "Spider-Man: No Way Home"]}],
        "first_appearance": "The Amazing Spider-Man",
        "role": "Brilliant one-armed Oscorp geneticist on Earth-120703 whose cross-species reptile serum regrew his arm at the cost of his sanity—later pulled into Earth-616 and cured by the three Spider-Men.",
        "abilities": "Genius cross-species genetics, massive reptilian strength, razor claws, tail combat, rapid limb regeneration.",
        "arc": [
            "Injects himself with lizard DNA to regrow his missing arm and attempts to transform all of Manhattan into reptiles before Spider-Man disperses the antidote from Oscorp Tower (Amazing Spider-Man).",
            "Pulled into Earth-616 right before his cure, escapes Happy's truck, and battles at the Statue of Liberty (No Way Home).",
            "Cured back into Dr. Connors by Tom Holland and Andrew Garfield's Spider-Men before returning home to Earth-120703."
        ],
        "relationships": [
            {"with": "Peter Parker (Earth-120703)", "kind": "former mentor", "effect": "Worked directly with Richard Parker on cross-species genetics."}
        ],
        "status": "Returned cured to Earth-120703.",
        "doomsday": "Part of the Earth-120703 crossover bridged by No Way Home.",
        "faction": "Legacy & Spider-Verse",
        "in_doomsday": False,
        "home_universe": "Earth-120703 (Webb)",
        "power_tier": "Alpha / Superhuman",
        "signature_moment": "Warns Earth-616 Peter that trying to cure multiversal visitors carries deadly consequences.",
        "key_gear": "Cross-species reptile serum"
    },
    {
        "id": "carnage",
        "name": "Cletus Kasady",
        "aliases": ["Carnage"],
        "actors": [{"actor": "Woody Harrelson", "films": ["Venom (credits)", "Venom: Let There Be Carnage"]}],
        "first_appearance": "Venom",
        "role": "Sadistic Ravencroft serial killer on Earth-688B who bites Eddie Brock's hand and absorbs an aggressive crimson symbiote offspring—becoming the lethal red monster Carnage.",
        "abilities": "Crimson symbiote morphing into blades, tendrils, and tornadoes, immunity to standard gunfire, heightened chaos strength.",
        "arc": [
            "Summons Eddie Brock to San Quentin promising 'there's gonna be carnage' (Venom).",
            "Survives lethal injection when the crimson symbiote awakens inside his blood, freeing Frances Barrison (Shriek) for a cathedral wedding (Let There Be Carnage).",
            "Torn apart when Venom exploits the cathedral bell's sonic vibrations and realizes Cletus and Carnage were never truly symbiotic—devouring Carnage and biting off Cletus's head."
        ],
        "relationships": [
            {"with": "Eddie Brock & Venom", "kind": "symbiote offspring & nemesis", "effect": "Forced Eddie and Venom to mend their bond—right before Strange's spell pulled them to Earth-616."}
        ],
        "status": "Deceased on Earth-688B.",
        "doomsday": "His defeat immediately preceded Venom's brief multiverse hop to Earth-616 (leaving a symbiote drop behind).",
        "faction": "Legacy & Spider-Verse",
        "in_doomsday": False,
        "home_universe": "Earth-688B (Sony SSU)",
        "power_tier": "Alpha / Superhuman",
        "signature_moment": "Breaks out of his execution chamber roaring 'Let there be Carnage!'",
        "key_gear": "Crimson Carnage Symbiote"
    },
    {
        "id": "the-spot",
        "name": "Dr. Jonathan Ohnn",
        "aliases": ["The Spot"],
        "actors": [{"actor": "Jason Schwartzman", "films": ["Spider-Man: Across the Spider-Verse"]}],
        "first_appearance": "Spider-Man: Across the Spider-Verse",
        "role": "Former Alchemax collider scientist on Earth-1610B—accidentally covered in interdimensional dark-matter portals during Into the Spider-Verse—who evolves from 'villain of the week' into a terrifying multiverse-hopping nemesis.",
        "abilities": "Interdimensional dark-matter portal creation, multiversal travel between realities, black-hole energy absorption.",
        "arc": [
            "Mutated when Miles Morales blew up Kingpin's Super-Collider (and mocked after Miles hit him with a bagel!), loses his human face and family.",
            "Discovers he can leap cleanly across dimensions—visiting Earth-688B (Mrs. Chen's store) and Lego Earth-13122—before supercharging himself on Mumbattan's collider (Across the Spider-Verse).",
            "Ascends into a pitch-black cosmic threat heading back to Earth-1610B to kill Miles's father Jefferson Davis."
        ],
        "relationships": [
            {"with": "Miles Morales", "kind": "self-proclaimed arch-nemesis", "effect": "Created the spider that bit Miles—making them tangled multiversal anomalies."}
        ],
        "status": "Active as a supercharged multiversal threat heading into Beyond the Spider-Verse.",
        "doomsday": "Directly proved Sony's Earth-688B and animated Spider-Verse share one connected multiverse.",
        "faction": "Legacy & Spider-Verse",
        "in_doomsday": False,
        "home_universe": "Earth-1610B (Spider-Verse)",
        "power_tier": "Omega / Cosmic",
        "signature_moment": "Transforms into an ink-black cosmic silhouette declaring 'I'm going to take everything from you.'",
        "key_gear": "Interdimensional Dark-Matter Portals"
    },
    {
        "id": "peter-b-parker",
        "name": "Peter B. Parker",
        "aliases": ["Spider-Man (Earth-616B)", "Spider-Dad"],
        "actors": [{"actor": "Jake Johnson", "films": ["Spider-Man: Into the Spider-Verse", "Spider-Man: Across the Spider-Verse"]}],
        "first_appearance": "Spider-Man: Into the Spider-Verse",
        "role": "Jaded, sweatpants-wearing veteran Spider-Man from Earth-616B whose reluctant mentorship of Miles Morales heals his broken marriage with Mary Jane and makes him proud father to baby Mayday Parker.",
        "abilities": "22 years of seasoned Spider-Man combat, web-slinging mastery, quick tactical improvisation, world-class dad reflexes.",
        "arc": [
            "Pulled into Earth-1610B by Kingpin's collider; reluctantly teaches Miles Morales to leap of faith before returning home to reconcile with MJ (Into the Spider-Verse).",
            "Brings adorable web-crawling baby Mayday Parker into the Spider-Society on Nueva York (Across the Spider-Verse).",
            "Joins Gwen Stacy's rebel band to rescue Miles from Earth-42 and defy Miguel O'Hara's rigid Canon Event dogma."
        ],
        "relationships": [
            {"with": "Miles Morales", "kind": "mentor & surrogate older brother", "effect": "Credits Miles directly for giving him the courage to have Mayday."},
            {"with": "Mayday Parker & MJ", "kind": "daughter & wife", "effect": "His family symbolizes second chances across the Spider-Verse."}
        ],
        "status": "Active with Gwen Stacy's rescue band in the Spider-Verse.",
        "doomsday": "Heart of the Spider-Verse rebellion against fatalistic multiverse rules.",
        "faction": "Legacy & Spider-Verse",
        "in_doomsday": False,
        "home_universe": "Earth-616B (Spider-Verse)",
        "power_tier": "Alpha / Superhuman",
        "signature_moment": "Tells Miles in a pink bathrobe holding Mayday: 'You're the reason I had her.'",
        "key_gear": "Web-Shooters, Pink Bathrobe & Multiverse Gizmo"
    },
    {
        "id": "spider-punk",
        "name": "Hobie Brown",
        "aliases": ["Spider-Punk"],
        "actors": [{"actor": "Daniel Kaluuya", "films": ["Spider-Man: Across the Spider-Verse"]}],
        "first_appearance": "Spider-Man: Across the Spider-Verse",
        "role": "Anti-establishment British punk-rock Spider-Man from collage-animated Earth-138 who refuses to follow Miguel O'Hara's authoritarian Spider-Society, secretly crafts bootleg multiverse watches, and helps Miles escape.",
        "abilities": "Spider-powers, sonic electric-guitar combat, bootleg dimensional watch engineering, fearless anarchic flair.",
        "arc": [
            "Breaks down Mumbattan's forcefield alongside Miles and Gwen while mocking every label and rule (Across the Spider-Verse).",
            "Teaches Miles how to channel his palms to absorb energy—the exact technique that frees Miles from Miguel's containment cage—before tossing his own Spider-Society watch aside and quitting.",
            "Leaves Gwen a hand-built bootleg multiverse portal watch so she can assemble the team to rescue Miles."
        ],
        "relationships": [
            {"with": "Gwen Stacy & Miles Morales", "kind": "rebel ally", "effect": "Quietly engineered the escape plan that broke Miguel's grip on the Spider-Verse."}
        ],
        "status": "Active with Gwen's rebel team heading into Beyond the Spider-Verse.",
        "doomsday": "Built independent multiversal watch tech outside Spider-Society control.",
        "faction": "Legacy & Spider-Verse",
        "in_doomsday": False,
        "home_universe": "Earth-138 (Spider-Verse)",
        "power_tier": "Alpha / Superhuman",
        "signature_moment": "Quits the Spider-Society mid-chase and casually hands Gwen a working bootleg multiverse watch.",
        "key_gear": "Electric Guitar & Bootleg Multiverse Watch"
    },

    # === F. X-MEN, MUTANTS, SUPERNATURAL & LEGACY MULTIVERSE (11) ===
    {
        "id": "sabretooth",
        "name": "Victor Creed",
        "aliases": ["Sabretooth"],
        "actors": [
            {"actor": "Liev Schreiber", "films": ["X-Men Origins: Wolverine"]},
            {"actor": "Tyler Mane", "films": ["X-Men", "Deadpool & Wolverine"]}
        ],
        "first_appearance": "X-Men (2000)",
        "role": "Feral mutant predator—Logan's half-brother in Origins and Magneto's brutal enforcer in X-Men (2000)—who later reappears pruned inside the Void for a long-awaited rematch with Wolverine.",
        "abilities": "Accelerated healing factor, razor claws and fangs, animalistic tracking senses, superhuman strength.",
        "arc": [
            "Fights alongside Logan through a century of wars before joining Stryker's Team X and clashing with Wolverine on Three Mile Island (X-Men Origins: Wolverine).",
            "Serves in Magneto's Brotherhood on Liberty Island until Cyclops blasts him off the Statue of Liberty (X-Men, 2000).",
            "Resurfaces pruned in the Void working for Cassandra Nova—only for Variant Wolverine to swiftly behead him (Deadpool & Wolverine)."
        ],
        "relationships": [
            {"with": "Wolverine (Logan)", "kind": "brother & lifelong rival", "effect": "Embodies the feral beast Logan constantly fights not to become."}
        ],
        "status": "Killed in the Void (2024); Earth-10005 status altered by Days of Future Past.",
        "doomsday": "A classic Fox X-Men bridge connecting 2000's X-Men straight to Deadpool & Wolverine's Void.",
        "faction": "X-Men / 10005",
        "in_doomsday": False,
        "home_universe": "Earth-10005 (Fox X-Men)",
        "power_tier": "Alpha / Superhuman",
        "signature_moment": "Stalks out of the Void's red dust facing Hugh Jackman's yellow-suited Wolverine 24 years after X-Men (2000).",
        "key_gear": "Feral claws & regenerative mutant physiology"
    },
    {
        "id": "colossus",
        "name": "Piotr Rasputin",
        "aliases": ["Colossus"],
        "actors": [
            {"actor": "Stefan Kapičić", "films": ["Deadpool", "Deadpool 2", "Deadpool & Wolverine"]},
            {"actor": "Daniel Cudmore", "films": ["X2", "X-Men: The Last Stand", "X-Men: Days of Future Past"]}
        ],
        "first_appearance": "X2 (2003)",
        "role": "Gentle-hearted Russian X-Man who transforms his body into virtually indestructible organic steel—defending Xavier's School from Stryker and tirelessly trying to turn Deadpool into a noble X-Man.",
        "abilities": "Organic osmium-steel skin transformation, immense superhuman strength, near-total invulnerability, steadfast morality.",
        "arc": [
            "Helps evacuate Xavier's students during Stryker's raid and stands beside the X-Men against Magneto and future Sentinels (X2, Last Stand, Days of Future Past).",
            "Becomes Deadpool's long-suffering mentor alongside Negasonic Teenage Warhead, battling Angel Dust and Juggernaut (Deadpool, Deadpool 2).",
            "Celebrates Wade Wilson's birthday on Earth-10005 as one of the loved ones Wade fights to save from TVA pruning (Deadpool & Wolverine)."
        ],
        "relationships": [
            {"with": "Deadpool (Wade Wilson)", "kind": "reluctant mentor & friend", "effect": "Never stops believing Wade has a true hero inside him."}
        ],
        "status": "Active on Earth-10005.",
        "doomsday": "Lives on Earth-10005 alongside Wade, Vanessa, and Laura as the X-Men timeline collides with Earth-616.",
        "faction": "X-Men / 10005",
        "in_doomsday": False,
        "home_universe": "Earth-10005 (Fox X-Men)",
        "power_tier": "Alpha / Superhuman",
        "signature_moment": "Delivers a heartfelt speech about 'four or five moments' that make a hero while Deadpool interrupts him.",
        "key_gear": "Organic steel mutant form"
    },
    {
        "id": "cable",
        "name": "Nathan Summers",
        "aliases": ["Cable"],
        "actors": [{"actor": "Josh Brolin", "films": ["Deadpool 2"]}],
        "first_appearance": "Deadpool 2",
        "role": "Battle-scarred cybernetic mutant soldier from a fiery future timeline who uses a time-sliding device to hunt Russell Collins—until Deadpool's sacrifice saves Cable's wife and daughter without murder.",
        "abilities": "Cybernetic bionic arm & eye, tactical weaponry, energy shield, time-traveling wrist device.",
        "arc": [
            "Travels back in time from a bleak future to stop young pyrokinetic Russell from becoming the killer Firefist (Deadpool 2).",
            "Initially clashes with Deadpool before uniting with X-Force and Domino at the Ice Box and Essex House.",
            "Spends his final time-jump charge to slip a lead Skee-Ball token over Wade's heart, saving Wade's life—and unwittingly handing Wade the time device that draws TVA attention."
        ],
        "relationships": [
            {"with": "Deadpool (Wade Wilson)", "kind": "rival turned ally", "effect": "His time-travel device directly caused Wade's unauthorized timeline jumps before Deadpool & Wolverine."}
        ],
        "status": "Active on Earth-10005.",
        "doomsday": "His unauthorized time-sliding tech directly led Mr. Paradox and the TVA to abduct Wade Wilson.",
        "faction": "X-Men / 10005",
        "in_doomsday": False,
        "home_universe": "Earth-10005 (Fox X-Men)",
        "power_tier": "Alpha / Superhuman",
        "signature_moment": "Uses his very last time-travel charge to save Deadpool instead of returning home.",
        "key_gear": "Time-Sliding Device, Cybernetic Arm & Plasma Rifle"
    },
    {
        "id": "domino",
        "name": "Neena Thurman",
        "aliases": ["Domino"],
        "actors": [{"actor": "Zazie Beetz", "films": ["Deadpool 2"]}],
        "first_appearance": "Deadpool 2",
        "role": "Effortlessly cool mutant mercenary whose subconscious probability-manipulation power ('luck') lets her walk unharmed through catastrophic explosions as the sole surviving recruit of Wade's original X-Force drop.",
        "abilities": "Subconscious telekinetic probability manipulation ('luck'), martial arts, marksmanship, calm improvisation.",
        "arc": [
            "Answers Deadpool's X-Force job posting—while Wade insists luck 'isn't a superpower' (Deadpool 2).",
            "Strolls unscathed through a chaotic highway convoy ambush while every obstacle miraculously clears in her path.",
            "Helps rescue young Russell and the mutants of Essex House alongside Deadpool, Cable, and Colossus."
        ],
        "relationships": [
            {"with": "Deadpool & Cable", "kind": "X-Force teammates", "effect": "Single-handedly proved 'luck' is one of the strongest mutant powers on Earth-10005."}
        ],
        "status": "Active on Earth-10005.",
        "doomsday": "Surviving X-Force powerhouse on Earth-10005.",
        "faction": "X-Men / 10005",
        "in_doomsday": False,
        "home_universe": "Earth-10005 (Fox X-Men)",
        "power_tier": "Alpha / Superhuman",
        "signature_moment": "Casually lands right onto an inflatable panda while the rest of X-Force meets slapstick disaster.",
        "key_gear": "Probability-field mutant power & dual pistols"
    },
    {
        "id": "apocalypse",
        "name": "En Sabah Nur",
        "aliases": ["Apocalypse", "The First Mutant"],
        "actors": [{"actor": "Oscar Isaac", "films": ["X-Men: Apocalypse"]}],
        "first_appearance": "X-Men: Apocalypse",
        "role": "Ancient Egyptian mutant deity who accumulated dozens of mutant powers across millennia by transferring his consciousness into new hosts, awakening in 1983 to reshape Earth with his Four Horsemen.",
        "abilities": "Power amplification, molecular matter manipulation, telekinesis, teleportation, regenerative shielding, consciousness transfer.",
        "arc": [
            "Buried alive beneath a collapsing pyramid in 3600 BC by rebellious followers.",
            "Awakens in 1983 Cairo, recruits Magneto, Storm, Psylocke, and Angel as his Horsemen, and hijacks Xavier's Cerebro to launch every nuclear warhead into space (X-Men: Apocalypse).",
            "Disintegrated when Magneto and Storm defect and Xavier urges Jean Grey to unleash the full Phoenix Force."
        ],
        "relationships": [
            {"with": "Charles Xavier & Jean Grey", "kind": "nemesis", "effect": "Forcing Jean to unleash the Phoenix set up her Dark Phoenix crisis."}
        ],
        "status": "Destroyed in Cairo (1983, revised Earth-10005 timeline).",
        "doomsday": "Showcased the full planetary threat scale of Earth-10005's mutant mythology.",
        "faction": "X-Men / 10005",
        "in_doomsday": False,
        "home_universe": "Earth-10005 (Fox X-Men)",
        "power_tier": "Omega / Cosmic",
        "signature_moment": "Remodels all of Cairo into a massive obsidian pyramid with a wave of his hand.",
        "key_gear": "Celestial-inspired Egyptian armor & accumulated mutant powers"
    },
    {
        "id": "sebastian-shaw",
        "name": "Sebastian Shaw",
        "aliases": ["Black King of the Hellfire Club", "Klaus Schmidt"],
        "actors": [{"actor": "Kevin Bacon", "films": ["X-Men: First Class"]}],
        "first_appearance": "X-Men: First Class",
        "role": "Kinetic-energy-absorbing mutant mastermind who tortured young Erik Lehnsherr in 1944 to awaken his powers and engineered the 1962 Cuban Missile Crisis to ignite nuclear war and mutant supremacy.",
        "abilities": "Total absorption and redirection of kinetic, thermal, and nuclear energy (granting ageless immortality and explosive blasts).",
        "arc": [
            "Murders Erik Lehnsherr's mother in 1944 to force out Erik's magnetism, forging Magneto's lifelong rage (X-Men: First Class).",
            "Leads the Hellfire Club in 1962, absorbing nuclear reactor energy inside a custom submarine while wearing a telepathy-blocking helmet.",
            "Killed by Erik pushing his own Nazi Reichsmark coin straight through his skull—leaving Erik with Shaw's iconic telepathy-proof helmet."
        ],
        "relationships": [
            {"with": "Erik Lehnsherr (Magneto)", "kind": "tormentor & unwitting maker", "effect": "Gave Magneto both his darkest trauma and his signature helmet."}
        ],
        "status": "Deceased during the Cuban Missile Crisis (1962).",
        "doomsday": "Created the iconic telepathy-blocking helmet worn by Ian McKellen's Magneto heading into Avengers: Doomsday.",
        "faction": "X-Men / 10005",
        "in_doomsday": False,
        "home_universe": "Earth-10005 (Fox X-Men)",
        "power_tier": "Alpha / Superhuman",
        "signature_moment": "Calmly absorbs a live hand grenade blast between his palms without a scratch.",
        "key_gear": "Telepathy-Blocking Helmet (later Magneto's)"
    },
    {
        "id": "silver-surfer-norrin",
        "name": "Norrin Radd",
        "aliases": ["Silver Surfer (Earth-121698)", "Herald of Galactus"],
        "actors": [
            {"actor": "Doug Jones", "films": ["Fantastic Four: Rise of the Silver Surfer (body)"]},
            {"actor": "Laurence Fishburne", "films": ["Fantastic Four: Rise of the Silver Surfer (voice)"]}
        ],
        "first_appearance": "Fantastic Four: Rise of the Silver Surfer",
        "role": "Noble alien astronomer of Earth-121698 who sacrificed his freedom to serve as Galactus's silver-surfboarded Herald to spare his homeworld Zenn-La—before Sue Storm's mercy inspired him to defy his master.",
        "abilities": "Power Cosmic manipulation, faster-than-light surfboard travel, matter phasing, cosmic healing, energy projection.",
        "arc": [
            "Arrives on Earth-121698 carving global craters to prepare the planet for Galactus, clashing with the Human Torch and Doctor Doom (Rise of the Silver Surfer).",
            "Touched by Sue Storm's resemblance to his lost love Shalla-Bal—and her willingness to take a fatal spear meant for him—reclaims his board from Doom.",
            "Flies straight into the heart of Galactus to unleash his full Power Cosmic, saving Earth and surviving in deep space."
        ],
        "relationships": [
            {"with": "Sue Storm & Fantastic Four (121698)", "kind": "redeemers", "effect": "Resurrected Sue Storm before confronting Galactus."},
            {"with": "Shalla-Bal (Earth-828)", "kind": "multiversal counterpart / love", "effect": "Contrasts directly with Julia Garner's Shalla-Bal Herald on Earth-828!"}
        ],
        "status": "Alive in deep space (Earth-121698).",
        "doomsday": "Directly mirrors Earth-828's Shalla-Bal Silver Surfer ahead of the Fantastic Four convergence.",
        "faction": "Fantastic Four / 828",
        "in_doomsday": False,
        "home_universe": "Earth-121698 (Tim Story F4)",
        "power_tier": "Omega / Cosmic",
        "signature_moment": "Reclaims his silver board, restores Sue Storm to life, and flies headfirst into Galactus.",
        "key_gear": "Cosmic Surfboard & The Power Cosmic"
    },
    {
        "id": "ghost-rider",
        "name": "Johnny Blaze",
        "aliases": ["Ghost Rider", "Spirit of Vengeance"],
        "actors": [{"actor": "Nicolas Cage", "films": ["Ghost Rider", "Ghost Rider: Spirit of Vengeance"]}],
        "first_appearance": "Ghost Rider (2007)",
        "role": "Daredevil stunt motorcyclist of legacy continuity Earth-121347 who sold his soul to Mephistopheles to save his father—becoming the flaming-skulled bounty hunter of Hell, the Ghost Rider.",
        "abilities": "Hellfire manipulation, Penance Stare (burning sinners with all pain they inflicted), indestructible flaming Hell Cycle, mystical chain.",
        "arc": [
            "Makes a Faustian pact to cure his father's cancer, only for Mephistopheles to twist the deal and bind him to the demon Zarathos (Ghost Rider).",
            "Hunts Mephistopheles's rogue son Blackheart and defies his infernal master by keeping the Ghost Rider's power to protect the innocent.",
            "Protects young Danny from Roarke in Eastern Europe and purges his curse into blue angelic flame (Spirit of Vengeance)."
        ],
        "relationships": [
            {"with": "Mephisto / Mephistopheles", "kind": "infernal contractor", "effect": "Bridges Marvel's legacy supernatural corner with Mephisto's Earth-616 debut."}
        ],
        "status": "Active as the Spirit of Vengeance on Earth-121347.",
        "doomsday": "A beloved legacy Marvel film branch represented on the 3D Multiverse Tree.",
        "faction": "Legacy & Spider-Verse",
        "in_doomsday": False,
        "home_universe": "Earth-121347 (Ghost Rider)",
        "power_tier": "Omega / Cosmic",
        "signature_moment": "Rides his blazing Hell Cycle vertically up the glass facade of a skyscraper.",
        "key_gear": "Hell Cycle, Hellfire Chain & Penance Stare"
    },
    {
        "id": "howard-the-duck",
        "name": "Howard the Duck",
        "aliases": ["Interdimensional Waterfowl"],
        "actors": [{"actor": "Seth Green", "films": ["Guardians of the Galaxy", "Guardians of the Galaxy Vol. 2", "Avengers: Endgame", "Guardians of the Galaxy Vol. 3", "What If...?"]}],
        "first_appearance": "Howard the Duck (1986) / Guardians of the Galaxy (MCU)",
        "role": "Cigar-chomping, wisecracking anthropomorphic duck—subject of Marvel's very first 1986 theatrical feature—whose Earth-616 self escaped the Collector's Knowhere museum to fight at the Battle of Earth.",
        "abilities": "Quack-Fu martial arts, cosmic barroom savvy, heavy blaster proficiency, sheer absurdist resilience.",
        "arc": [
            "Pulled from Duckworld to Cleveland in Marvel's pioneering 1986 theatrical film (Earth-58470).",
            "On Earth-616, escapes Taneleer Tivan's exploded museum on Knowhere and hangs out on Contraxia (Guardians 1–2).",
            "Steps straight out of a Ravager portal wielding a giant blaster at the Battle of Earth—and later runs cards on Knowhere (Endgame, Vol. 3; marries Darcy Lewis in What If...?)."
        ],
        "relationships": [
            {"with": "The Guardians & Ravagers", "kind": "Knowhere neighbor", "effect": "Answers the call to fight Thanos's army in Endgame."},
            {"with": "Darcy Lewis (What If...?)", "kind": "multiversal spouse", "effect": "Fans' favorite wild multiverse romance in What If...? Season 3."}
        ],
        "status": "Active on Knowhere (Earth-616).",
        "doomsday": "Spans the entire 40-year timeline of The Convergence—from 1986's root film to 2026!",
        "faction": "Cosmic & Multiverse",
        "in_doomsday": False,
        "home_universe": "Earth-616 / Earth-58470",
        "power_tier": "Peak Hero / Tactician",
        "signature_moment": "Marches out of a golden Endgame portal carrying a blaster nearly as big as himself.",
        "key_gear": "Heavy Cosmic Blaster & Fedora"
    },
    {
        "id": "werewolf-by-night",
        "name": "Jack Russell",
        "aliases": ["Werewolf by Night"],
        "actors": [{"actor": "Gael García Bernal", "films": ["Werewolf by Night"]}],
        "first_appearance": "Werewolf by Night",
        "role": "Kind-hearted lycanthrope who infiltrates the Bloodstone monster-hunting competition specifically to rescue his captive friend Ted Sallis (Man-Thing).",
        "abilities": "Werewolf transformation (ferocious strength, speed, claws, heightened scent), resistance to lethal wounds, monster-hunting stealth.",
        "arc": [
            "Enters Bloodstone Manor posing as a veteran hunter with over 100 kills to secretly free Man-Thing from the maze (Werewolf by Night).",
            "Allies with estranged heir Elsa Bloodstone; forced into werewolf form by Verussa's Bloodstone relic, yet spares Elsa's life after recognizing her scent.",
            "Reunites peacefully with Ted in the misty woods over coffee and sushi."
        ],
        "relationships": [
            {"with": "Ted Sallis (Man-Thing)", "kind": "best friend", "effect": "Risked exposure and death inside Bloodstone Manor to free Ted."},
            {"with": "Elsa Bloodstone", "kind": "ally", "effect": "Spared Elsa mid-transformation, earning her lasting trust."}
        ],
        "status": "Active in the supernatural shadows of Earth-616 with Man-Thing.",
        "doomsday": "Core pillar of Earth-616's supernatural / Midnight Suns corner.",
        "faction": "Cosmic & Multiverse",
        "in_doomsday": False,
        "home_universe": "Earth-616 (MCU)",
        "power_tier": "Alpha / Superhuman",
        "signature_moment": "Sniffs Elsa's hand mid-lycanthrope rage, remembers their pact, and leaps away into the night.",
        "key_gear": "Lycanthrope Curse"
    },
    {
        "id": "elsa-bloodstone",
        "name": "Elsa Bloodstone",
        "aliases": ["Heir to the Bloodstone"],
        "actors": [{"actor": "Laura Donnelly", "films": ["Werewolf by Night"]}],
        "first_appearance": "Werewolf by Night",
        "role": "Sharp-tongued, estranged daughter of monster hunter Ulysses Bloodstone who braves her stepmother's lethal hunt to claim her family's mystical red gem and reject blind monster slaughter.",
        "abilities": "Master close-quarters combatant, monster-hunting weaponry, mystical empowerment & protection via the Bloodstone.",
        "arc": [
            "Returns to Bloodstone Manor after twenty years to claim the Bloodstone relic over her cruel stepmother Verussa's objections (Werewolf by Night).",
            "Teams up with Jack Russell to free Ted (Man-Thing), slays rival hunters in close combat, and stands fearless before Jack's werewolf form.",
            "Inherits both the glowing red Bloodstone and Bloodstone Manor as the MCU transitions from monochrome into vivid color."
        ],
        "relationships": [
            {"with": "Jack Russell (Werewolf by Night)", "kind": "ally", "effect": "Broke her family's creed of killing every monster on sight."}
        ],
        "status": "Mistress of Bloodstone Manor & keeper of the Bloodstone on Earth-616.",
        "doomsday": "Controls one of Earth-616's most potent supernatural relics.",
        "faction": "Cosmic & Multiverse",
        "in_doomsday": False,
        "home_universe": "Earth-616 (MCU)",
        "power_tier": "Peak Hero / Tactician",
        "signature_moment": "Slips the glowing crimson Bloodstone ring onto her finger as color floods Bloodstone Manor.",
        "key_gear": "The Bloodstone Relic"
    },
]

# --- 23 Missing Wikimedia Commons Actor Portraits ---
NEW_ACTOR_FILES = {
    "Clancy Brown": ("clancy-brown", "Clancy Brown by Gage Skidmore 2.jpg", "https://en.wikipedia.org/wiki/Clancy_Brown"),
    "Stellan Skarsgård": ("stellan-skarsgard", "Stellan Skarsgård-9707 (cropped).jpg", "https://en.wikipedia.org/wiki/Stellan_Skarsg%C3%A5rd"),
    "Clark Gregg": ("clark-gregg", "ClarkGregg-byPhilipRomano.jpg", "https://en.wikipedia.org/wiki/Clark_Gregg"),
    "Cobie Smulders": ("cobie-smulders", "Cobie Smulders by Gage Skidmore 3.jpg", "https://en.wikipedia.org/wiki/Cobie_Smulders"),
    "John Slattery": ("john-slattery", "JohnSlattery-byPhilipRomano.jpg", "https://en.wikipedia.org/wiki/John_Slattery"),
    "Dominic Cooper": ("dominic-cooper", "Dominic Cooper by Gage Skidmore.jpg", "https://en.wikipedia.org/wiki/Dominic_Cooper"),
    "J. K. Simmons": ("j-k-simmons", "JK Simmons at the 2024 Toronto International Film Festival (cropped).jpg", "https://en.wikipedia.org/wiki/J._K._Simmons"),
    "Martin Freeman": ("martin-freeman", "Martin Freeman-5341.jpg", "https://en.wikipedia.org/wiki/Martin_Freeman"),
    "Toby Jones": ("toby-jones", "Toby Jones - EmpireOfLightBFI121022 (30 of 33) (52448062684).jpg", "https://en.wikipedia.org/wiki/Toby_Jones"),
    "David Kaye": ("david-kaye", "David Kaye at Fan Expo Anaheim 2026.jpg", "https://en.wikipedia.org/wiki/David_Kaye_(voice_actor)"),
    "Stefan Kapičić": ("stefan-kapicic", "Stefan Kapicic by Gage Skidmore.jpg", "https://en.wikipedia.org/wiki/Stefan_Kapi%C4%8Di%C4%87"),
    "Doug Jones": ("doug-jones", "Doug Jones at San Diego Comic Con 2026-1.jpg", "https://en.wikipedia.org/wiki/Doug_Jones_(actor)"),
    "Seth Green": ("seth-green", "Seth Green at San Diego Comic Con 2026-3 (cropped).jpg", "https://en.wikipedia.org/wiki/Seth_Green"),
    "Jaimie Alexander": ("jaimie-alexander", "Jaimie Alexander, London, 2013 (tone).jpg", "https://en.wikipedia.org/wiki/Jaimie_Alexander"),
    "Karl Urban": ("karl-urban", "Karl Urban by Gage Skidmore 3.jpg", "https://en.wikipedia.org/wiki/Karl_Urban"),
    "Christopher Eccleston": ("christopher-eccleston", "Christopher Eccleston Photo Op GalaxyCon Louisville 2019.jpg", "https://en.wikipedia.org/wiki/Christopher_Eccleston"),
    "Kerry Condon": ("kerry-condon", "Kerry Condon at TIFF 2025.jpg", "https://en.wikipedia.org/wiki/Kerry_Condon"),
    "Laurence Fishburne": ("laurence-fishburne", "Laurence Fishburne at 53rd Saturn Awards 2026.jpg", "https://en.wikipedia.org/wiki/Laurence_Fishburne"),
    "Rosemary Harris": ("rosemary-harris", "Rosemary Harris Spiderman 2007 Shankbone.jpg", "https://en.wikipedia.org/wiki/Rosemary_Harris"),
    "Sally Field": ("sally-field", "Sally Field - Grauman's Egyptian Theatre - Norma Rae.jpg", "https://en.wikipedia.org/wiki/Sally_Field"),
    "Tyler Mane": ("tyler-mane", "Tyler Mane 2014 (cropped).jpg", "https://en.wikipedia.org/wiki/Tyler_Mane"),
    "Daniel Cudmore": ("daniel-cudmore", "Daniel Cudmore Photo Op GalaxyCon Louisville 2019.jpg", "https://en.wikipedia.org/wiki/Daniel_Cudmore"),
    "Ross Marquand": ("ross-marquand", "Ross Marquand Dragon Con September 5 2026 0760.JPG", "https://en.wikipedia.org/wiki/Ross_Marquand"),
}

# --- Curated Wikipedia In-Character Stills for New Characters ---
NEW_CHAR_FILES = {
    "odin": ("Anthony Hopkins as Odin in Thor poster.jpg", "Odin (Marvel Comics)"),
    "frigga": ("Rene Russo as Frigga.jpg", "Frigga (character)"),
    "surtur": ("Surtur in Thor Ragnarok.jpg", "Surtur (character)"),
    "jane-foster": ("Jane Foster as Mighty Thor.jpg", "Jane Foster (Marvel Cinematic Universe)"),
    "heimdall": ("Idris Elba as Heimdall.jpg", "Heimdall (character)"),
    "hela": ("Cate Blanchett as Hela.jpg", "Hela (character)"),
    "gorr": ("Gorr the god butcher.jpg", "Gorr the God Butcher"),
    "grandmaster": ("Thunderbolts Vol 1 102 Textless.jpg", "Grandmaster (Marvel Comics)"),
    "korg": ("Korg in Thor Ragnarok.jpg", "Korg (character)"),
    "erik-selvig": ("Stellan Skarsgård as Erik Selvig.jpg", "Erik Selvig"),
    "lady-sif": ("Sif (Marvel comics) cover.jpg", "Sif (character)"),
    "skurge": ("Skurge.png", "Executioner (character)"),
    "malekith": ("Malekith the Accursed Profile.jpg", "Malekith the Accursed"),
    "phil-coulson": ("Clark Gregg as Phil Coulson.jpg", "Phil Coulson"),
    "maria-hill": ("Mariahill.PNG", "Maria Hill"),
    "howard-stark": ("Howard Stark (Earth-616) from S.H.I.E.L.D. Vol 1 1 page 03.jpg", "Howard Stark"),
    "obadiah-stane": ("Iron Monger (Obadiah Stane).png", "Iron Monger"),
    "red-skull": ("Red Skull (Johann Shmidt).png", "Red Skull"),
    "arnim-zola": ("Arnim Zola.PNG", "Arnim Zola"),
    "abomination": ("Abomination (Emil Blonsky).png", "Abomination (character)"),
    "hank-pym": ("Hank pym 1.jpg", "Hank Pym"),
    "janet-van-dyne": ("AVEN071.jpg", "Wasp (character)"),
    "jimmy-woo": ("AOATLAS001 COV.jpg", "Jimmy Woo"),
    "drax": ("Dave Bautista as Drax.jpg", "Drax (Marvel Cinematic Universe)"),
    "groot": ("Vin Diesel as Groot.jpeg", "Groot (Marvel Cinematic Universe)"),
    "mantis": ("Pom Klementieff as Mantis.jpg", "Mantis (Marvel Cinematic Universe)"),
    "yondu": ("Yondu2cover.png", "Yondu"),
    "ronan": ("Ronan the Accuser design.jpg", "Ronan the Accuser"),
    "ego": ("Egoplanet.PNG", "Ego the Living Planet"),
    "high-evolutionary": ("HighEvoAnniConquest.jpg", "High Evolutionary"),
    "adam-warlock": ("Guardians-17.jpg", "Adam Warlock"),
    "talos": ("Talos (Earth-616) from Incredible Hulk Vol 1 419 001.jpg", "Talos the Untamed"),
    "sersi": ("Sersi 2.jpg", "Sersi"),
    "ikaris": ("Eternals v4.jpg", "Ikaris"),
    "thena": ("Etrnlsv2003 cvr.jpg", "Thena"),
    "arishem": ("Celestial 4th host.jpg", "Celestial (comics)"),
    "killmonger": ("Black Panther Vol4 37.jpg", "Erik Killmonger"),
    "everett-ross": ("Everett K Ross BP 6.png", "Everett K. Ross"),
    "ulysses-klaue": ("FantasticFour 056.jpg", "Klaw (character)"),
    "ancient-one": ("The Ancient One by artist Carl Potts.jpg", "Ancient One"),
    "karl-mordo": ("Baron Mordo.png", "Baron Mordo"),
    "wenwu": ("Mandarin (Marvel Comics character circa 2011).png", "Mandarin (character)"),
    "trevor-slattery": ("Ben Kingsley as Trevor Slattery.jpeg", "Trevor Slattery"),
    "taskmaster": ("Cover of Avengers-196.jpg", "Taskmaster (character)"),
    "aunt-may": ("May Reilly-Parker.png", "Aunt May"),
    "j-jonah-jameson": ("J. Jonah Jameson.png", "J. Jonah Jameson"),
    "vulture": ("Vulture (Adrian Toomes).png", "Vulture (Marvel Comics)"),
    "mysterio": ("Mysterio.png", "Mysterio"),
    "electro": ("Electro - Alex Ross.jpg", "Electro (Marvel Comics)"),
    "sandman": ("Sandman (Marvel Comics character).png", "Sandman (Marvel Comics)"),
    "lizard": ("Lizard (Curt Connors).png", "Lizard (character)"),
    "carnage": ("Carnage (Marvel Comics character).png", "Carnage (character)"),
    "the-spot": ("SVTU-3.jpg", "Spot (Marvel Comics)"),
    "peter-b-parker": ("Web of Spider-Man Vol 1 129-1.png", "Spider-Man"),
    "spider-punk": ("Spider-Punk (Hobart Brown).jpg", "Spider-Punk"),
    "sabretooth": ("Sabretooth (Victor Creed).png", "Sabretooth (character)"),
    "colossus": ("Colossus-AvX Consequences.jpg", "Colossus (character)"),
    "cable": ("Cable (Nathan Summers).png", "Cable (character)"),
    "domino": ("Domino (Neena Thurman).png", "Domino (character)"),
    "apocalypse": ("Apocalypse (En Sabah Nur - circa 2009).jpg", "Apocalypse (character)"),
    "sebastian-shaw": ("SHAW.jpg", "Sebastian Shaw (character)"),
    "silver-surfer-norrin": ("Silver Surfer.png", "Silver Surfer"),
    "ghost-rider": ("GhostRiderCVR001b.jpg", "Ghost Rider (Johnny Blaze)"),
    "howard-the-duck": ("Howard the Duck.png", "Howard the Duck"),
    "werewolf-by-night": ("Jack-Russell-WbN.webp", "Werewolf by Night"),
    "elsa-bloodstone": ("Elsa Bloodstone.png", "Elsa Bloodstone"),
}


def strip_html(text: str) -> str:
    if not text:
        return ""
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", "", text))).strip()


def api_json(host: str, params: dict) -> dict:
    url = f"https://{host}/w/api.php?" + urllib.parse.urlencode({**params, "format": "json"})
    for attempt in range(4):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=16) as resp:
                return json.loads(resp.read().decode())
        except urllib.error.HTTPError as e:
            if e.code == 429 and attempt < 3:
                time.sleep(2.5 * (attempt + 1))
                continue
            raise
        except Exception:
            if attempt == 3:
                raise
            time.sleep(1.2 * (attempt + 1))
    return {}


def batch_imageinfo(host: str, file_names: list, thumb_w: int = 440) -> dict:
    """Resolve metadata + thumb URLs for up to 30 files per API call."""
    out = {}
    for i in range(0, len(file_names), 25):
        chunk = file_names[i:i + 25]
        d = api_json(host, {
            "action": "query",
            "titles": "|".join(f"File:{f}" for f in chunk),
            "prop": "imageinfo",
            "iiprop": "url|extmetadata",
            "iiurlwidth": thumb_w,
            "redirects": 1,
        })
        norm = {n["to"]: n["from"] for n in d.get("query", {}).get("normalized", [])}
        redir = {r["to"]: r["from"] for r in d.get("query", {}).get("redirects", [])}
        for pid, p in d.get("query", {}).get("pages", {}).items():
            if not p.get("imageinfo"):
                continue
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
            title = p.get("title", "")
            # Trace back to requested name(s)
            keys = {title.replace("File:", "")}
            t1 = redir.get(title, title)
            keys.add(t1.replace("File:", ""))
            t2 = norm.get(t1, t1)
            keys.add(t2.replace("File:", ""))
            info = {
                "url": ii.get("thumburl") or ii.get("url"),
                "descriptionurl": ii.get("descriptionurl", ""),
                "file_name": title.replace("File:", ""),
                "credit": best_credit,
                "license": lic,
            }
            for k in keys:
                out[k] = info
        time.sleep(0.5)
    return out


def download_opt(url: str, dest: Path, max_dim: int = 280):
    tmp = dest.with_suffix(".tmp_dl")
    for attempt in range(4):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=22) as resp:
                tmp.write_bytes(resp.read())
            break
        except urllib.error.HTTPError as e:
            if e.code == 429 and attempt < 3:
                time.sleep(3.0 * (attempt + 1))
                continue
            raise
        except Exception:
            if attempt == 3:
                raise
            time.sleep(1.5 * (attempt + 1))
    try:
        subprocess.run(
            ["ffmpeg", "-y", "-loglevel", "error", "-i", str(tmp),
             "-vf", f"scale='min({max_dim},iw)':'min({max_dim},ih)':force_original_aspect_ratio=decrease",
             "-q:v", "4", "-frames:v", "1", str(dest)],
            check=True,
        )
    finally:
        tmp.unlink(missing_ok=True)


def main():
    # 1. Update Knowledge Base JSON
    kb = json.loads(KB_PATH.read_text())
    existing_ids = {c["id"] for c in kb["characters"]}

    # Unify 2 tiny duplicate faction spellings on existing records
    for c in kb["characters"]:
        if c.get("faction") == "Spider-Verse & Legacy":
            c["faction"] = "Legacy & Spider-Verse"
        elif c.get("faction") == "TVA & Multiverse":
            c["faction"] = "TVA & Yggdrasil"
        # Move Thor, Loki, Valkyrie to Asgard & Nine Realms? No—keep Thor/Loki in their Doomsday/Avengers/TVA homes,
        # and keep the new Asgard realm group crisp!

    added = 0
    for ch in NEW_CHARACTERS:
        if ch["id"] not in existing_ids:
            kb["characters"].append(ch)
            existing_ids.add(ch["id"])
            added += 1

    kb["meta"]["counts"]["characters"] = len(kb["characters"])
    KB_PATH.write_text(json.dumps(kb, indent=2, ensure_ascii=False) + "\n")
    print(f"Step 1: Added {added} characters -> total {len(kb['characters'])} characters in KB.")

    # 2. Fetch 23 new Commons actor portraits
    ms = json.loads(MS_PATH.read_text())
    ms.setdefault("actors", {})
    ms.setdefault("characters", {})

    needed_actors = {k: v for k, v in NEW_ACTOR_FILES.items() if k not in ms["actors"] or not (ROOT / ms["actors"][k]["path"]).exists()}
    print(f"\nStep 2: Resolving {len(needed_actors)} new Wikimedia Commons actor portraits...")
    if needed_actors:
        actor_infos = batch_imageinfo("commons.wikimedia.org", [v[1] for v in needed_actors.values()], thumb_w=540)
        for aname, (slug, fname, wpage) in needed_actors.items():
            info = actor_infos.get(fname) or actor_infos.get(fname.replace(" ", "_"))
            if not info or not info.get("url"):
                print(f"  MISS actor {aname}: {fname}")
                continue
            dest = ACTOR_DIR / f"{slug}.jpg"
            try:
                download_opt(info["url"], dest, max_dim=300)
                ms["actors"][aname] = {
                    "path": f"assets/actors/{slug}.jpg",
                    "wiki_page": wpage,
                    "file_page": info["descriptionurl"] or f"https://commons.wikimedia.org/wiki/File:{urllib.parse.quote(info['file_name'].replace(' ', '_'))}",
                    "file_name": info["file_name"],
                    "credit": info["credit"],
                    "license": info["license"],
                }
                print(f"  OK actor  {aname:24s} <- {info['file_name']} ({info['license']})")
            except Exception as e:
                print(f"  ERR actor {aname}: {e}")
            time.sleep(0.55)

    # 3. Fetch ~66 new Wikipedia in-character stills
    by_id = {c["id"]: c for c in kb["characters"]}
    needed_chars = {cid: v for cid, v in NEW_CHAR_FILES.items() if cid not in ms["characters"] or not (ROOT / ms["characters"][cid]["path"]).exists()}
    print(f"\nStep 3: Resolving {len(needed_chars)} new Wikipedia in-character stills...")
    if needed_chars:
        char_infos = batch_imageinfo("en.wikipedia.org", [v[0] for v in needed_chars.values()], thumb_w=420)
        ok_c = 0
        miss_c = []
        for cid, (fname, wtitle) in needed_chars.items():
            info = char_infos.get(fname) or char_infos.get(fname.replace(" ", "_"))
            if not info or not info.get("url"):
                miss_c.append((cid, fname))
                print(f"  MISS char {cid:22s}: {fname}")
                continue
            dest = CHAR_DIR / f"{cid}.jpg"
            try:
                download_opt(info["url"], dest, max_dim=280)
                ms["characters"][cid] = {
                    "path": f"assets/characters/{cid}.jpg",
                    "name": by_id[cid]["name"],
                    "wiki_page": f"https://en.wikipedia.org/wiki/{urllib.parse.quote(wtitle.replace(' ', '_'))}",
                    "file_page": info["descriptionurl"] or f"https://en.wikipedia.org/wiki/File:{urllib.parse.quote(info['file_name'].replace(' ', '_'))}",
                    "file_name": info["file_name"],
                    "credit": info["credit"],
                    "license": info["license"],
                }
                ok_c += 1
                print(f"  OK char   {cid:22s} <- {info['file_name']}")
            except Exception as e:
                miss_c.append((cid, str(e)))
                print(f"  ERR char  {cid:22s}: {e}")
            time.sleep(0.55)
        print(f"  Character stills added: {ok_c}, missed: {len(miss_c)}")

    ms["actors"] = dict(sorted(ms["actors"].items()))
    ms["characters"] = dict(sorted(ms["characters"].items()))
    ms["counts"]["actors"] = len(ms["actors"])
    ms["counts"]["characters"] = len(ms["characters"])
    MS_PATH.write_text(json.dumps(ms, indent=2, ensure_ascii=False) + "\n")
    print(f"\nDONE! Total KB Characters: {len(kb['characters'])}, Actors: {len(ms['actors'])}, Character Stills: {len(ms['characters'])}")


if __name__ == "__main__":
    main()
