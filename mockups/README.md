# Icarus Atlas — Theme Mockups

Three interactive theme candidates for the galaxy UI. Open any file directly in a browser.

| File | Theme | Mood |
|------|-------|------|
| `theme-a-olympian-gold.html` | Olympian Gold | Museum-like, classical serif, gold on deep space, Greek key motifs |
| `theme-b-aether-nebula.html` | Aether Nebula | Vivid nebula colors, glassmorphism panels, neon type-coded glows |
| `theme-c-celestial-atlas.html` | Celestial Atlas | Antique star chart, engraved astrolabe rings, footnote citations |

All three share the same interaction prototype (`shared/atlas-data.js`):

- **Hover a star** — summary card with type, domains, story excerpt and relations; relation lines light up.
- **Click a star** — camera "travels" to it (zoom animation); `Esc` or the back button returns.
- **Lens switcher** (top bar) — switch between Hesiod, Homer and Consensus to see Aphrodite's parentage (and her relation lines) change per source.

These are throwaway design artifacts; the real app implements the chosen direction in Next.js + React Three Fiber.

## Character page mockups (round 2)

Three interaction concepts for the `/character/[id]` detail page, all in the decided Aether Nebula + classical serif theme. Open in a browser; everything labeled is clickable.

| File | Concept | Signature interaction |
|------|---------|-----------------------|
| `character-page-a-codex.html` | Codex | Source-lens tabs rewrite the story live; epithet pills reveal meanings; disputed paragraphs badged |
| `character-page-b-orrery.html` | Orrery | Bonds orbit the character as live stars; hover pauses the heavens; Hesiod/Homer toggle re-lights the disputed parent orbit |
| `character-page-c-tapestry.html` | Tapestry | Artwork hero; story as expandable chapter cards with source seals; "poets disagree" duel where hovering one author dims the other |
| `character-page-d-final.html` | **Codex + Orrery (merged, current direction)** | ONE global "told after" lens controls everything; orbit rings are relation categories (parents / children / loves / wars & allies); ring chips reveal name lists on click; citations live in hover footnotes, not in the prose |

Design rules locked in round 2 feedback: the source authors appear in exactly ONE place (the lens); the page reads as a single coherent story under the chosen lens; crowded relation sets are revealed on demand, never listed permanently.

## Character page mockups (round 3)

Three fresh directions for `/character/[id]`, all honoring the round-2 locked rules (one lens, hover-footnote citations, ⚖ disputes). Sample figure: Perseus.

| File | Concept | Signature idea |
|------|---------|----------------|
| `character-page-e-marginalia.html` | Codex Marginalia | An illuminated manuscript: one unbroken reading column, citations as engraved sidenotes aligned to their paragraph (the note in view lights up); bonds as a quiet constellation strip under the hero; the lens fades paragraphs out instead of reflowing |
| `character-page-f-observatory.html` | Observatory | The page IS the sky: full-bleed orbit system with parallax nebula; the codex floats as one glass pane that scrolls internally; reading dims the heavens; hover halts the orbits and names the body |
| `character-page-g-atlas-plate.html` | Atlas Plate | An engraved sheet from a celestial atlas: framed plate with corner ticks, sticky roman-numeral contents that follows scroll, genealogy as a leadered table, citations set as colophons under each paragraph |

## Character page mockups (round 4 — E × F mixes)

Round-3 feedback: Marginalia (E) and Observatory (F) both landed; round 4 blends them at three different ratios. Same locked rules, same sample figure (Perseus).

| File | Mix | Signature idea |
|------|-----|----------------|
| `character-page-h-skylight-folio.html` | Skylight Folio (F hero, E body) | The bonds orbit the NAME itself — a full-bleed helio hero; scrolling draws a veil over the heavens and hands the page to the manuscript column with margin sidenotes |
| `character-page-i-split-codex.html` | Split Codex (50 / 50) | Half sky, half open illuminated column — and they answer each other: hover a paragraph and its stars flare; hover a star and its paragraphs are cued |
| `character-page-j-orbit-margin.html` | Orbit Margin (E page, F companion) | The observatory shrunk into a sticky mini-orrery riding the left margin; it follows the tale — the stars of the paragraph you are reading burn, the rest recede |

## Character page mockups (round 5 — the story-page language)

Round-4 feedback: none of the E × F mixes fully landed; instead, retell the character codex in the myth page's APPROVED language (story concept F — Marquee & Path, now shipped on `/story/[id]`).

| File | Concept | Signature idea |
|------|---------|----------------|
| `character-page-k-codex-marquee.html` | **Codex Marquee** | Identity, the "told after" lens, bonds (as a dramatis-personae list with type-colored stars) and the registers fold into the sticky gold marquee card; the life marches down the igniting spine in passages; hovering a bond lights every mention in the prose — one design language across character and myth pages. Round-5b feedback kept the beloved mini-orrery: it rides the card as the **codex seal** under the identity block — the bonds in slow orbit, following the tale (the passage under your eyes decides which stars burn), flaring when you hover its bond row, naming itself on hover |

## Navbar concepts (round 1)

The atlas has one nav (MainNav, the three doors) but it only shows on some surfaces — desktop codex pages carry no nav or search at all. One file, three concepts; toggle A / B / C bottom-right and scroll to feel each bar over both surfaces it must serve (immersive canvas + long codex page).

| Concept | Idea | Scroll behaviour |
|---------|------|------------------|
| **A — Atlas Bar** | Classic fixed glass masthead: brand left, the three doors centered, search ⌘K + settings right; codex pages add a breadcrumb strip that scrolls away | Transparent over the canvas, glass deepens once the page moves |
| **B — Floating Dock** | Detached centered pill (glyph · doors · ⌘K), back arrow and settings as floating corner pills — minimum sky occlusion | Steps aside on scroll-down, returns on scroll-up |
| **C — Editorial Masthead** | Newspaper-style: centered ✦ ICARUS ATLAS ✦ wordmark flanked by the doors, hairline breadcrumb row above | Breadcrumb row folds away and the wordmark condenses past the fold |

**Decision (2026-07-09): A as the backbone with B's step-aside scroll behaviour — shipped as the global `AtlasBar` (+ `CrumbBar` breadcrumb strip on codex pages, `GlobalOverlays` for ⌘K everywhere).**

## City page concepts (round 1 — the codex-marquee family)

Three directions for `/city/[id]` in the shipped design language, all on real Thebes data (19 reigns, 5 ⚖ disputes, 101 residents, Pleiades 541138). Each mockup includes the shipped AtlasBar + crumb for context.

| File | Concept | Signature idea |
|------|---------|----------------|
| `city-page-a-dynasty-spine.html` | **Dynasty Spine** | The family standard: gold marquee (identity, "her sky in miniature" seal, live reign index, registers) beside the succession marching down the igniting spine — a dynasty read like a tale; starred kings link to their codices |
| `city-page-b-gazetteer.html` | **Gazetteer Plate** | The archival voice: survey-chart hero (the city star under crosshair ticks, coast lines, coordinates), plate-meta identity band, and the succession as an engraved leadered table with teller refs; sticky roman contents |
| `city-page-c-seven-gates.html` | **Seven Gates** | The city as a crossroads, not a document: ceremonial identity under the pulsing city-star, three temple gates with meander lintels — LINEAGE (mini-spine preview), HER SKY (drifting starfield), MYTHS (tale list) — and the notable dwellers hung as a constellation strip |

**Decision (2026-07-09): A with C's gates folded beneath — shipped on `/city/[id]` as `CityTheatre` (marquee + seal of real dwellers + reign spine) + `CityGates` (HER SKY · MYTHS SET HERE · ON THE MAP; the lineage gate dropped as self-referential).**

## Story page mockups (round 1)

Three directions for `/story/[id]`. No lens here by design — the lens lives only on the character Poets tab; story sourcing stays in hover footnotes, ⚖ and the "Told in" block. Sample tale: Daedalus and Icarus.

| File | Concept | Signature idea |
|------|---------|----------------|
| `story-page-a-starpath.html` | Star Path | The tale as a voyage: chapters are stars on a constellation line that fills and ignites as you read past it; places dock onto the chapter where they enter the story |
| `story-page-b-playbill.html` | Playbill | The myth as a night at the theatre: gold-ruled programme, dramatis personae before the tale, chapters as acts split by meander ornaments; hovering a player illuminates them through every act |
| `story-page-c-lectern.html` | Lectern | A reader's desk: sticky companion rail (story map with progress, cast, scenes, tellers) beside one unbroken prose column; chapters open under huge ghost numerals; the rail follows your reading |

## Story page mockups (round 2 — A × B mixes)

Round-1 feedback: Star Path (A) and Playbill (B) both landed; round 2 blends them at three different ratios. Still no lens on story pages by design. Same sample tale (Daedalus and Icarus).

| File | Mix | Signature idea |
|------|-----|----------------|
| `story-page-d-illuminated-programme.html` | Illuminated Programme (B sheet, A spine) | The gold-ruled playbill kept whole — personae first, meanders, colophon — but the acts march down an igniting constellation spine with ports of call; the terminal star closes as · EXEUNT · |
| `story-page-e-skybill.html` | Sky Bill (A body, B voice) | The programme dissolved into the open sky: the dramatis personae hang as a cast constellation; hover a player and their name lights in the prose while their acts are ringed on the spine |
| `story-page-f-marquee-path.html` | Marquee & Path (side by side) | The playbill folds into a sticky gold marquee card riding beside the star path; its act list is live — the act under your eyes glows on the card while its star burns on the spine |

## Art door concept (round 1)

A fourth door beside Galaxy, Lands and Myths, gathering the Legacy artworks into one place. One file, on real data: `shared/loom-works.js` holds the 1,715 unique works of `data/culture` and `data/story-culture`, with images hot-linked from Wikimedia Commons (the first open takes about a minute while the cloth weaves itself; a real build would bake the thumbnails into one atlas).

| File | Concept | Signature idea |
|------|---------|----------------|
| `art-loom.html` | **The Loom** | Every work is a tile in one hanging cloth, woven from the beam down like a Greek warp-weighted loom: across, the sagas in Spindle order and colour; down, the centuries; a band's width is how much that age cared. Clay loom weights light a saga, a gold-mended tear marks the thin medieval rows, gold threads stitch one gesture across centuries (Patterns), and the weave dissolves into the painting as you zoom. Saga links and medium are heuristic in this mockup |

**Decision (2026-11-01): The Loom is the fourth door — plan in docs/LOOM_PLAN.md (M14). This mockup stays as the visual bar for the build.**

| File | Concept | Signature idea |
|------|---------|----------------|
| `art-loom-web.html` | **The Loom, with its web** | The same cloth in true 3D, opened to the network between works. One thread per figure (`shared/loom-links.js`: Legacy shelves, titles and exact Commons categories) falls through the cloth from that figure's oldest work to its newest. Click a work and it rises out of the cloth with its nearest neighbours on those threads; click a neighbour to walk the web; drag to turn it. **Turn the cloth** shows the back: every thread at once, the bright ones crossing the tear |

## Art door concept (round 2 — the rotunda)

Built into the door on 2026-11-04 as M14.11 (docs/LOOM_PLAN.md §12): the desktop Art door is now this room, and the mockup stays as its design reference.

The built Loom, walked into. Unlike the files above it reads the real door (`public/art/loom.json`, the baked sprite sheets) and the repository's own three.js, so it has to be served over HTTP from the repository root: `python3 -m http.server 4800 --bind 127.0.0.1`, then open `http://localhost:4800/mockups/art-loom-rotunda.html`.

| File | Concept | Signature idea |
|------|---------|----------------|
| `art-loom-rotunda.html` | **The Loom as a rotunda** | The door's works woven 88 columns wide by the Loom's own engine (`shared/loom-rotunda-layouts.js`), flat or closed into a drum around the visitor about as tall as it is wide. **Step inside** (or click a work) and the cloth curls round you: the sagas go round in Spindle order, the centuries fall from the beam ring overhead to the clay weights below, the tear is a gold-mended ring with the night showing through it, and a coffered dome and a dark floor close the room. Inside you stand at the centre, on the axis, with the widest lens (60°): dragging turns the whole room round you, and scrolling drifts toward what you see. A control under the view sets the lens (14° to 60°) and where you stand: **Centre**, or **Stand back**, across the room from the wall you face, where a long lens makes the works large but far without bending the drum round the edges of the view, and dragging walks you round the rim. Both are kept in the address (`?fov=`, `?stand=back`). Each work's Commons image is woven into the cloth, the ones you face first, cut where the bake cut its sprite so it sharpens in place, and stays sharp when you turn away; finer images cover the works around the way you look. A click pulls the work to you and lifts its neighbours off the walls, their threads crossing the room. **Turn the cloth** steps out through the wall: outside is the back, every thread wrapped round the drum. `?width=58` hangs the door's own desktop cloth instead, a tower twice as tall as it is wide; `?width=72` and `104` hang the other weavings |

## Library door concepts (round 1)

The fifth door, `LIBRARY` (docs/LIBRARY_PLAN.md, M15.0): the seven tellers made readable. Three surfaces of one door, on real data baked on 2026-11-05 from `data/` and the pinned corpus by a throwaway script:

- `shared/library-data.js` holds the shelf's figures per work and teller, *Iliad* 5.280–459 in Monro–Allen's Greek and Murray's English with the facts that cite each block, and the 192 quarrels.
- `shared/library-theogony.js` holds all 1,487 stars at their baked galaxy positions, the parent lines, and 18 beats of the *Theogony*.
- `shared/library-chrome.css` and `shared/library-chrome.js` hold the shipped AtlasBar with a fifth door; on phones its glyph is three spines on a shelf.

Open the files directly in a browser.

| File | Surface | Signature idea |
|------|---------|----------------|
| `library-a-shelf.html` | **The Shelf** (the door) | Eleven works on a time line, oldest at the left. Each spine is as tall as its work is long, and its gilt level is the share of it some atlas fact cites. The sagas run beneath as threads, knotted at the works that tell them. Between Hesiod and Apollonius the shelf stands empty, and its label says why. Hover a spine, a thread or a teller's name; the *Iliad* and *Theogony* spines open the other two files |
| `library-b-reading-room.html` | **The Reading Room** (one book) | *Iliad* 5 as if reached from a footnote on Aphrodite's codex: the cited lines 370–417 settle on a gold reading line. The Greek runs line by line beside Murray's English, and names link only when the atlas is sure who is meant. The margin shows what rests on the block being read: figures, ⚖ quarrels, the lines in the sky, stories and works on the Loom. A switch in the bar picks Greek, English or both; on a phone the margin becomes a bottom sheet |
| `library-c-first-chaos.html` | ***First, Chaos*** (the flagship reading) | The galaxy goes dark. Scroll the *Theogony* and 232 figures ignite in Hesiod's order, with his parent lines drawing in. At the end the lens turns to Homer, the stars he never names sink back, and Aphrodite's line leaves Uranus for Zeus and Dione. `?beat=6` or `?beat=end` opens it part way; a phone splits the screen, the sky above and the poem below |

## Logo concepts

Three marks to replace the traced bitmap logo, all in the Aether Nebula palette with gold as jewelry. **Chosen: A, the Quill Star** (2026-12-10); the site's cuts of it are drawn by `scripts/draw-brand.tsx`. `logo-concepts.html` shows each alone, in the bar beside the wordmark, and as an icon down to 16px; the marks themselves are the SVG files in `logo/`.

| File | Concept | Idea |
|------|---------|------|
| `logo/logo-a-quill-star.svg` | The Quill Star | Icarus's fallen feather as the teller's pen, its nib a star |
| `logo/logo-b-alpha-dividers.svg` | The Alpha Dividers | An A (and a Λ) as a mapmaker's dividers: needle, feather, a star at the pivot |
| `logo/logo-c-winged-galaxy.svg` | The Winged Galaxy | Two wings as the arms of a galaxy round a golden star |
