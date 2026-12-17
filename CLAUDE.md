# CLAUDE.md — Icarus Atlas

## What this project is

Icarus Atlas is an interactive **galaxy of Greek mythology**: every figure — gods, goddesses, titans, primordials, heroes, mortals, nymphs, creatures — is a star. The galaxy is rendered in 3D (React Three Fiber). Hovering a star shows a summary card (type, domains, story excerpt, related characters with highlighted relation lines); clicking flies the camera to the star and opens the full story panel. A global **source lens** (Hesiod, Homer, Apollodorus, …) re-shapes genealogies and stories per ancient author, because the ancient sources contradict each other — the contradictions are a feature, not a bug.

## Hard rules

1. **Language**: Chat with the user is in Turkish. EVERYTHING else is English — code, comments, commit messages, branch names, documentation, data content, UI copy, error messages. No exceptions, save the Library's texts themselves: the originals, and the translations a reader may choose (docs/LIBRARY_PLAN.md L14, L15).
2. **Source attribution**: every mythological fact in the data layer carries `sources: SourceId[]`. Never present a disputed fact as undisputed; never invent attributions. If a fact is genuinely universal across our sources, tag all relevant sources, not an empty array.
3. **Incremental data**: characters are added in small, verified batches (see docs/PLAN.md milestones). Never bulk-import unverified mythology data.
4. **UI quality bar is high**: animations must be smooth (60fps target), interactions deliberate. Prefer fewer, polished features over many rough ones.
5. **Research local-first**: before web research for any character, relation or contradiction, search the pinned local corpus with `pnpm corpus:search`. Use its citation-bearing passages for discovery, compare relevant source lenses, and verify against the original-language edition when available. Use the web only when the corpus lacks the work or passage, the reading is ambiguous, or independent verification is needed. Corpus hits are research evidence, never automatically generated application data.
6. **Cosmos layout**: the galaxy is a meaning-bearing coordinate system — radius = mythic time under the "mortal clock" (gods are timeless: divine figures keep Hesiod's cosmic ages in the inner rings and no mortal spouse or child ever moves them; mortal time begins at one base ring and only mortal→mortal steps advance it; where a house sits on the clock is *solved* from the evidence of contemporaneity — spouses, siblings, those who met, co-residents — so contemporaries share a ring however long or short their king-lists run, and an over-charted line may be squeezed to half-ring steps; parents always stay inside descendants), angle = dynasty (sunburst wedges sized by subtree, never narrower than one star; which houses are neighbours is *chosen* so that spouses and a child's other parents sit close; a constant-pitch spiral turns lineages into arms without pulling parent and child apart), height = cosmological realm (ouranic above the disc, lesser divine band, mortal plane, chthonic below) — a hard bound: no star ever leaves its realm's band, crowding is relieved along the ring and the radius. Genealogy places a star whenever it can: a child sits with its placement parent (a mortal-time child with its mortal-time house, never a shared divine parent), and cohort patches — war hosts, foes, city catalogues — shelter only figures with no known parent, as compact satellites centred on their leader (a city catalogue on the head of its contemporary house). A deterministic constrained relaxation polishes spacing — children lean toward their placement parent, consort pairs orbit as close binaries, adversaries repel — but may never break generation order, wedge bounds, or the separation floor. City skies reuse the engine in compact mode. Run `pnpm validate-layout` after character or relation edits: it also gates family locality (child → placement-parent and sibling distances, the named fixtures), so a change that scatters families fails.
7. **Check before adding**: before entering ANY new character (or referencing a relation endpoint), check whether it — or a same-name figure — already exists in `data/characters/`. Greek myth is dense with homonyms (three Aeoluses, four Actors, two Cephaluses, an Aeolid `epopeus` vs the existing Sicyonian one). Never silently duplicate an id, and never merge two distinct figures under one node just because they share a name: give homonyms disambiguated ids (`alcyone-aeolid`, `glaucus-corinth`, `orestes-aeolid`) and link relations to the correct existing node. Each dynasty dossier (e.g. docs/AEOLUS_DYNASTY.md) must carry a same-name hazard map and an existing-node-collision list resolved before its batch is written.
8. **Type vs kinds**: primary `type` (eight cosmic roles: primordial … creature) is the **sole** driver of star glow, pulse, size, and mortal-clock layout. Optional `kinds: FigureKind[]` (max 3) is controlled mythological sub-taxonomy (Oceanid, Dryad, Centaur, …) for display and search only — never add sub-classes as `CharacterType`. New `nymph` and `creature` entries **must** include `kinds`; do not put mythological class in `domains` (thematic prose only). Dual identity: Styx `type: god` + `kinds: ['oceanid']`. See docs/PLAN.md §5.1, docs/NYMPHS.md, docs/CENTAURS.md, `.cursor/rules/figure-taxonomy.mdc`.

## Stack

- Next.js (App Router) + TypeScript, Tailwind CSS
- Three.js via `@react-three/fiber`, `@react-three/drei`, `@react-three/postprocessing` (bloom for star glow)
- `zustand` for client state (active lens, selection, camera target)
- `zod` for data validation; JSON data files under `data/`
- Package manager: **pnpm**
- Hosting: a static export (`output: "export"`) served as plain files by Cloudflare Workers Static Assets at icarusatlas.app (docs/HOSTING.md). A new dynamic route needs `generateStaticParams` and `dynamicParams = false`, a route handler or metadata image needs `dynamic = 'force-static'`, and links go through `@/components/ui/Link` (prefetching off)

## Commands

- `pnpm dev` — dev server (Turbopack)
- `pnpm build` / `pnpm lint`
- `pnpm cf:build` / `pnpm cf:preview` / `pnpm cf:deploy` — build the static export into `out/` and finish it for Cloudflare (`scripts/finish-export.ts`), serve it locally with `wrangler dev`, upload it. Build from a clean tree without the gitignored geo archives and with `NEXT_PUBLIC_SITE_URL` set (docs/HOSTING.md)
- `pnpm validate-data` — zod + referential-integrity check of `data/` (run after ANY data edit; on success it re-runs `pnpm bake-atlas-data`, so a running dev server shows the edit)
- `pnpm audit:parents` — heuristic scan for reversed parent edges (`from` = child, `to` = parent); warning-level, verify suspects in the corpus before editing
- `pnpm corpus:sync` / `pnpm corpus:verify` — download and verify the pinned local source corpus
- `pnpm corpus:search <query>` — search citation-bearing local passages before web research
- `pnpm validate-layout` — generation ordering, family-locality gates, and deterministic-position checks
- `pnpm layout:metrics` — family-readability report for the galaxy layout (`--baked`, `--json`); the numbers `validate-layout` gates
- `pnpm validate-myth-river` — the River of Myth gate (docs/MYTHS_RIVER_PLAN.md): every story one star in time order, every sourced crossing drawn once (kiss, tributary, knot or thread of fate), no ribbon overlaps, determinism, braid limits
- `pnpm myth-river:metrics` — readability report for the River of Myth (`--json`); the numbers `validate-myth-river` gates. `pnpm myth-river:sketch` draws the river flat to gitignored `research/myth-river/`
- `pnpm validate-ephemeris` — the Ephemeris gate: eligibility probes, Athens-midnight calendar, cycle determinism, golden pick sequence (see docs/EPHEMERIS_PLAN.md §8; refresh goldens with `--print-golden`)
- `pnpm validate-library` — the Library's citation gate (docs/LIBRARY_PLAN.md, M15): every `citation` in `data/` resolves through the works registry (`data/library/works.json`) to a passage that exists in the pinned edition, a whole work, an allowlisted external work, or (in the chronology) a note; `--all` lists every failure. Run after any edit that adds or changes a citation; a new spelling of a work goes into the registry's `aliases`
- `pnpm validate-book` — the gate of the reading room's book (docs/LIBRARY_PLAN.md §6): the composer that cuts a text into pages sets every line once and in order, cuts only between lines and never past the foot of a page. Pure geometry, no browser; run after touching `src/features/library/book/compose.ts`
- `pnpm library:metrics` — how much of each work the atlas cites, and what does not resolve (`--json`, `--failures`); `--audit` lists facts whose cited passage never names their figure (a review list, not a gate; `--all` for every entry)
- `pnpm bake-library-texts` — bake the Library's aligned texts (original line by line beside the English card, and the German line by line where a work has it; prose section by section) from the synced corpus into the committed `data/generated/library/<work>.json` (14 MB); works shown as `excerpt` keep only their original or their ids and a link out. Rerun only when the corpus manifest or the reading changes (`--force` rebakes all)
- `pnpm bake-library-extents` — bake how far each work runs (last lines, lettered lines, section and tale ids, and its words, for the Shelf's spines) from the synced corpus into the committed `data/generated/library-extents.json`; rerun only when the corpus manifest changes
- `pnpm library:theogony-candidates` — propose *First, Chaos*'s beats from the data (each figure Hesiod's facts tie to the Theogony, at its narrowest citation) against the authored `data/library/readings/theogony.json`; a list for an eye, the gate is `validate-library`
- `pnpm quarrels:doc` — write `docs/CONTRADICTIONS.md` from `data/quarrels.json`; run after any quarrel edit (`validate-data` fails while the doc is behind, and every disputed `topic` with two entries or more must be a quarrel there)
- `pnpm library:ovid-lineation` — review Ovid citations written in Brookes More's English lineation instead of Magnus' Latin into gitignored `research/library/`; `--apply certain[,probable]` rewrites the approved loci in `data/` (needs the synced corpus)
- `pnpm brand:draw` — draw the atlas's mark, the Quill Star, and every cut the site ships (`public/brand/`, `src/app/icon.svg`, `src/app/apple-icon.png`, the share card) from `scripts/draw-brand.tsx`; offline, rerun only when the mark changes
- `pnpm bake-attic-calendar` — regenerate the committed reconstructed Attic calendar (`data/generated/attic-calendar.json`, astronomy-engine; convention in the script header)
- `pnpm art:commons` — fetch Commons size, license, author and categories of new culture images into `data/generated/art-commons.json` (`--all` refetches; run after culture batches, network step)
- `pnpm bake-loom-atlas` — fetch Commons thumbnails into gitignored `research/loom/thumbs/` and bake the sheets in `public/art/` (network step at batch boundaries; `--fetch` or `--compose` for one half; also writes duplicate candidates to `research/loom/duplicates.json`)
- `pnpm bake-art` — derive the Loom's catalogue into `data/generated/art-catalogue.json` (offline, chained into `dev` and `build`; `--force` after changing a rule without bumping `CATALOGUE_VERSION`)
- `pnpm bake-atlas-data` — write what pages fetch instead of carrying it as props to gitignored `public/atlas/`: the ⌘K index, the Ephemeris data, one file per door (galaxy, myths, lands), each star's prose with its linked names, the Library's margins (per reading page an index and its notes in chunks, under `public/atlas/library/`) and its ⌘K index (works, tellers, quarrels) (offline, chained into `dev`, `build` and `validate-data`). Props repeat in every prerendered page, so a page must never pass per-star data or prose as props, and `data/generated/linked-prose.json` stays `server-only`
- `pnpm validate-loom` — the Loom gate at desktop and phone width: every work one tile, no holes, time down the cloth, nothing across the tear, saga bands, determinism, catalogue limits, and that the shipped `public/art/loom.json` is the cloth the engine weaves now (run after art or culture edits, once `pnpm bake-art` has run)
- `pnpm loom:metrics` — the catalogue and cloth report (`--review` lists works whose medium needs an eye, `--json`). `pnpm loom:sketch` draws the cloth flat to gitignored `research/loom/`
- `pnpm harvest:culture <character-id …>` — Wikidata discovery of reception candidates into gitignored `research/culture-candidates/` (never app data; QID pins in `data/wikidata-map.json`; see docs/CULTURE_PLAN.md §9)
- `pnpm verify:culture [ids …]` — network gate for the Legacy shelves: link liveness + Commons license check (run after culture batches; separate from the offline validate-data)
- `pnpm seal-dedication <score module> <out file> [--beside <sealed file>]` — seal a dedication's gift into the one file the site ships (`public/dedication/…`); the passphrase is read from the environment variable `DEDICATION_KEY`, and the score module is private and never in the repository. A door's later gift is sealed `--beside` its first: under the first's key, which the passphrase must open, so one answer opens them all (see Dedications below)

## Directory map

```
src/
  app/                  # Next.js routes
    character/[id]/     # character codex: Poets (page.tsx), info/, legacy/
    art/                # the Loom: /art, a work's plate at /art/[id], /art/list
    library/            # the Library: /library, a work at /library/[author]/[work], a book at …/[unit], the Quarrels at /library/quarrels[/topic]
  components/
    galaxy/             # R3F scene: GalaxyCanvas, StarField, Star, CameraRig, effects
    library/            # the Library: ReadingRoom (one book, bound as a book: original on the left page, English on the right), BookReader, BookStrip, MarginPanel, QuarrelFilter
    character/          # CharacterShell, PoetsView, RelationOrrery (codex routes)
    hud/                # 2D overlay: TopBar, LensSelector, Legend, SearchOverlay
    panels/             # HoverCard, CharacterPanel (full story), RelationList
    art/                # the Loom: LoomView, LoomScene (cloth + web), rails, sheets, plate
    dedication/         # a dedicated star's door: lock, performance, leaf, the set pieces drawn in the sky (pieces/)
  features/
    lens/               # source-lens state + fact-filtering logic
    characters/         # character loading, relation/ring grouping
    search/             # name search
    art/                # catalogue rules, layout engine (loom.ts), door data, camera, web
    dedication/         # the seal (seal.ts), a gift's score (score.ts), the Director that performs it, the stage's bus, the music
    library/            # citation resolver (cite.ts), passage checks (extents.ts), links, text loader, the margin (sites, margins, margin-files), scoped names (link-english), the Quarrels (quarrels, quarrel-order), the reading room's book (book/: compose.ts cuts the text into pages, engine.ts shows and turns them, language.ts keeps the reader's language)
  lib/                  # utils, zod schemas, three helpers
  types/                # shared TS types (character.ts is the contract)
data/
  sources.json          # the 7 ancient source authors
  characters/*.json     # one file per character (sourced mythology)
  relations.json        # relation edges, each tagged with sources
  reference/*.json      # neutral encyclopedic facts (Information tab; CC BY-SA attributed)
  culture/*.json        # cultural legacy items, artworks for now (Legacy page)
  art/overrides.json    # the Loom's catalogue exceptions, keyed by Commons file (docs/LOOM_PLAN.md)
  art/patterns/*.json   # curated Patterns: gold threads through one gesture, cited per stop
  stories/*.json        # myths as stories: sourced chapters, cast, places, attestations
  geo/                  # regions.json, cities.json (Pleiades CC BY), generated basemap.json
  lineages/*.json       # per-city royal successions, sources-tagged reigns
  library/              # the Library's works registry (works.json), translators' names per edition (aliases.json), the beats of First, Chaos (readings/theogony.json), the atlas's own translations (translations/<work>.<language>.json)
  quarrels.json         # the Quarrels: each disputed `topic`, its claims by teller with citations (docs/CONTRADICTIONS.md is written from it)
docs/                   # PLAN.md (roadmap), SOURCES.md, CHARACTERS.md, CONTRADICTIONS.md, NYMPHS.md, CENTAURS.md
mockups/                # static theme mockups (design artifacts, not app code)
scripts/                # validate-data.ts and other maintenance scripts
```

## Character page rule

The source lens appears in exactly ONE place: the "told after" selector on the Poets tab. Information and Legacy are lens-independent by design. Never scatter per-author labels through running prose — citations live in hover footnotes, disputes as a quiet ⚖ marker.

## Data model in one paragraph

A "fact" (a summary sentence, a story paragraph, a relation edge) is text/edge + `sources` + optional `citation` (e.g. "Theogony 188–206"). The active lens filters facts: a fact is visible under lens L if `sources` includes L; the special `consensus` lens shows the union and marks conflicting facts with a dispute badge. Primary `type` (primordial | titan | olympian | god | hero | mortal | nymph | creature) drives the star's glow color — the palette lives in `src/types/character.ts` and docs/PLAN.md and must stay in sync with the chosen theme. Optional `kinds` (FigureKind[], max 3) is mythological sub-class for display/search only (Dryad, Nereid, Centaur, …); it does not change glow or layout.

## Theme

Decided: **Aether Nebula** (vivid nebula cosmos, glassmorphism panels, neon type glows) paired with **classical serif typography** (Cinzel for display, Cormorant Garamond for body). All design tokens live in `src/styles/theme.css` (Tailwind v4 `@theme`); WebGL star colors mirror them in `TYPE_GLOW` (`src/types/character.ts`) — keep the two in sync. The galaxy renders in HDR: star cores are authored above 1.0, bloom only takes light past 1.0, and a highlight roll-off (`HighlightRolloff`, identity below 0.8) keeps every theme colour exact — author anything meant to glow above 1.0, and keep lines, rings and nebula below the knee. The **Gilded** chrome is always on (`data-theme='gilded'` served on `<html>` from the root layout; no toggle) and adds gold as jewelry at focal points only — wordmark, active door, a gold thread under the bar, and ornate corner pieces on the reading fragments alone; panels and functional chrome stay clean (scoped rules in globals.css; no token changes, so readability and the WebGL sky are untouched). Build UI from the primitives in `src/components/ui/` (GlassPanel, TypeBadge, …) instead of ad-hoc styling, so the theme stays controllable from one place.

**The mark** is the Quill Star: Icarus's fallen feather as the teller's pen, its nib a gold star, the plume running gold, pink, violet, cyan. It is drawn by `scripts/draw-brand.tsx` (`pnpm brand:draw`) and never edited by hand: `public/brand/mark.svg` is the full mark, `mark-small.svg` the bar's cut (`IcarusBrand`), `src/app/icon.svg` the favicon on its own piece of sky, `src/app/apple-icon.png` the touch icon, and `public/brand/share.png` the share card of every page that draws none of its own (root layout). A root `opengraph-image` route would not do: `finish-export` types every share image by one rule only while all of them sit below the root.

**Star spacing** (`src/features/galaxy/spacing.ts`): the layout's positions are multiplied by the "Star spacing" setting (0.5 to 15, a visit begins at 15). The galaxy was composed at `REFERENCE_SPACING` (6.1): a reading of the sky (First, Chaos, a gift's stage) passes that spacing to `useGalaxyPositions` and `GalaxyCanvas` and the setting does not move it, and what must keep its measure in a wider sky (the celestial sphere, how far the camera may draw back, a dedicated star) is scaled by `skyReach`. A distance written in world units is a distance at one spacing: write it as a part of the disc's radius, or scale it.

## Feature in progress: Areas — the map & city skies

Geography becomes the second major axis beside the galaxy. Status: IN PROGRESS — milestones live in docs/PLAN.md §8 (M9.1 map shell → M9.2 cities & lineages → M9.3 city skies). Decisions locked: far-myth locations (Colchis, Egypt, Italy/Sicily) appear as edge markers; lineage rulers may stay plain attested names until promoted; city skies reuse the same genealogical layout engine; flagship cities are Thebes, Mycenae, Argos, Athens, Sparta, Troy.

- **Entry**: an "AREAS" item on the main HUD opens `/areas` — an interactive 2D SVG map of the Mediterranean, centered on Greece and the Aegean (Troy/Asia Minor coast included; the wider Med stays as context backdrop).
- **Regions, two levels**: classical regions as the top level (Peloponnese, Attica, Boeotia, Thessaly, Crete, …), sub-regions inside (Peloponnese → Arcadia, Laconia, Messenia, Argolis, Elis, Achaea, Corinthia). Hover highlights a region; click flies the map in (animated viewBox/transform zoom — the 2D analogue of the camera rig, same 60fps bar, `vector-effect: non-scaling-stroke` so strokes survive zoom).
- **Cities**: each region holds its ancient cities as glowing markers. Clicking a city opens its **lineage panel**: the royal succession (who ruled, in order). King lists are sourced, lens-aware facts — the ancient authors disagree on them, so reigns carry `sources` and disputed links get the ⚖ treatment like everything else.
- **City sky**: from the lineage panel you dive into `/city/[id]` — a separate 3D mini-galaxy reusing the existing galaxy components, holding only the characters who lived in that city (residents, not just rulers). A character with several residences appears in every matching city sky.
- **Data layer**:
  - `data/geo/regions.json` + `data/geo/cities.json` — region tree and city points. City coordinates come from the Pleiades gazetteer (CC BY, store `pleiadesId`, attribute like reference data); map geometry adapted from a compatibly-licensed source (Wikimedia CC BY-SA SVG and/or Natural Earth public-domain coastline projected to SVG paths at build time).
  - `data/lineages/<city>.json` — ordered reigns, each `sources`-tagged with optional `citation`/`topic`. A ruler may be a plain attested name until promoted to a full character in a verified batch.
  - Characters gain `residences: { city: CityId; sources: SourceId[] }[]` — a sourced fact like any other (hard rule 2 applies; backfill via the corpus, hard rule 5).
  - `pnpm validate-data` grows checks: region/city referential integrity, lineage ruler refs, residence city refs.

## Feature: Stories — the mythic sagas

The third door beside Galaxy and Areas (the main HUD carries a GALAXY · LANDS · MYTHS · ART · LIBRARY nav; the Heortologion at `/festivals` is an Ephemeris satellite page, entered from the daily card, not a nav door). A story (`data/stories/*.json`) is a myth told as a narrative: a sourced `summary`, ordered `chapters` (each `sources`-tagged with optional `citation`/`topic` — hard rule 2 applies, research via the corpus per hard rule 5), a `cast` (entries link to characters via optional `id`, or stay plain attested names until promoted), `places` (optional city `id` links to the city codex), and `attestations` — the ancient works that tell the story ("Told in"). Stories nest: an episode (e.g. Rhesus) points at its parent saga (the Trojan War) via `parent`. Routes: `/stories` (era-ordered index, episodes nested under their saga) and `/story/[id]`. `pnpm validate-data` checks story schema, parent/cast/place references, and folds chapter topics into the dispute gate. The Myths door is the **Spindle of Time** spun with the **River of Myth** layout (docs/MYTHS_RIVER_PLAN.md — engine `src/features/stories/river.ts` on the shared `timeAxis.ts` and `sagas.ts`, wound onto the spindle by `threadedSpindle.ts`): each saga one thread, its stories stars on it in time order, threads touching where the sources say the myths meet. Run `pnpm validate-myth-river` after story or crossing edits.

## Feature: The Loom — the Art door

The fourth door (`ART`, `/art`, docs/LOOM_PLAN.md is the contract): every image of the culture layer, one tile each, woven into a single cloth. Across run the sagas in Spindle order and colour; down run the centuries the works were made in (rank time, oldest at the beam); a gold-mended tear marks AD 500–1400. It is lens-independent, like Legacy.

- **The rotunda (desktop):** the cloth, woven 88 wide, hangs flat and closes into a drum round the visitor, who stands at the centre with a 60° lens (LOOM_PLAN §12). The engine is `src/features/art/rotunda/`, hosted by `RotundaScene` in `RotundaView`; `LoomDoor` picks it or the flat `LoomView` (26 wide, phones) once the device is known.

- **Pipeline:** `data/culture` and `data/story-culture` stay the authored source. `pnpm bake-art` derives `data/generated/art-catalogue.json` (one record per physical work) and writes the door's `public/art/loom.json` and `details.json`; `pnpm bake-loom-atlas` bakes the sprite sheets.
- **Overrides:** exceptions live in `data/art/overrides.json`, keyed by Commons file: `sameAs`, `medium`, `sortYear`, `saga`, `figuresAdd`/`figuresRemove`, `exclude`, `span`, `focus`, `preview`.
- **The web:** a thread per figure (two works or more) runs through the cloth. A click pulls a work with its neighbours (24 on desktop, 12 on a phone, gathered into rows there), and *Turn the cloth* shows the back.
- **Patterns** (`data/art/patterns/*.json`) are gold threads through one gesture, with stops oldest first. An ancient claim in a note carries `citation` and `sources` (hard rules 2 and 5); an art-historical one (a copy, a descent) carries an https `evidence` link. Resemblance is never stated as influence.
- **Ways in:** deep links `/art?figure=…`, `?story=…` and `?saga=…` open the door filtered, and the Legacy gallery, the story page, the Spindle panel and the day's artwork lead there.
- **Sharing:** `/art/[id]` is a work's plate and shares with its own Open Graph image, or with the cloth's (`public/art/og-loom.jpg`) where Commons categories or an override mark it nude.
- **Gates:** run `pnpm validate-loom` after art, culture or Pattern edits (it gates the layout and that every thread only falls), and `pnpm validate-data` (overrides and Patterns).
- **Ids:** a work's id comes from its artist and title, and the atlas keys its sprites by id. Correcting either moves the sprite only after `pnpm bake-loom-atlas`, or after renaming its key in `public/art/manifest.json`.

## Feature: The Library — the fifth door

The fifth door (`LIBRARY`, `/library`, docs/LIBRARY_PLAN.md is the contract): the seven tellers' eleven works, readable in the original beside the English, with every citation in the atlas a link into its passage. The reader may choose German or Turkish instead of the English (§4.4, L14, L15): German for four works, from free translations pinned in the corpus; Turkish for the *Theogony*, the atlas's own translation, a draft under the user's review.

- **The citation spine:** `data/library/works.json` names each work, its editions, aliases and structure. `src/features/library/cite.ts` resolves any citation string to passages, and `links.ts` turns them into reading-room links (`citationLinks`, `citationParts`, `<CitationText>`, `Footnote` passages). `pnpm validate-library` gates every `citation` in `data/`: a new spelling of a work goes into the registry's `aliases`, never into a special case.
- **The texts:** `pnpm bake-library-texts` writes `data/generated/library/<work>.json`, the original line by line beside its English card. A verse translation set line for line but printed without numbers (TextGrid's German: Voß's Homer, Peppmüller's *Theogony*, Suchier's *Metamorphoses*; `lineation` in its manifest entry) is laid beside the original by `scripts/lib/lineation.ts` and carried in each block's `translations`. A reader's language comes from a published free translation pinned in the corpus or, where none exists, from the atlas's own (L15): `data/library/translations/<work>.<language>.json`, one line for each line of the original, keyed by its id, made from the original (never from the English), named by `file` and `status` in `works.json`, and labelled a draft until the user has read it through. The bake fails on a line missing or astray; an unbaked edit fails `validate-library`. The reading room is `/library/[author]/[work]/[unit]`, with deep links like `#l370-417`, `#s1.3.1` and `#t92`. Its English names link only to figures the passage is about (scope from citations), plus translators' forms in `data/library/aliases.json`, which is reviewed by hand. The margin (figures, ⚖ quarrels, sky lines, stories, Loom works) is baked in chunks into `public/atlas/library/`.
- **The book:** the reading room is a book of one screen (LIBRARY_PLAN §6, L13). The server still renders the whole text; `BookReader` and `src/features/library/book` cut it into pages on the client and turn them. The original is the left page and the English the right; a phone holds a stretch of the original over its English. A page is built from copies of single lines and paragraphs, so their CSS must never lean on a sibling (`p + p`, `:first-child`), and nothing that marks a line (`data-target`, `data-now`) may change its size.
- **The door:** the Shelf in time with the sagas as threads (`Shelf.tsx`; on a phone `ShelfRows.tsx`), teller pages `/library/[author]`, and work pages with per-book citation strips. ⌘K answers with works, tellers, quarrels and typed citations.
- **The Quarrels:** `data/quarrels.json` is the catalogue, and `docs/CONTRADICTIONS.md` is written from it (`pnpm quarrels:doc`). A claim keeps the catalogue's words in `who` and its tellers in `sources`; a claim told outside the seven is marked `outside`. Pages live at `/library/quarrels[/topic]`.
- **First, Chaos** (`/theogony`): the Theogony read with the galaxy lighting each figure as sung. The beats are authored in `data/library/readings/theogony.json` and gated by `validate-library`: every lit figure needs a Hesiod fact citing its beat's lines. The galaxy store's `lit` set drives `StarsDriver` and `RelationLines`; with it null, the home galaxy is untouched. Leaving restores the lens and selection.
- **Rules:** a citation the resolver cannot read is fixed in the data or taught to the registry, never hidden. Never present a translator's or a later summary's claim as a teller's (hard rule 2). The Library is lens-free, except the reading's finale, which turns from Hesiod to Homer.

## Feature: Dedications — a star given as a gift

A star may be given as a gift (`src/features/galaxy/dedication.ts`): its dedication changes how the star looks and how its badge reads (label, line, two colours, size), never its data, and the layout never reads it. A dedication is not mythology: `type`, prose and sources stay as the tellers give them.

- **The door:** a dedication may keep a `door`: the words at the foot of the star's panel (`DedicationWhisper`) lead to the door's own page (`/talia`), where a sealed gift opens to the one who answers its question, is performed by the galaxy, and stays as a leaf. `src/components/dedication/` draws the lock, the performance, the leaf and the set pieces; `src/features/dedication/` holds the seal (PBKDF2 and AES-GCM in the browser), the score's vocabulary (`score.ts`), the `Director`, which brings the sky to any second of a score (so a hold, a leap and a step back are one call), and the music the show keeps time to.
- **A door may keep several gifts** (`door.gifts`, in the order they were given): one answer opens them all, because every later gift is sealed beside the first (the same salt, so the same key, and the key a device kept for the first opens a gift added later). The first gift is the proof of the answer; `src/features/dedication/gifts.ts` opens them and keeps what a device has seen. With more than one, `GiftChoice` stands between the lock and the show: each gift by its numeral and first line (the gifts carry no titles), to watch or to read, one the device has not opened yet marked new. Re-sealing the first gift without `--beside` changes the key, and every later gift must then be sealed again beside it.
- **Set pieces** (`src/components/dedication/pieces/`, named by a score's `piece` cues, registered in `StagePieces`) each draw the moment `stage.time` gives, so a hold or a step back costs them nothing: the poet's `guest` star, `eyes`, `braid`, `name`, `chain`, `arrow`, `wave`, and `fall` (snow or rain round the camera), `frost`, `scales`, `wheel`, `stone`, `road`. A piece in the HDR sky must never write a value that is no number (a power of a negative, a normalised zero): the bloom spreads it over the whole frame.
- **Nothing of a gift is in the repository in the clear,** unless its giver has made it public. The repository and the site are public. A gift's score (its words and its choreography) is a private module kept out of git; only its sealed file ships (`public/dedication/`). Never commit, log or quote a sealed gift's text or the answer that opens it, and never weaken the seal to make a check easier.
- **A gift made public** (`DoorGift.open`): on its giver's word alone, the gift is written once more in the clear beside its seal (`pnpm seal-dedication <score module> <out file> --open`, which asks no passphrase), and anyone who comes to the door may watch and read it; the chooser shows the gifts still sealed as sealed, each with the way to the question, and the panel's words become the door's `invitation`. The sealed copy stays as it is: the first gift is the door's proof of its answer, and the later ones share its key. The first of Talia's two poems is public since 0.9.3; the second stays sealed, and its words, its score and the answer stay private.
- **The stage is opt-in.** With `stage.active` false (`src/features/dedication/stage.ts`) and no `shot` in the galaxy store, the galaxy draws and flies exactly as it always has. A change to `StarsDriver`, `CameraRig` or `RelationLines` must keep that true.
- **Size and spacing:** a dedication's `size` is the star's radius in the sky as composed. `dedicatedSize` grows it with the spacing, so it keeps its place in the view of a wider sky; `CameraRig` frames it by its ring (the camera stands as far off as the ring needs), and `StarsDriver` keeps its pick volume to its light as drawn. A gift's stage keeps the sky it was scored in, the stars at `REFERENCE_SPACING` and the star at the door's `stageSize`: a change to the default spacing or to the star's size must leave `/talia` as it was.
- **Timing:** a score is fitted to its music by tempos (`ScoreBuilder.tempo`), and the show keeps the music's time (`StageClock.follow`). A camera `ease` is a settling time, about 95% there after 2.3 times it: a shot wants an ease near the time it has divided by 2.5.

## Current status

See docs/PLAN.md for the milestone roadmap and decision log (chosen options are recorded there). Research catalogs: docs/SOURCES.md (7 author lenses), docs/CHARACTERS.md (M1 roster of 30 + data-entry conventions), the Quarrels, `data/quarrels.json` (189 verified inter-author disputes; `docs/CONTRADICTIONS.md` is written from it by `pnpm quarrels:doc`, and the Library reads each at `/library/quarrels/<topic>`).
