# Inter-author contradiction catalog

These contradictions power the source-lens dispute badges: under the `consensus` lens, a fact contested between authors is marked with a badge, and switching lenses re-wires the galaxy to that author's version. Every entry below was adversarially verified against the primary texts (Perseus Digital Library, ToposText) — claims and citations were checked line by line, and where the draft misstated a position, the corrected wording is what appears here. The kebab-case id under each heading is the `topic` key to use in data files.

This file is written from `data/quarrels.json` by `pnpm quarrels:doc`: edit the JSON, then rerun it. The Library reads each entry at `/library/quarrels/<topic>`.

## Aphrodite's birth

- **topic**: `aphrodite-parentage`
- **Characters**: `aphrodite`, `zeus`, `uranus`, `cronus`

| Author | Claim | Citation |
|---|---|---|
| Hesiod | Aphrodite grew from the sea-foam that gathered around Uranus' severed genitals after Cronus castrated him, coming ashore at Cythera and Cyprus. | Theogony 188–206 |
| Homer | Aphrodite is the daughter of Zeus and the goddess Dione, into whose lap she falls for comfort after Diomedes wounds her at Troy. | Iliad 5.370–417 |
| Pseudo-Apollodorus | Aphrodite is listed among Zeus's children, borne to him by Dione. | Bibliotheca 1.3.1 |

Significance: the goddess of love has two utterly incompatible origins — cosmic castration versus ordinary divine parentage — a clash so famous that later Greeks invented two separate Aphrodites (Ourania and Pandemos) to resolve it.

Verification: ✓ verified — all three positions exact against Perseus; Frazer's own footnote on Bibliotheca 1.3.1 flags the conflict with Hesiod.

## Hephaestus' conception

- **topic**: `hephaestus-conception`
- **Characters**: `hephaestus`, `hera`, `zeus`

| Author | Claim | Citation |
|---|---|---|
| Hesiod | Hera bore Hephaestus entirely on her own, without union with any father, in angry rivalry with Zeus after he produced Athena from his head. | Theogony 927–929 |
| Homer | Hephaestus is the son of both Zeus and Hera, speaking of Zeus as his father and built the bedchamber Hera calls the work of "your own son." | Iliad 1.577–579, 14.338–339; Odyssey 8.312 |
| Pseudo-Apollodorus | Hera gave birth to Hephaestus without intercourse, though Apollodorus explicitly notes that Homer instead makes him a child of Zeus and Hera. | Bibliotheca 1.3.5 |

Significance: whether Hephaestus has a father at all changes the whole Olympian family drama — in Hesiod he is Hera's solo retaliation against Zeus, and Apollodorus himself flags the disagreement with Homer.

Verification: ✓ verified — Apollodorus' wording confirmed nearly verbatim; minor nuance that Hesiod implies rather than states the Athena-birth motive (standard inference from the juxtaposition at Theogony 924–929).

## Ares' conception

- **topic**: `ares-conception`
- **Characters**: `ares`, `hera`, `zeus`

| Author | Claim | Citation |
|---|---|---|
| Hesiod | Hera bore Ares to Zeus among the children of their lawful marriage — with Hebe and Eileithyia. | Theogony 921–923 |
| Homer | Ares is son of Zeus and Hera; Zeus reviles him as most hateful of the Olympians, with all his mother's unbearable spirit. | Iliad 5.889–898 |
| Ovid | Juno conceived Mars with no father at all, touched by a magic flower from Flora's garden after Jupiter bore Minerva without her. | Fasti 5.229–258 |

Significance: the Greek genealogical spine makes Ares an ordinary child of the royal marriage-bed, while Ovid's Roman calendar preserves a fatherless variant parallel to Juno's rivalry with Athena's head-birth — a secondary tradition, not Hesiod's or Homer's, but attested in our Ovid lens.

Verification: ✓ verified — Hesiod and Iliad positions exact; Ovid Fasti passage confirms Flora's flower and fatherless Mars.

## Hephaestus' fall from Olympus

- **topic**: `hephaestus-fall-from-olympus`
- **Characters**: `hephaestus`, `zeus`, `hera`

| Author | Claim | Citation |
|---|---|---|
| Homer | Zeus seized Hephaestus by the foot and hurled him from Olympus for taking Hera's side, and he fell all day before landing on Lemnos. | Iliad 1.590–594 |
| Homer | It was Hera who flung Hephaestus from heaven at birth, ashamed of his lameness, and Thetis and Eurynome rescued him in the sea. | Iliad 18.394–399 |
| Pseudo-Apollodorus | Zeus cast Hephaestus out of heaven for coming to the rescue of Hera in her bonds, and the crash-landing on Lemnos is what lamed his legs. | Bibliotheca 1.3.5 |

Significance: Homer contradicts himself within the Iliad — two different throwers, two different landings — and the versions even disagree on whether the fall caused Hephaestus' lameness or his lameness caused the fall.

Verification: ✓ verified — both Iliad passages exact; caveat that "at birth" in the Iliad 18 version is standard scholarly inference (Homer says only that Hera wished to hide him for his lameness).

## Hephaestus' wife

- **topic**: `hephaestus-consort`
- **Characters**: `hephaestus`, `aphrodite`, `aglaea`

| Author | Claim | Citation |
|---|---|---|
| Homer (Odyssey) / Ovid | Aphrodite is the wife of Hephaestus — caught in his net in the affair with Ares. | Odyssey 8.266–366; Metamorphoses 4.171–189 |
| Homer (Iliad) | In the Iliad the famed god of the two strong arms has wedded Charis of the shining headdress, who welcomes Thetis to his house. | Iliad 18.382–387 |
| Hesiod | Hephaestus took as his wife Aglaea, youngest of the three Graces (Charites). | Theogony 945–946 |

Significance: the smith-god is married to the goddess of love in the Odyssey and in Ovid but to Charis in the Iliad and to Aglaea, the youngest Grace, in Hesiod — two different divine marriages, both already in Homer, that later authors never fully reconciled.

Verification: ✓ verified — Odyssey 8 (the song of Demodocus), Metamorphoses 4.171–189 (Vulcan's net), Iliad 18.382–383 (Charis) and Theogony 945 confirmed against the corpus.

## Eros: primordial force or Aphrodite's son?

- **topic**: `eros-origin`
- **Characters**: `eros`, `aphrodite`, `chaos`, `gaia`, `tartarus`

| Author | Claim | Citation |
|---|---|---|
| Hesiod | Eros is one of the very first beings of the cosmos, arising alongside Chaos, Gaia, and Tartarus before any of the gods, "fairest among the deathless gods." | Theogony 116–122 |
| Apollonius | Eros is Aphrodite's unruly little boy, whom she bribes with a golden ball to shoot Medea with desire for Jason. | Argonautica 3.83–159 |
| Ovid | Cupid is Venus' winged son and the instrument of her power, shooting Apollo with the golden arrow and Dis at his mother's command. | Metamorphoses 1.452–473, 5.363–384 |

Significance: Eros shrinks across the tradition from a cosmic generative force older than the Olympians into a mischievous child taking orders from his mother.

Verification: ✓ verified — quoted phrases match the Greek and Latin; the arrow strikes Medea slightly after the cited Argonautica range, but the claim only asserts the bribe, which is inside it.

## What came first

- **topic**: `first-beings-cosmogony`
- **Characters**: `chaos`, `gaia`, `tartarus`, `eros`, `nyx`

| Author | Claim | Citation |
|---|---|---|
| Hesiod | First of all Chaos came to be, with nothing before it, followed by broad-breasted Gaia, dim Tartarus, and Eros. | Theogony 116–122 |
| Ovid | Chaos was not a being but a single shapeless disordered mass, which a god "and kinder nature" separated into sky, sea, and land. | Metamorphoses 1.5–32 |
| Hyginus | Chaos itself has a parent: it was born from Caligo (Mist), and from Chaos and Caligo came Night, Day, Erebus, and Aether. | Fabulae, preface (Theogony) 1–2 |

Significance: even the absolute starting point of the universe is disputed — Hesiod's unparented first entity becomes raw matter in Ovid and gets a mother in Hyginus.

Verification: ✓ verified — Hyginus' "Ex Caligine Chaos" confirmed on ToposText; Ovid's "rudis indigestaque moles" and "deus et melior natura" confirmed in the Latin.

## Parents of the Fates (Moirai)

- **topic**: `moirai-parentage`
- **Characters**: `nyx`, `zeus`, `clotho`, `lachesis`, `atropos`, `themis`, `erebus`

| Author | Claim | Citation |
|---|---|---|
| Hesiod | Nyx bore the Moirai — Clotho, Lachesis, and Atropos — fatherless, among her dark brood of Doom, Death, and Nemesis. | Theogony 211–225 |
| Hesiod | The Moirai are daughters of Zeus and Themis, sisters of the Horae, "to whom wise Zeus gave the greatest honor." | Theogony 901–906 |
| Pseudo-Apollodorus | By Themis, Zeus fathered the Fates: Clotho, Lachesis, and Atropus. | Bibliotheca 1.3.1 |
| Hyginus | The Parcae — Clotho, Lachesis, and Atropos — were born from Nox (Night) and Erebus. | Fabulae, preface (Theogony) 1 |

Significance: Hesiod gives the Fates two different sets of parents within the same poem — a contradiction with stakes, since Night-born Fates stand outside Zeus's order while Zeus-fathered Fates are part of his regime.

Verification: ✓ verified — all four positions confirmed, including the "Atropus" spelling in Frazer; some editors suspect Theogony 217–222 of interpolation, a textual-criticism nuance that does not affect the claim.

## How the brothers divided the cosmos

- **topic**: `division-of-the-cosmos`
- **Characters**: `zeus`, `poseidon`, `hades`, `cronus`

| Author | Claim | Citation |
|---|---|---|
| Homer | The three sons of Cronus shook lots for the universe — Poseidon drew the grey sea, Hades the gloomy dark, Zeus the broad sky — with earth and Olympus held in common, so Poseidon insists he is Zeus's equal. | Iliad 15.187–193 |
| Hesiod | After the Titans' defeat the gods, at Gaia's prompting, urged Zeus to be their king, and he then distributed honors among the immortals himself. | Theogony 881–885 |
| Pseudo-Apollodorus | After shutting the Titans in Tartarus, the brothers cast lots for the sovereignty, and Zeus was allotted the sky, Poseidon the sea, and Pluto the dominion in Hades. | Bibliotheca 1.2.1 |

Significance: random lottery versus elected supremacy is a real constitutional difference for Olympus — Homer's Poseidon can claim equality with Zeus, while Hesiod's Zeus rules by acclamation and hands out the portions himself.

Verification: ✓ verified — line-by-line check of the Greek of Iliad 15.187–193; Hesiod's acclamation-and-distribution wording exact at the cited lines.

## Who are the Cyclopes?

- **topic**: `cyclopes-nature`
- **Characters**: `uranus`, `gaia`, `zeus`, `poseidon`, `apollo`, `brontes-cyclops`, `steropes-cyclops`, `arges-cyclops`, `polyphemus-cyclops`

| Author | Claim | Citation |
|---|---|---|
| Hesiod | The Cyclopes are three sons of Uranus and Gaia — Brontes, Steropes, and Arges — divine craftsmen who forged Zeus's thunder and lightning in gratitude for their release. | Theogony 139–146, 501–506 |
| Homer | The Cyclopes are a whole race of lawless, cave-dwelling shepherds without assemblies or ships, and their chief figure Polyphemus is a son of Poseidon. | Odyssey 9.105–115, 9.125–129, 1.68–73 |
| Pseudo-Apollodorus | Apollo slew the Cyclopes who fashioned Zeus's thunderbolt, in revenge for Zeus killing Asclepius. | Bibliotheca 3.10.4 |

Significance: Hesiod's three master-smiths and Homer's savage shepherd tribe cannot be the same beings — and Apollodorus has the smith-Cyclopes dead by Apollo's hand generations before Odysseus ever meets one.

Verification: ✓ verified, citation corrected — the "no ships nor shipwrights" detail sits at Odyssey 9.125–129, just outside the originally cited range, so the Homer citation was extended.

## Atlas and the sky

- **topic**: `atlas-punishment`
- **Characters**: `atlas`, `zeus`

| Author | Claim | Citation |
|---|---|---|
| Hesiod | Atlas, under hard constraint imposed by Zeus, stands at the western edge of the earth before the Hesperides, holding the broad sky on his head and tireless arms. | Theogony 517–520 |
| Homer | Atlas, the "baleful" father of Calypso who knows the depths of every sea, holds the tall pillars that keep earth and heaven apart. | Odyssey 1.52–54 |
| Ovid | Atlas was a giant king of the far west whom Perseus turned to stone with Medusa's head, his body becoming Mount Atlas on which the whole sky now rests. | Metamorphoses 4.627–662 |
| Pseudo-Apollodorus | Atlas is still alive and holding up the sky when Heracles — Perseus' great-grandson — comes seeking the apples of the Hesperides and briefly takes the burden onto his own shoulders. | Bibliotheca 2.5.11 |

Significance: beyond disagreeing on the mechanics (shoulders versus pillars versus mountain), Ovid's petrification by Perseus is chronologically impossible alongside the tradition that Perseus' descendant Heracles later bargained with a living Atlas.

Verification: ✓ verified — all four positions exact; the Heracles-as-Perseus'-great-grandson genealogy is confirmed by Apollodorus at Bibliotheca 2.4.

## Did Prometheus create mankind?

- **topic**: `prometheus-creation-of-man`
- **Characters**: `prometheus`, `zeus`

| Author | Claim | Citation |
|---|---|---|
| Hesiod | Prometheus is mankind's benefactor and Zeus's deceiver at the division at Mecone, but humans already exist and are never said to be his creation. | Theogony 535–616; Works and Days 42–105 |
| Pseudo-Apollodorus | Prometheus moulded men out of water and earth, and also gave them fire hidden in a fennel stalk without Zeus's knowledge. | Bibliotheca 1.7.1 |
| Ovid | The son of Iapetus shaped man from new-made earth mixed with rainwater, moulding him in the likeness of the all-governing gods. | Metamorphoses 1.76–88 |
| Hyginus | Prometheus, son of Iapetus, first fashioned men from clay ("Prometheus Iapeti filius primus homines ex luto finxit"). | Fabulae 142 |

Significance: Prometheus-as-sculptor of humanity, now the standard image, is entirely absent from Hesiod, our earliest source — a striking case of a "core" myth that accreted centuries later.

Verification: ✓ verified — Apollodorus and Hyginus confirmed verbatim; nuance that Ovid presents the Prometheus version as the second of two alternatives ("sive... sive..."), which does not affect the contradiction.

## Where did the human race come from?

- **topic**: `origin-of-mankind`
- **Characters**: `meliae`, `prometheus`

| Author | Claim | Citation |
|---|---|---|
| Hesiod | The deathless gods of Olympus made the first, golden race of mortal men; the third, bronze race Zeus made 'from ash trees' — whether from the Meliae, the ash-tree nymphs born of Uranus's blood, Hesiod does not say. | Works and Days 109–110, 143–145; Theogony 187 |
| Pseudo-Apollodorus | Prometheus moulded men out of water and earth. | Bibliotheca 1.7.1 |
| Ovid | The son of Iapetus shaped man from new-made earth mixed with rainwater. | Metamorphoses 1.76–88 |
| Hyginus | Prometheus, son of Iapetus, first fashioned men from clay. | Fabulae 142 |

Significance: Hesiod's anthropogony has the gods of Olympus make the races of men, the bronze race 'from ash trees', while the later mythographers credit Prometheus with moulding the first men from clay — two incompatible origins for mankind, with the ash trees (and perhaps the Meliae) appearing only in the Hesiodic version.

Verification: ✓ verified — Hesiod Works and Days 109–110 (the golden race made by the Olympians), 143–145 (the Bronze Race 'from ash trees') and Theogony 187 (the Meliae born of Uranus's blood) confirmed in the local corpus; Hesiod never says the bronze race was born of the Meliae (at Theogony 563 the pinned edition sets Μελίῃσι beside 'mortal men', 'the Melian race of mortal men' in the English, with no word of descent); the Prometheus clay-moulding positions are exact per the entry above.

## Dionysus' first mother

- **topic**: `dionysus-first-birth`
- **Characters**: `dionysus`, `zeus`, `persephone`, `hera`

| Author | Claim | Citation |
|---|---|---|
| Hesiod | Semele, daughter of Cadmus, bore Zeus a splendid son, Dionysus — a mortal mother bearing an immortal child. | Theogony 940–942 |
| Pseudo-Apollodorus | Dionysus is the son of Zeus and Semele; when Semele was incinerated by Zeus's lightning through Hera's trick, Zeus sewed the six-month child into his thigh and bore him at term. | Bibliotheca 3.4.3 |
| Hyginus | Liber was originally the son of Jove and Proserpina and was dismembered by the Titans; Jove gave his pounded heart to Semele in a drink, from which the god was conceived again — hence his epithet "the one with two mothers." | Fabulae 167 |

Significance: Hyginus preserves the Orphic "Zagreus" tradition in which Persephone, not Semele, is Dionysus' original mother — turning the familiar thigh-birth story into a rebirth.

Verification: ✓ verified — Fabulae 167 matches every element including the two-mothers epithet; note that Hyginus places the thigh-sewing at Fabulae 179, not 167, but the position does not attribute that detail to him.

## Persephone's split year

- **topic**: `persephone-split-year`
- **Characters**: `persephone`, `demeter`, `hades`, `zeus`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | Because Pluto gave her a pomegranate seed to eat, Persephone is compelled to remain a third of every year with him and the rest of the time with the gods. | Bibliotheca 1.5.3 |
| Ovid | Jupiter divides the revolving year into two equal parts (ex aequo), so Proserpina spends as many months with her mother as with her husband. | Metamorphoses 5.564–567 |
| Hyginus | Ceres obtained from Jove that Proserpina spend half the year with her and half with Pluto. | Fabulae 146 |

Significance: the myth that supposedly explains the seasons cannot agree on its own arithmetic — a four-month winter in the Greek mythographic tradition versus the even six-month split of the Roman poets.

Verification: ✓ verified, Ovid position tightened — claim re-worded to the Latin's "ex aequo... totidem menses" phrasing and the citation narrowed from 5.564–571 to 5.564–567, where the operative lines sit; Frazer's note on Apollodorus 1.5.3 flags this ancient disagreement.

## The parentage of Triptolemus

- **topic**: `triptolemus-parentage`
- **Characters**: `triptolemus`, `metaneira`, `celeus-eleusis`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | Triptolemus is the elder of Metaneira's children, to whom Demeter gave the winged dragon-chariot and wheat. | Bibliotheca 1.5.2 |
| Panyasis (via Apollodorus) | Triptolemus was a son of Eleusis, for Demeter came to him. | Bibliotheca 1.5.2 |
| Pherecydes (via Apollodorus) | Triptolemus was a son of Ocean and Earth. | Bibliotheca 1.5.2 |
| Pausanias | The Athenians hold Triptolemus son of Celeus; the Argives make him a son of Trochilus, a priest who fled Argos and married a woman of Eleusis; verses ascribed to Musaeus make him a son of Oceanus and Earth, verses ascribed to Orpheus a son of Dysaules, and Choerilus' play Alope a son of Rarus. | Description of Greece 1.14.2–3 |
| Hyginus | Triptolemus is the son of King Eleusinus and his wife Cothonea, nursed by Ceres; he named the kingdom Eleusis after his father. | Fabulae 147 |

Significance: every author agrees on the mission — the boy who sowed Demeter's wheat over the world — but the genealogies split between an Eleusinian royal son (Metaneira's elder child, the son of Celeus, or of King Eleusinus and Cothonea), an eponymous Eleusis, a primordial parentage through Ocean and Earth, and the fathers of the Argive, Orphic and Choerilean lines: Trochilus, Dysaules and Rarus.

Verification: ✓ verified — Apollodorus 1.5.2 records three parentages in one passage, citing Panyasis and Pherecydes; Pausanias 1.14.2–3 sets the Athenians' son of Celeus beside the Argive, Musaean, Orphic and Choerilean lines; Hyginus 147 makes him son of Eleusinus and Cothonea.

## Who watched Demeter's fire-rite over the Eleusinian Demophon?

- **topic**: `demophon-eleusis-mother`
- **Characters**: `demophon-metaneira`, `metaneira`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | Demeter nursed the infant Demophon in the fire to make him immortal; when he grew marvelously by day, Praxithea watched, discovered him buried in the fire, and cried out — whereupon the babe was consumed and the goddess revealed herself. | Bibliotheca 1.5.1 |
| Pausanias (via Pamphos) | The daughters of Celeus brought Demeter home from the Flowery Well, and Metaneira entrusted to her the rearing of her son. | Description of Greece 1.39.1 |
| Homeric Hymn to Demeter | Metaneira herself, keeping watch by night from her chamber, saw the strange nurse bury her son Demophoon deep in the fire, and wailed and cried out in fear for him. | — |

Significance: the infant's name is stable in Apollodorus, and both tellers make him Metaneira's son; but the one who watched and cried out at Demeter's fire-rite is Praxithea in Apollodorus and Metaneira herself in the Homeric Hymn to Demeter, outside the seven, while Pausanias' Pamphos stops at the entrusting — a homonym hazard with the Athenian queen Praxithea wife of Erechtheus, whom the data keeps as a separate node.

Verification: ✓ verified — Bibliotheca 1.5.1 names Demophon and Praxithea in the fire ordeal; Paus. 1.39.1 assigns Metaneira the entrusted son without repeating the infant's name; the Homeric Hymn to Demeter, which the pinned corpus lacks, was read on Perseus: Metaneira watches by night and cries out.

## The parentage of Adonis

- **topic**: `adonis-parentage`
- **Characters**: `adonis`, `myrrha-cyprus`, `cinyras-cyprus`

| Author | Claim | Citation |
|---|---|---|
| Ovid | Adonis was born when Lucina split the myrrh-tree into which transformed Myrrha had been changed after incest with her father Cinyras. | Metamorphoses 10.298–518 |
| Pseudo-Apollodorus | Cinyras in Cyprus married Metharme daughter of king Pygmalion and begot Oxyporus and Adonis among other children. | Bibliotheca 3.14.3 |
| Hyginus | Adonis, beloved of Venus, is the son of Cinyras and his own daughter Smyrna, changed by Venus into the myrrh tree from which he was born. | Fabulae 58, 251, 271 |

Significance: the same beloved hunter carries two incompatible origins — incestuous metamorphosis and myrrh-sap versus a lawful Cypriot royal marriage — and the atlas keeps both parent edges under the dispute topic rather than choosing one genealogy.

Verification: ✓ verified — Met. 10.298–518 and Bibliotheca 3.14.3 confirmed against the pinned corpus; Hyginus Fab. 58 tells the birth from the myrrh tree, and Fab. 251 and 271 name Adonis son of Cinyras and Smyrna.

## Pegasus in the Bellerophon myth

- **topic**: `pegasus-in-bellerophon-myth`
- **Characters**: `bellerophon`, `pegasus`, `chimera`

| Author | Claim | Citation |
|---|---|---|
| Homer | Bellerophon slew the Chimera on foot, trusting in the signs of the gods, with no mention of Pegasus. | Iliad 6.179–183 |
| Hesiod | Pegasus and noble Bellerophon together destroyed the Chimera. | Theogony 325 |
| Pseudo-Apollodorus | Bellerophon mounted the winged steed, offspring of Medusa and Poseidon, and shot the monster down from on high. | Bibliotheca 2.3.2 |
| Pausanias | At Corinth, Athena Chalinitis bridled Pegasus and delivered him into Bellerophon's hands for the kill. | Description of Greece 2.4.1 |
| Hyginus | He rode Pegasus to slay the Chimera and fell afterward in the Aleian plains, dislocating his hip. | Fabulae 57 |

Significance: the canonical image of the aerial Chimera-slaying depends on Pegasus, yet Homer's Iliadic genealogy knows only a foot-born hero trusting divine signs — the winged horse enters through Hesiod, Apollodorus, and local Corinthian cult.

Verification: ✓ verified — Iliad 6.179–183 (no Pegasus); Theogony 325; Bibliotheca 2.3.2; Description of Greece 2.4.1; Fabulae 57.

## Where Persephone was taken and who told Demeter

- **topic**: `persephone-abduction-details`
- **Characters**: `persephone`, `demeter`, `hades`, `zeus`, `arethusa-nymph`

| Author | Claim | Citation |
|---|---|---|
| Ovid | Dis seized Proserpina as she gathered flowers by Lake Pergus near Henna in Sicily, and it was the nymph Arethusa who revealed to Ceres where her daughter had gone. | Metamorphoses 5.385–424, 5.487–508 |
| Pseudo-Apollodorus | Pluto carried off Persephone secretly with Zeus's connivance, and Demeter learned the truth from the people of Hermione before quitting heaven in anger. | Bibliotheca 1.5.1 |
| Pausanias | Greek localities anchored the myth to their own soil with competing descent-points rather than a Sicilian meadow: the Eleusinians showed Erineus beside their Cephisus as the spot where Pluto descended to the underworld after carrying off the Maid, while the Argives pointed to a circuit of stones by the river Cheimarrus near Lerna as the place of his descent with Kore. | Description of Greece 1.38.5, 2.36.7 |

Significance: cities across the Mediterranean competed to claim the abduction for their own soil, so the "same" story comes anchored to entirely different landscapes and informants.

Verification: corrected — the original draft misattributed an Attic seizure-site claim to Pausanias 1.38.5; that passage records only a descent-point at Erineus (and the Argive rival descent-point is at 2.36.7). Pausanias nowhere places the seizure itself in Attica. The Ovid and Apollodorus positions verified unchanged.

## Athena's parentage

- **topic**: `athena-parentage`
- **Characters**: `athena`, `zeus`, `poseidon`, `hephaestus`, `prometheus`

| Author | Claim | Citation |
|---|---|---|
| Hesiod | Zeus swallowed his pregnant first wife Metis on the advice of Gaia and Ouranos (Earth and starry Heaven) and later himself gave birth to bright-eyed Athena (Tritogeneia) from his own head. | Theogony 886–900, 924–926 |
| Pseudo-Apollodorus | When the time of birth came, Prometheus — or, others say, Hephaestus — smote Zeus's head with an axe, and Athena sprang up fully armed from his crown. | Bibliotheca 1.3.6 |
| Pausanias | The Libyans say Athena is the daughter of Poseidon and Lake Tritonis, which is why her eyes are sea-grey like Poseidon's. | Description of Greece 1.14.6 |

Significance: Pausanias preserves a startling tradition making Athena the daughter of Poseidon — the very god she defeated in the contest for Athens — while the mainstream sources disagree about who wielded the axe at her head-birth.

Verification: ✓ verified, Hesiod position refined — the original draft said "on Gaia's advice," but Hesiod attributes the advice to both Gaia AND Ouranos; the claim now names both advisers.

## Ariadne: slain by Artemis or wed to Dionysus?

- **topic**: `ariadne-fate`
- **Characters**: `ariadne`, `dionysus`, `artemis`, `zeus`

| Author | Claim | Citation |
|---|---|---|
| Homer | Artemis killed Ariadne on the island of Dia, on the testimony of Dionysus, before Theseus could bring her to Athens. | Odyssey 11.321–325 |
| Hesiod | Golden-haired Dionysus made Ariadne his wife, and Zeus made her immortal and unageing for his sake. | Theogony 947–949 |
| Ovid | Bacchus rescued the abandoned Ariadne on Dia and set her crown among the stars as the Corona Borealis. | Metamorphoses 8.174–182 |
| Pseudo-Apollodorus | Theseus brought Ariadne to Naxos by night; there Dionysus fell in love with her and carried her off, and on Lemnos she bore him Thoas, Staphylus, Oenopion and Peparethus. | Epitome 1.9 |
| Hyginus | Theseus left Ariadne asleep on the island of Dia, and Liber, falling in love with her, took her from there as his wife. | Fabulae 43 |

Significance: Dionysus is the pivot of two opposite endings — in Homer his testimony gets Ariadne killed by Artemis, while in Hesiod and Ovid he makes her his immortal bride, and in Apollodorus and Hyginus he carries her off as his wife.

Verification: ✓ verified — the rare Homeric detail "Dionysou martyriesin" (by the witness of Dionysus) confirmed in the Greek; minor caveat that Ovid locates the crown between two constellations without naming "Corona Borealis," a standard identification. Epitome 1.9 (Naxos, carried off to Lemnos) and Fabulae 43 (left asleep on Dia, taken as Liber's wife) confirmed against the pinned corpus when the two entries for this topic were merged.

## Who turned Callisto into a bear?

- **topic**: `callisto-transformation`
- **Characters**: `callisto`, `zeus`, `hera`, `artemis`, `arcas`

| Author | Claim | Citation |
|---|---|---|
| Ovid | Juno, enraged after the birth of Arcas, seized Callisto by the hair and turned her into a bear herself, and Jupiter later set mother and son among the stars. | Metamorphoses 2.466–507 |
| Pseudo-Apollodorus | Zeus himself turned Callisto into a bear to hide the affair from Hera, who then persuaded Artemis to shoot her as a wild beast — though others say Artemis shot her for failing to keep her maidenhood. | Bibliotheca 3.8.2 |
| Hyginus | Juno in anger changed Callisto into a bear because she had lain with Jove, and Hyginus' star-myth handbook collects still more variants, including Diana killing the bear while hunting. | Fabulae 177; Astronomica 2.1 |
| Pausanias | In the current Greek legend he repeats, Hera, when she detected the intrigue, turned Callisto into a bear, and Artemis shot the bear to please Hera. | Description of Greece 8.3.6 |

Significance: every retelling reshuffles the divine blame — Zeus, Hera, or Artemis as transformer or killer — making this a perfect case study in how the same constellation myth absorbed rival versions.

Verification: ✓ verified — Astronomica 2.1 confirmed in the Latin to stack the additional variants (Diana as transformer per Hesiod's version; Juno transforming with Diana killing) exactly as claimed. Pausanias 8.3.6 (Hera transforms, Artemis shoots to please her) confirmed in the Greek.

## Who fathered the children of Night?

- **topic**: `night-brood-parentage`
- **Characters**: `nyx`, `erebus`, `thanatos`, `hypnos`, `oizys`, `nemesis`, `geras`, `eris`

| Author | Claim | Citation |
|---|---|---|
| Hesiod | Nyx bore Death, Sleep, Misery, Nemesis, Old Age and Strife without lying with any god. | Theogony 211–225 |
| Hyginus | Nox and Erebus together produced Death, Sleep, Wretchedness, Nemesis, Old Age and Discord. | Fabulae, preface (Theogony) 1 |

Significance: Hesiod makes Night independently generative, while Hyginus turns the same powers into children of a paired male and female darkness.

Verification: ✓ verified against the complete catalogues in Theogony 211–225 and the genealogical preface to Fabulae.

## Whose daughter is Ate (Ruin)?

- **topic**: `ate-parentage`
- **Characters**: `ate`, `zeus`, `eris`

| Author | Claim | Citation |
|---|---|---|
| Hesiod | Ate (Ruin) is one of the joyless brood that abhorred Strife (Eris) bore, alongside Toil, Forgetfulness, Famine and the rest. | Theogony 226–232 |
| Homer | Ate is the eldest daughter of Zeus, "she that blindeth all," whom he flung from Olympus by the hair after she deluded him at Heracles' birth. | Iliad 19.91–131 |

Significance: Hesiod files Ruin among the abstract evils descended from Strife, while Homer makes her Zeus's own firstborn and tells the aetiology of her exile from Olympus to the heads of men.

Verification: ✓ verified against Theogony 226–232 and Agamemnon's speech in Iliad 19.91–131.

## Is Oceanus a Titan child or the origin of the gods?

- **topic**: `oceanus-cosmic-rank`
- **Characters**: `oceanus`, `tethys`, `uranus`, `gaia`

| Author | Claim | Citation |
|---|---|---|
| Hesiod | Oceanus and Tethys are children of Gaia and Uranus among the Titan generation. | Theogony 132–138, 337–370 |
| Homer | Hera calls Oceanus the origin of the gods and Tethys their mother, placing the pair before the Olympian family order. | Iliad 14.200–204, 14.301–306 |
| Pseudo-Apollodorus | Oceanus and Tethys are Titans born from Earth and Sky. | Bibliotheca 1.1.3 |

Significance: the Homeric formula elevates the world-river and Tethys from members of one divine generation to the generative source of the gods.

Verification: ✓ verified against the cited genealogical lists and both Homeric speeches of Hera.

## Who are the parents of Uranus?

- **topic**: `uranus-parentage`
- **Characters**: `uranus`, `gaia`, `aether`, `hemera`

| Author | Claim | Citation |
|---|---|---|
| Hesiod | Gaia bore starry Uranus by herself, equal to herself, to cover her on every side. | Theogony 126–128 |
| Hyginus | Caelus was born from Aether and Dies, alongside Terra and Mare. | Fabulae, preface (Theogony) 2–3 |

Significance: Heaven changes from Earth's self-generated son and partner into a sibling of Earth produced by the bright upper air and Day.

Verification: ✓ verified against Hesiod's opening cosmogony and Hyginus' genealogical preface.

## Who are the parents of Pontus?

- **topic**: `pontus-parentage`
- **Characters**: `pontus`, `gaia`, `aether`

| Author | Claim | Citation |
|---|---|---|
| Hesiod | Gaia bore the barren Sea (Pontus) by herself, without sweet union of love. | Theogony 131–132 |
| Hyginus | Pontus was born of Aether and Terra (Earth), in the brood that also holds Oceanus, Themis and Tartarus; the Sea (Mare), born of Aether and Dies beside Terra and Caelum, is a separate figure, who with Pontus begets the fishes. | Fabulae, preface (Theogony) 2–3 |

Significance: the Sea is Earth's fatherless child in Hesiod, but in Hyginus' Latin genealogy Pontus is born of Aether and Earth, beside Oceanus, Themis and Tartarus — and Hyginus keeps apart a second Sea (Mare), born with Earth and Heaven of Aether and Day.

Verification: ✓ verified against Theogony 131–132 and Hyginus' preface, which names Pontus among the children of Aether and Earth and keeps the Sea (Mare) of Aether and Dies a separate figure (Pontus and Mare beget the fishes together); Apollodorus names no parent for Pontus (Bibliotheca 1.2.6 gives only his children by Earth).

## Who is the mother of the Iapetionids?

- **topic**: `iapetionid-mother`
- **Characters**: `prometheus`, `atlas`, `epimetheus`, `menoetius`, `clymene`, `asia`, `iapetus`

| Author | Claim | Citation |
|---|---|---|
| Hesiod | Iapetus took to wife the neat-ankled Oceanid Clymene, who bore him Atlas, Menoetius, Prometheus and Epimetheus. | Theogony 507–514 |
| Hyginus | Atlas, Epimetheus and Prometheus are children of Iapetus and Clymene — Menoetius is absent from the list. | Fabulae, preface (Theogony) |
| Pseudo-Apollodorus | To Iapetus and Asia were born Atlas, Prometheus, Epimetheus and Menoetius; his Oceanid catalogue opens with Asia and contains no Clymene. | Bibliotheca 1.2.2–1.2.3 |

Significance: the mother of Prometheus and Atlas is one Oceanid sister in Hesiod and another in Apollodorus — the disagreement is over which daughter of Oceanus and Tethys married into the house through which fire, the flood and the first woman reached mankind.

Verification: ✓ verified — Theogony 507–514 and Bibliotheca 1.2.2–1.2.3 confirmed against Perseus, Hyginus' preface list ("From Iapetus and Clymene: Atlas, Epimetheus, Prometheus") against ToposText; the equation Clymene = Asia is a modern harmonization found in no ancient source.

## Where the thunderbolt sent Menoetius

- **topic**: `menoetius-punishment`
- **Characters**: `menoetius`, `zeus`

| Author | Claim | Citation |
|---|---|---|
| Hesiod | Wide-seeing Zeus struck outrageous Menoetius with a lurid, smoking thunderbolt and sent him down to Erebus because of his mad presumption and exceeding pride — no battle is mentioned. | Theogony 514–516 |
| Pseudo-Apollodorus | In the battle with the Titans Zeus smote Menoetius with a thunderbolt and hurled him down to Tartarus. | Bibliotheca 1.2.3 |

Significance: the two authors disagree both on where the blasted Titan fell (Erebus versus Tartarus) and on why — character in Hesiod (pure hubris), allegiance in Apollodorus (the Titanomachy).

Verification: ✓ verified — both passages checked line by line; Hyginus' genealogical preface omits Menoetius from Iapetus' children altogether.

## Who was the first woman?

- **topic**: `first-woman`
- **Characters**: `pandora`, `pyrrha`, `epimetheus`

| Author | Claim | Citation |
|---|---|---|
| Hesiod | From the maiden moulded of earth — named Pandora in the Works and Days — is descended the race and tribe of women. | Theogony 570–593; Works and Days 60–82 |
| Pseudo-Apollodorus | Pandora is "the first woman fashioned by the gods", mother of Pyrrha by Epimetheus. | Bibliotheca 1.7.2 |
| Pausanias | On the pedestal of the Athena Parthenos is wrought the birth of Pandora, of whom Hesiod and others have sung that she was the first woman. | Description of Greece 1.24.7 |
| Hyginus | Pyrrha, daughter of Pandora and Epimetheus, "is said to be the first mortal created" (mortalis dicitur prima esse creata). | Fabulae 142 |

Significance: Hyginus shifts the primacy a generation down — as though the clay-born Pandora did not count as mortal, and humanity proper began with her daughter.

Verification: ✓ verified — the Latin of Fabulae 142 confirmed ("Inde nata est Pyrrha, quae mortalis dicitur prima esse creata"); Pandora is unnamed in the Theogony, named only in the Works and Days.

## Where the flood-craft landed

- **topic**: `flood-landing`
- **Characters**: `deucalion`, `pyrrha`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | Deucalion drifts nine days and nights in a stocked chest, built on Prometheus' advice, and lands on Parnassus. | Bibliotheca 1.7.2 |
| Ovid | A little boat carries Deucalion and Pyrrha to the twin peaks of Parnassus, the only summit above the waves. | Metamorphoses 1.316–319 |
| Hyginus | Deucalion and Pyrrha flee the cataclysm — no vessel at all — to Mount Etna, said to be the highest mountain in Sicily. | Fabulae 153 |
| Pausanias | Parnassian local tradition agrees on the mountain: survivors of Deucalion's flood, led by wolf-howls, founded Lycoreia on its peak. | Description of Greece 10.6.2 |

Significance: the Greek Ararat moves from Delphi's mountain to Sicily's volcano depending on the teller — and the means of survival changes with it (chest, boat, or bare flight).

Verification: ✓ verified — Fabulae 153's "in montem Aetnam, qui altissimus in Sicilia esse dicitur" confirmed against the Latin; Hyginus 152A ties the same flood to Phaethon's conflagration as Jove's pretext.

## One deluge or two? The Ogygian flood and Deucalion

- **topic**: `ogyges-deluge-tradition`
- **Characters**: `deucalion`, `pyrrha`, `ogyges-boeotia`

| Author | Claim | Citation |
|---|---|---|
| Pausanias | Ogygus was the aboriginal king of the Ectenes, the first people of the Theban land, whence the poets' epithet Ogygian for Thebes; the Ectenes perished by pestilence, and he tells no flood in Ogygus' reign. The flood he reports from the Boeotians, when the Copaic lake one winter swallowed the towns of Athens and Eleusis that once stood beside it, names no Ogygus. | Description of Greece 9.5.1, 9.24.1–2 |
| Pseudo-Apollodorus | The systematic flood narrative is Deucalion's alone: Zeus destroys the Bronze Age men, Prometheus' son rides out the waters in a chest, and mankind is refounded from stones — with no Ogygian deluge in the handbook. | Bibliotheca 1.7.2 |
| Outside the seven | A flood in the reign of Ogyges, older than Deucalion's. | — |

Significance: a flood in Ogyges' reign, older than Deucalion's, is told only outside the seven: Pausanias knows Ogygus as king of the first people of the Theban land but tells no flood in his reign, while the mythographer's spine runs straight to the Thessalian Deucalionid flood — so the atlas must show either one universal cataclysm or two stacked traditions, never silently merge them.

Verification: ✓ verified — Pausanias 9.5.1 (Ogygus king of the Ectenes, who perished by pestilence; no flood) and 9.24.1–2 (a winter flood by the Copaic lake, with no Ogygus) checked against the pinned corpus; 1.38.7 names Ogygus only as a father of Eleusis; Apollodorus Bibliotheca 1.7.2 carries Deucalion only, with no Ogyges flood entry. The Ogygian flood itself is told outside the seven.

## Who ordered the stones thrown

- **topic**: `flood-repopulation`
- **Characters**: `deucalion`, `pyrrha`, `zeus`, `hermes`, `themis`

| Author | Claim | Citation |
|---|---|---|
| Ovid | The survivors consult the oracle of Themis by the Cephisus, and the goddess delivers the riddle of the great mother's bones. | Metamorphoses 1.367–394 |
| Pseudo-Apollodorus | Zeus sends Hermes to grant Deucalion whatever he chooses; he chooses people and throws the stones at the bidding of Zeus — whence laoi (people) from laas (stone). | Bibliotheca 1.7.2 |
| Hyginus | The pair petition Jove directly to give them people or destroy them too, and Jove himself orders the stone-throwing. | Fabulae 153 |

Significance: the same act of stone-sowing is commanded by three different divine authorities — an oracle of the old order, a diplomatic Olympian messenger, or the direct voice of the sky god.

Verification: ✓ verified — all three repopulation mechanics confirmed against Perseus and ToposText, including Apollodorus' laoi/laas etymology.

## Were Deucalion and Pyrrha alone?

- **topic**: `flood-survivors`
- **Characters**: `deucalion`, `pyrrha`

| Author | Claim | Citation |
|---|---|---|
| Ovid | Sole survivors: "we two are the multitude; the sea holds all the rest" (nos duo turba sumus). | Metamorphoses 1.325–327, 1.355 |
| Hyginus | "The whole human race perished except Deucalion and Pyrrha" (omne genus humanum interiit praeter Deucalionem et Pyrrham). | Fabulae 153, 152A |
| Pseudo-Apollodorus | All men were destroyed "except a few who fled to the high mountains in the neighborhood". | Bibliotheca 1.7.2 |
| Pausanias | Local traditions name other survivors: Megarus swam to Gerania following crane-cries, and people woke to wolf-howls and escaped to the top of Parnassus, founding Lycoreia. | Description of Greece 1.40.1, 10.6.2 |

Significance: the poets need a world emptied down to one pious couple; the mythographer and the traveler keep the back doors open — every Greek town that claimed flood-surviving ancestors needed someone besides Deucalion to descend from.

Verification: ✓ verified — "nos duo turba sumus" confirmed at Metamorphoses 1.355; Apollodorus' "except a few" and both Pausanias local traditions checked against the primary texts.

## The father of Hellen

- **topic**: `hellen-paternity`
- **Characters**: `hellen`, `deucalion`, `zeus`, `pyrrha`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | Hellen is the first child Deucalion had by Pyrrha — though "some say" his father was Zeus, a variant Apollodorus records in the same sentence. | Bibliotheca 1.7.2 |
| Hyginus | Hellen stands in the catalogue of the sons of Jove: "Hellen by Pyrrha, daughter of Epimetheus"; the Astronomica likewise calls his son Aeolus a grandson of Jove. | Fabulae 155; Astronomica 2.18 |

Significance: whether the eponymous ancestor of all Hellenes is the son of a mortal flood-survivor or of Zeus himself decides whether the Greek peoples descend from human piety or divine blood.

Verification: ✓ verified — the children sentence sits at the end of Bibliotheca 1.7.2 (1.7.3 opens with Hellen's own sons), and Fabulae 155's Latin confirmed; Thucydides 1.3 and the Hesiodic Catalogue of Women, the other famous witnesses, are outside the seven-source set.

## Who gave fire to mankind?

- **topic**: `fire-bringer`
- **Characters**: `prometheus`, `phoroneus`, `zeus`

| Author | Claim | Citation |
|---|---|---|
| Hesiod | Zeus hid fire, and Prometheus stole the far-seen gleam of unwearying fire in a hollow fennel stalk for mankind. | Theogony 565–567; Works and Days 47–52 |
| Pseudo-Apollodorus | Prometheus gave men the fire he had hidden in a fennel stalk, without the knowledge of Zeus. | Bibliotheca 1.7.1 |
| Hyginus | Prometheus brought fire down to men in a fennel stalk and showed them how to keep it banked in ash. | Fabulae 144 |
| Pausanias | Beside the sanctuary of Apollo Lycius at Argos burns a perpetual fire called the fire of Phoroneus: the Argives do not admit that Prometheus gave fire to mankind, but assign its discovery to Phoroneus. | Description of Greece 2.19.5 |

Significance: against the panhellenic fennel-stalk theft, Argos kept a rival civic claim — complete with an eternal flame as evidence — that the first fire was found, not stolen, and found by their own first man.

Verification: ✓ verified — Pausanias 2.19.5 confirmed nearly verbatim ("they do not admit that fire was given to mankind by Prometheus, but insist in assigning the discovery of fire to Phoroneus").

## The mother of Phoroneus

- **topic**: `phoroneus-mother`
- **Characters**: `phoroneus`, `melia`, `inachus`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | Of Inachus and Melia, daughter of Ocean, were born sons, Phoroneus and Aegialeus. | Bibliotheca 2.1.1 |
| Hyginus | Inachus, son of Oceanus, begat Phoroneus by his own sister Argia. | Fabulae 143 |
| Pausanias | The Argive traditions he reports name no mother for Phoroneus at all. | Description of Greece 2.15.5 |

Significance: the first man of Argos has an Oceanid mother named Melia in one handbook and Argia in the other — and Argia, like Melia, never appears outside her single genealogical sentence.

Verification: ✓ verified — Bibliotheca 2.1.1 and Fabulae 143 confirmed; Argia is listed among the Oceanids in Hyginus' preface, so both rival mothers are daughters of Oceanus.

## Whose daughter is Io?

- **topic**: `io-paternity`
- **Characters**: `io`, `inachus`, `iasus-argive`

| Author | Claim | Citation |
|---|---|---|
| Ovid | Io is unambiguously the river Inachus' own daughter: he mourns her as lost, recognizes her as the heifer at his banks, and laments her fate. | Metamorphoses 1.583–587, 1.639–667 |
| Pseudo-Apollodorus | Io's father was Iasus, son of Argus — though the annalist Castor and many of the tragedians make her a daughter of Inachus, and Hesiod (he reports) made her a daughter of Piren. | Bibliotheca 2.1.3 |
| Hyginus | Io is born "from Inachus and Argia". | Fabulae 145 |
| Pausanias | In the Argive king-list, Io who went to Egypt is the daughter of Iasus — yet before Deinomenes' statue on the Acropolis he writes "Io, the daughter of Inachus". | Description of Greece 2.16.1, 1.25.1 |

Significance: the most famous of Inachus' children may not be his at all — the paternity splits three ways across the sources, and Pausanias contradicts himself between books.

Verification: ✓ verified — Apollodorus' triple report (Iasus / Inachus per the tragedians / Piren per Hesiod) confirmed at Bibliotheca 2.1.3; the "Hesiod says Piren" claim is Apollodorus' report of a lost work and must never be tagged to the hesiod lens directly.

## How did Danaus take Argos from Gelanor?

- **topic**: `danaus-kingship`
- **Characters**: `danaus`, `gelanor-argive`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | On arriving at Argos, the reigning king Gelanor surrendered the kingdom to Danaus. | Bibliotheca 2.1.4 |
| Pausanias | Danaus claimed the kingdom against Gelanor son of Sthenelas; after both sides argued before the people, a wolf overcame a bull pasturing before the wall — and because Gelanor was like the bull and Danaus like the wolf, Danaus won and founded the sanctuary of Apollo Lycius. | Description of Greece 2.16.1, 2.19.3–2.19.4 |

Significance: Apollodorus treats the transfer as peaceful surrender; Pausanias preserves a contested trial decided by an omen — the same event, two very different tones for how the Danai dynasty began at Argos.

Verification: ✓ verified — Apollodorus 2.1.4 and Pausanias 2.19.3–2.19.4 confirmed in corpus.

## Who recruited Myrtilus, and why did Pelops kill him?

- **topic**: `myrtilus-betrayal`
- **Characters**: `pelops`, `hippodamia`, `myrtilus`, `oenomaus`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | Hippodamia, already in love with Pelops, persuaded Myrtilus to sabotage Oenomaus' wheels. Pelops later killed Myrtilus after the charioteer attempted to assault Hippodamia. | Epitome 2.6–2.8 |
| Hyginus | Pelops himself promised Myrtilus half the kingdom for sabotaging the chariot, then threw him into the sea because honoring the bargain would disgrace him. | Fabulae 84 |

Significance: the same treachery can make Hippodamia the architect and Pelops her avenger, or make Pelops both the corruptor and the faithless beneficiary. The curse of Myrtilus therefore begins from two different moral failures.

Verification: ✓ verified — both recruitment scenes, the omitted wheel pin, and the incompatible motives for Myrtilus' death were checked against Epitome 2.6–2.8 and Fabulae 84.

## How many Niobids were there?

- **topic**: `niobids-number-and-names`
- **Characters**: `niobe`

| Author | Claim | Citation |
|---|---|---|
| Homer | Niobe had six sons and six daughters. | Iliad 24.602–617 |
| Pseudo-Apollodorus | His own list has seven sons and seven daughters, but he also reports ten of each in Hesiod, two sons and three daughters in Herodorus, and six of each in Homer. | Bibliotheca 3.5.6 |
| Ovid | Niobe boasts of seven sons and seven daughters. | Metamorphoses 6.182–183 |
| Hyginus | Amphion and Niobe had seven sons and seven daughters, followed by a named catalogue. | Fabulae 9, 11 |

Significance: the scale and identities of the massacre change with the teller. A consensus sibling list would manufacture a family that exists in no ancient account.

Verification: ✓ verified — Homer's total and Apollodorus' explicit source catalogue were checked against the primary texts; Ovid and Hyginus independently preserve the 7+7 version.

## Who survived the Niobid massacre?

- **topic**: `niobids-survivors`
- **Characters**: `niobe`, `chloris-neleus`, `amphion-orchomenus`, `amphion`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | His main account saves a son called Amphion and the elder daughter Chloris, whom Neleus married; the alternative attributed to Telesilla saves Amyclas and Meliboea. | Bibliotheca 3.5.6 |
| Ovid | All seven sons die, then Amphion by his own sword, then all seven daughters; Niobe is left childless. | Metamorphoses 6.218–312 |
| Hyginus | Chloris is the only daughter to survive; Amphion later dies attacking Apollo's temple. | Fabulae 9–10 |
| Homer | Apollo and Artemis, though only two, slew all twelve of Niobe's children, six daughters and six sons; the Chloris whom Neleus wedded is the youngest daughter of Amphion son of Iasus, who ruled in Minyan Orchomenus. | Iliad 24.603–609; Odyssey 11.281–284 |
| Pausanias | The Argives say that Chloris, first called Meliboea, escaped with Amyclas; but Pausanias, trusting Homer's verse, holds that none of Niobe's children survived, and the Chloris whom Neleus married came from Orchomenus, daughter of Amphion son of Iasius. | Description of Greece 2.21.9–10, 9.36.8 |

Significance: the massacre either annihilates the household or leaves descendants who connect Tantalus to Neleus and Nestor. The difference rewires an entire epic genealogy.

Verification: ✓ verified — the survivor names and Ovid's explicit childless ending were checked line by line, as were Homer's twelve slain children (Iliad 24.603–609) and his Orchomenian Chloris (Odyssey 11.281–284), and Pausanias' Argive report against his own Homeric verdict (Description of Greece 2.21.9–10, 9.36.8). Chloris and Meliboea are not automatically merged because the source data does not yet support sourced aliases.

## Which sons did Atreus serve to Thyestes?

- **topic**: `thyestes-sons-banquet`
- **Characters**: `atreus`, `thyestes`, `aerope`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | Atreus killed Aglaus, Callileon, and Orchomenus, sons of Thyestes by a Naiad, and served them to their father. | Epitome 2.13 |
| Hyginus | The victims were the infants Tantalus and Plisthenes; a later catalogue associates Thyestes' children with Aerope. | Fabulae 88, 246 |

Significance: the catalogues disagree on the number, names, age, and maternal line of the murdered children. Combining them would turn two incompatible banquets into one oversized sibling set.

Verification: ✓ verified — Apollodorus' three named sons and both Hyginus passages were checked against the primary texts; the contradictory mother in Hyginus remains prose-only until those children become entities.

## Who was the younger Tantalus' father?

- **topic**: `younger-tantalus-parentage`
- **Characters**: `tantalus-clytemnestra-husband`, `thyestes`, `broteas`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | The younger Tantalus, Clytemnestra's first husband, was a son of Thyestes. | Epitome 2.16 |
| Pausanias | He reports both Thyestes and Broteas as competing fathers. | Description of Greece 2.18.2; 2.22.3 |

Significance: the two placements attach Clytemnestra's first husband to different branches of the Pelopid house.

## What were Agamemnon's daughters called?

- **topic**: `agamemnon-daughters-identities`
- **Characters**: `agamemnon`, `chrysothemis`, `electra`, `iphigenia`, `laodice-atreid`

| Author | Claim | Citation |
|---|---|---|
| Homer | Agamemnon names Chrysothemis, Laodice and Iphianassa. | Iliad 9.141–145 |
| Pseudo-Apollodorus | His catalogue names Chrysothemis, Electra and Iphigenia. | Epitome 2.16 |

Significance: later tradition cannot safely turn Laodice into Electra or Iphianassa into Iphigenia without an explicitly sourced alias claim. Homer’s Laodice is entered as `laodice-atreid`, distinct from Laodice daughter of Priam.

## Who were Iphigenia's parents?

- **topic**: `iphigenia-parentage`
- **Characters**: `iphigenia`, `agamemnon`, `clytemnestra`, `helen`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | Iphigenia belongs to the household of Agamemnon and Clytemnestra. | Epitome 2.16, 3.21–22 |
| Hyginus | She is Agamemnon's daughter and Orestes' sister. | Fabulae 98, 120 |
| Pausanias | He preserves the local claim that Helen bore Iphigenia to Theseus and entrusted her to Clytemnestra. | Description of Greece 2.22.6–7 |

Significance: Pausanias' local tradition changes both Iphigenia's biological parentage and her place in the Atreid household.

## Who was Aegialia's father?

- **topic**: `aegialia-parentage`
- **Characters**: `aegialia-adrastid`, `adrastus`, `aegialeus-adrastid`, `diomedes`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | Aegialia is a daughter of Adrastus and Amphithea, listed beside Argia and Deipyle; Diomedes married her after taking Argos. | Bibliotheca 1.8.6, 1.9.13 |
| Homer | Diomedes' wife is Aegialeia, daughter of Adrastus. | Iliad 5.408–415 |
| Pseudo-Apollodorus (variant) | Some say Diomedes married Aegialia daughter of Aegialeus, not of Adrastus directly. | Bibliotheca 1.8.6 |

Significance: the dispute shifts whether Diomedes' queen belongs to Adrastus' generation or to the fallen Epigon Aegialeus — and so whether the marriage secured the throne through the father-in-law or through the dead prince's line.

## Who was Cyanippus' father?

- **topic**: `cyanippus-parentage`
- **Characters**: `cyanippus-adrastid`, `adrastus`, `aegialeus-adrastid`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | Cyanippus is a son of Adrastus and Amphithea, brother of Aegialeus. | Bibliotheca 1.9.13 |
| Pausanias | The Biantid kings descended from Bias for four generations down to Cyanippus, son of Aegialeus. | Description of Greece 2.18.4 |

Significance: Apollodorus makes Cyanippus Adrastus' son; Pausanias makes him Aegialeus' son and the last name in the Biantid succession — a one-generation gap that changes where the house of Bias ends.

## Who was Hippomedon's father?

- **topic**: `hippomedon-parentage`
- **Characters**: `hippomedon`, `aristomachus-aeolid`, `talaus-aeolid`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | Hippomedon is son of Aristomachus among the Seven against Thebes. | Bibliotheca 3.6.3 |
| Pseudo-Apollodorus (variant) | Some say Hippomedon was son of Talaus instead. | Bibliotheca 3.6.3 |
| Hyginus | Hippomedon, one of the Seven against Thebes, is son of Mnesimachus by Metidice, daughter of Talaus and sister of Adrastus. | Fabulae 70 |
| Pausanias | Hippomedon, one of the captains against Thebes, is the son of Adrastus' sister. | Description of Greece 10.10.3 |

Significance: the variant collapses a generation and would make Hippomedon a brother's peer to Adrastus rather than a member of the next generation down through Aristomachus; Hyginus and Pausanias also place him in the next generation, but as the son of Adrastus' sister, and Hyginus names his father Mnesimachus and makes Talaus his grandfather through his mother.

## Who was Amphilochus' father?

- **topic**: `amphilochus-parentage`
- **Characters**: `amphilochus`, `amphiaraus`, `alcmaeon`, `eriphyle`

| Author | Claim | Citation |
|---|---|---|
| Homer | Amphilochus is son of Amphiaraus, brother of Alcmaeon. | Odyssey 15.244–248 |
| Pseudo-Apollodorus | Amphilochus among the Epigoni is son of Amphiaraus. | Bibliotheca 3.7.2 |
| Pseudo-Apollodorus (Epitome) | An Amphilochus son of Alcmaeon came late to Troy. | Epitome 6.19 |
| Pseudo-Apollodorus (Euripides variant) | Alcmaeon begot Amphilochus by Manto daughter of Tiresias. | Bibliotheca 3.7.7 |

Significance: the Epitome and Euripides variants collapse or restart the generation — making Amphilochus Alcmaeon's son rather than his brother — and so change whether he belongs to the Eriphyle matricide cycle or to Alcmaeon's later wanderings with Manto.

## Did Amphilochus share in the matricide?

- **topic**: `alcmaeon-matricide-agency`
- **Characters**: `alcmaeon`, `amphilochus`, `eriphyle`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | Some say Amphilochus with his brother, others that Alcmaeon alone killed Eriphyle. | Bibliotheca 3.7.5 |

Significance: shared agency would bind both brothers to the Erinyes and to Pausanias' cult distinction at Oropos, where Alcmaeon is excluded from Amphiaraus' temple while Amphilochus retains his own altar-portion.

## Who killed Agamemnon?

- **topic**: `agamemnon-murder-agency`
- **Characters**: `agamemnon`, `aegisthus`, `clytemnestra`

| Author | Claim | Citation |
|---|---|---|
| Homer | Aegisthus is the principal killer, aided by Clytemnestra; Agamemnon also says Clytemnestra directly killed Cassandra. | Odyssey 3.193–198; 11.405–434 |
| Pseudo-Apollodorus | Aegisthus and Clytemnestra jointly murder Agamemnon. | Epitome 6.23 |
| Hyginus | Clytemnestra and Aegisthus kill Agamemnon together. | Fabulae 117 |

Significance: the sources distribute agency differently, so a single unqualified killer edge would erase an important narrative distinction.

## Whom did Orestes marry?

- **topic**: `orestes-marriages`
- **Characters**: `orestes`, `hermione`, `erigone`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | He transmits alternatives in which Orestes fathers an heir by Hermione or by Erigone. | Epitome 6.28 |
| Pausanias | Orestes has Tisamenus by Hermione and Penthilus by Erigone. | Description of Greece 2.18.5–6 |

Significance: Apollodorus frames rival successions while Pausanias incorporates both women into a divided line of descendants.

## Is Dione a Titaness or an Oceanid?

- **topic**: `dione-generation`
- **Characters**: `dione`, `uranus`, `gaia`, `oceanus`, `tethys`

| Author | Claim | Citation |
|---|---|---|
| Hesiod | Dione is one of the Oceanid daughters born to Oceanus and Tethys. | Theogony 346–370 |
| Pseudo-Apollodorus | Dione is one of the Titanides born directly from Earth and Sky. | Bibliotheca 1.1.3 |

Significance: Dione moves between two divine generations. The atlas keeps her visible as a Titan under the Apollodorus lens while rewiring her beneath Oceanus and Tethys under Hesiod.

## Who were Mnemosyne's parents?

- **topic**: `mnemosyne-parentage`
- **Characters**: `mnemosyne`, `uranus`, `gaia`, `zeus`, `clymene`

| Author | Claim | Citation |
|---|---|---|
| Hesiod | Mnemosyne is a Titan daughter of Gaia and Uranus. | Theogony 132–138 |
| Pseudo-Apollodorus | Mnemosyne is a Titanis born from Earth and Sky. | Bibliotheca 1.1.3 |
| Hyginus | The transmitted genealogy makes Mnemosyne a daughter of Jove and Clymene. | Fabulae Preface, Grant p. 30 |

Significance: Hyginus shifts Memory out of the first Titan generation and makes her a descendant of Zeus, an inversion that cannot be reconciled with the older genealogy.

## Who mothered the Sun, Moon and Dawn?

- **topic**: `hyperionid-mother`
- **Characters**: `hyperion`, `theia`

| Author | Claim | Citation |
|---|---|---|
| Hesiod | Theia bore Helios, Selene and Eos to Hyperion. | Theogony 371–374 |
| Pseudo-Apollodorus | Thia and Hyperion are parents of Dawn, Sun and Moon. | Bibliotheca 1.2.2 |
| Hyginus | Hyperion fathers Sol, Luna and Aurora by Aethra instead. | Fabulae Preface |

Significance: The same three celestial children receive a different mother in Hyginus. Aethra remains prose-only until her identity can be disambiguated and added in a later verified batch.

## Who is the mother of Oedipus' children?

- **topic**: `oedipus-children-mother`
- **Characters**: `oedipus`, `jocasta`, `euryganeia`, `eteocles`, `polynices`, `antigone`, `ismene`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | Oedipus unwittingly married his mother Jocasta and begat Eteocles, Polynices, Ismene and Antigone. | Bibliotheca 3.5.8 |
| Hyginus | Oedipus begat on Jocasta Eteocles, Polynices, Antigona, and Ismene. | Fabulae 67 |
| Pausanias | Relying on Homer and the lost Oedipodia, Pausanias claims Euryganeia, daughter of Hyperphas, was the mother of the children, arguing the incest was discovered too quickly for four children to be born. | Description of Greece 9.5.11 |

Significance: Whether the great Theban children—Eteocles, Polynices, and Antigone—are the products of incest or a later, legitimate marriage fundamentally changes their tragic taint.

Verification: ✓ verified — Apollodorus' and Hyginus' lists confirmed; Pausanias' explicit rejection of Jocasta in favor of Euryganeia confirmed at 9.5.11.

## Where did Oedipus die and where was he buried?

- **topic**: `oedipus-death-place`
- **Characters**: `oedipus`, `antigone`, `theseus`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | After exile Oedipus came with Antigone to Colonus in Attica, sat as a suppliant in the precinct of the Eumenides, was kindly received by Theseus, and died there not long afterwards. | Bibliotheca 3.5.9 |
| Homer | In the Nekuia Odysseus sees Epicaste, who hanged herself, while Oedipus ruled on over the Cadmeans in Thebes, bearing the woes a mother's Avengers bring to pass; in the Iliad Mecisteus, father of Euryalus, came to Thebes for the burial of Oedipus when he had fallen and there worsted all the sons of Cadmus. | Odyssey 11.271–280; Iliad 23.677–680 |
| Pausanias | Within the precinct of the August Goddesses beside the Hill of Ares is a monument to Oedipus, whose bones he found were brought from Thebes; he rejects Sophocles' account of the death, citing Homer's funeral games at Thebes as evidence the old poet knew a different ending. At Colonus Hippius, the first point in Attica Oedipus is said to have reached, he records only a hero-shrine shared by Peirithous and Theseus, Oedipus and Adrastus. | Description of Greece 1.28.6–7, 1.30.4 |

Significance: Whether the blind king's last hour belongs to Attica or Boeotia — and whether his monument at Athens held bones brought from Thebes — splits the Colonus ending Apollodorus tells from Homer's funeral games at Thebes and from the later Athenian cult topography Pausanias records.

Verification: ✓ verified — Apollodorus' Colonus death confirmed; Homer's Nekuia (Epicaste dead, Oedipus still ruling in Thebes) and Iliadic funeral games (Mecisteus at Thebes) confirmed; Pausanias' monument in the precinct of the August Goddesses by the Areopagus (1.28.6–7), bone-transfer report, and explicit rejection of Sophocles' account confirmed; at Colonus he records only a shared hero-shrine (1.30.4).

## Who was the father of Antiope?

- **topic**: `antiope-parentage`
- **Characters**: `antiope`, `nycteus`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | Antiope was the daughter of Nycteus and Polyxo. | Bibliotheca 3.5.5, 3.10.1 |
| Pausanias | Reports a tradition that her father was the river god Asopus, citing the poet Asius. | Description of Greece 2.6.1, 2.6.4 |
| Homer | Antiope is the daughter of Asopus, who boasted of sleeping in the arms of Zeus. | Odyssey 11.260–262 |
| Apollonius of Rhodes | On Jason's cloak she is Antiope daughter of Asopus, yet Arete later names Nycteus as the father who plotted against her. | Argonautica 1.735–736, 4.1089–1090 |
| Ovid | Jupiter, in a satyr's shape, fills Nycteus' daughter with twins. | Metamorphoses 6.110–111 |
| Hyginus | Antiope is the daughter of Nycteus. | Fabulae 7–8 |

Significance: Whether the mother of the great Theban twin-kings was a mortal princess or the daughter of a river god reflects the competing local traditions of Thebes and Sicyon.

Verification: ✓ verified — Apollodorus' claim confirmed; Pausanias' citation of Asius and local report of Asopus as father confirmed; Odyssey 11.260–262 and Argonautica 1.735–736, 4.1089–1090 line-checked in the Greek and Metamorphoses 6.110–111 in the Latin; Fabulae 7–8 in the corpus English and the Latin (Lingua Latina Legenda).

## Who is the mother of Nicostratus?

- **topic**: `nicostratus-mother`
- **Characters**: `nicostratus`, `helen`, `menelaus`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | Claims that "according to some," Helen gave birth to a son named Nicostratus by Menelaus, in addition to Hermione. | Bibliotheca 3.11.1 |
| Pausanias | Rejects Helen as his mother, explicitly stating that both Nicostratus and Megapenthes were bastards born to slave women. | Description of Greece 2.18.6 |

Significance: Whether Nicostratus was the legitimate heir of Helen or a bastard like his brother Megapenthes affected his claim to the throne of Sparta after Menelaus' death.

Verification: ✓ verified — Apollodorus' note of the alternate tradition confirmed; Pausanias' explicit rejection confirmed.

## How did Haemon die?

- **topic**: `haemon-death`
- **Characters**: `haemon`, `sphinx`, `antigone`, `creon`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | Haemon was the last victim devoured by the Sphinx before Oedipus arrived. | Bibliotheca 3.5.8 |
| Hyginus | Given his betrothed Antigone by Creon to put her to death, Haemon spared her out of love and entrusted her to shepherds; years later, when their son was recognized at Thebes and Creon refused Hercules' plea, Haemon killed Antigone, now his wife, and himself. | Fabulae 72 |

Significance: Did Creon's son die as an innocent victim of a monster sent by Hera, or did he die by his own hand because of his father's tyrannical decree? This contradiction fundamentally changes the moral weight of Creon's tragedy.

Verification: ✓ verified — Apollodorus' claim confirmed; Hyginus' claim confirmed at Fabulae 72.

## Who seduced Danae?

- **topic**: `danae-seduction`
- **Characters**: `danae`, `zeus`, `proetus`, `acrisius`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | Notes an alternative tradition that Danae was seduced by her own uncle, Proetus, sparking the war between the brothers. | Bibliotheca 2.4.1 |
| Universal (Apollodorus, Hyginus, Ovid) | Zeus visited Danae in the form of a golden shower that poured through the roof into her lap. | Bibliotheca 2.4.1; Fabulae 63; Metamorphoses 4.608–611 |

Significance: This contradiction strips away the divine glamour of the Perseus myth, reframing the origin of the hero as a sordid dynastic scandal and the true cause of the war between Acrisius and Proetus.

Verification: ✓ verified — Apollodorus' note of Proetus' seduction confirmed.

## Proetus' wife: her name and her father

- **topic**: `proetus-wife-name`
- **Characters**: `stheneboea-proetid`, `proetus`, `bellerophon`, `apheidas`

| Author | Claim | Citation |
|---|---|---|
| Homer | Proetus' wife, who lusted for Bellerophon and lied about him to her husband, is named Anteia (Antia); her Lycian father, Proetus' father-in-law, goes unnamed. | Iliad 6.155–170 |
| Pseudo-Apollodorus | The same queen is Stheneboea, daughter of Iobates of Lycia (or, as some say, of Amphianax), whom Proetus married when driven to Lycia. | Bibliotheca 2.2.1, 2.3.1 |
| Hyginus | Stheneboea, daughter of Iobates, falsely accused Bellerophon and later killed herself when her father gave him his other daughter in marriage. | Fabulae 57 |
| Pseudo-Apollodorus (Arcadian genealogy) | Aphidas son of Arcas had a son Aleus and a daughter Stheneboea, who was married to Proetus. | Bibliotheca 3.9.1 |

Significance: Homer and the mythographers name Proetus' queen differently — Anteia in the Iliad, Stheneboea in Apollodorus and Hyginus. Apollodorus and Hyginus make her the daughter of Iobates of Lycia (Apollodorus adds that some say Amphianax), while Homer leaves her Lycian father, Proetus' father-in-law, unnamed; and Apollodorus' Arcadian genealogy gives the same wife of Proetus another father, Aphidas son of Arcas, with Aleus her brother. One woman with disputed names and parents, not two Stheneboeas.

Verification: ✓ verified — Iliad 6.155–170 (Anteia); Bibliotheca 2.2.1, 2.3.1 (Stheneboea); Fabulae 57; Bibliotheca 3.9.1 (Aphidas).

## How did Perseus die?

- **topic**: `perseus-death`
- **Characters**: `perseus`, `megapenthes-proetid`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus, Pausanias | Perseus peacefully exchanged kingdoms with Megapenthes, taking Tiryns and founding Mycenae while giving Argos to Megapenthes. | Bibliotheca 2.4.4; Description of Greece 2.16.3 |
| Hyginus | Megapenthes eventually murdered Perseus to avenge the death of his father Proetus. | Fabulae 244 |

Significance: Did the great Gorgon-slayer rule out his days in peace, or did the cycle of fratricidal blood vengeance finally catch up to him?

Verification: ✓ verified — Apollodorus/Pausanias peaceful exchange confirmed; Hyginus' murder claim confirmed.

## Who is the father of Europa?

- **topic**: `europa-paternity`
- **Characters**: `europa`, `agenor`, `phoenix`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus, Hyginus | Europa is the daughter of King Agenor — by Telephassa in Apollodorus, by Argiope in Hyginus — making her the sister of Cadmus, Phoenix, and Cilix, though Apollodorus adds that some call her Phoenix's daughter. | Bibliotheca 3.1.1; Fabulae 178 |
| Homer | Zeus recalls 'the daughter of far-famed Phoenix', who bore him Minos and godlike Rhadamanthys: Homer's Europa, left unnamed, is Phoenix's daughter, and he names neither Agenor nor Cadmus. | Iliad 14.321–322 |

Significance: This is a classic clash between the Homeric tradition and later mythographers. If Europa is Phoenix's daughter, the timeline of the Phoenician royal house shifts entirely.

Verification: ✓ verified — Homer's 'daughter of far-famed Phoenix' (Iliad 14.321–322) and Apollodorus' own note of the Phoenix variant (Bibliotheca 3.1.1) confirmed.

## Deiphobus' killer at the sack

- **topic**: `deiphobus-slayer`
- **Characters**: `deiphobus`, `menelaus`, `helen`

| Author | Claim | Citation |
|---|---|---|
| Apollodorus | At the sack of Troy, Menelaus slew Deiphobus — Helen's third husband — and led Helen away to the ships. | Epitome 5.22 |
| Hyginus | Helen herself is counted among the women who killed their husbands, with Deiphobus son of Priam as her victim. | Fabulae 240 |

## Hecuba's prize after Troy

- **topic**: `hecuba-prize`
- **Characters**: `hecuba`, `odysseus`, `helenus`

| Author | Claim | Citation |
|---|---|---|
| Apollodorus | When the spoil was divided after Troy, Odysseus received Hecuba as his special award. | Epitome 5.23 |
| Apollodorus (variant) | Some say Helenus received Hecuba instead, crossed with her to the Chersonese, and that there she turned into a bitch with fiery eyes — the place called Cynosema, the Dog's Tomb. | Epitome 5.23 |

## Cassandra's prophecy curse

- **topic**: `cassandra-apollo-curse`
- **Characters**: `cassandra`, `apollo`

| Author | Claim | Citation |
|---|---|---|
| Apollodorus | Apollo promised to teach her prophecy if she would grant his favours; she learned the art and refused him, so he deprived her prophecies of the power to persuade. | Bibliotheca 3.12.5 |
| Hyginus | She fell asleep in Apollo's temple; when the god tried to embrace her she refused, and he made her true prophecies unbelievable. | Fabulae 93 |

## Daphne's transformation

- **topic**: `daphne-transformation-agent`
- **Characters**: `daphne-nymph`, `apollo`

| Author | Claim | Citation |
|---|---|---|
| Ovid | Daphne prayed to her father Peneus and Earth to destroy or change the beauty that harmed her; scarcely had the prayer ended when her own body became bark, leaves, branches, and roots — the laurel tree — and Phoebus declared the laurel his, forever in his hair, on his lyre and on his quiver. | Metamorphoses 1.543–567 |
| Hyginus | When Apollo pursued Daphne daughter of the river Peneus, she begged Earth for protection; Earth received her and changed her into a laurel tree, and Apollo broke a branch and placed it on his head. | Fabulae 203 |

Significance: the laurel is common to both tellings, but the agent of change differs — in Ovid the nymph's prayer transforms her own limbs, while Hyginus makes Earth the receiver and shaper of the tree.

Verification: ✓ verified, citation corrected — Metamorphoses 1.543–567 (not 1.688–748, which is Syrinx and Io) and Hyginus Fabulae 203 confirmed against the pinned corpus (ToposText).

## Idmon's parentage

- **topic**: `idmon-parentage`
- **Characters**: `idmon`, `apollo`, `cyrene-nymph`

| Author | Claim | Citation |
|---|---|---|
| Apollonius | He was not in truth the son of Abas, but Leto's son Apollo begat him to be numbered among the illustrious Aeolids; Apollo himself taught him augury. | Argonautica 1.139–145 |
| Hyginus | Idmon, son of Apollo and the nymph Cyrene (some say of Abas), an Argive. | Fabulae 14 |

Significance: the Argonaut seer's paternal line forks between a divine begetting by Apollo — with Cyrene as mother in Hyginus' fuller roll — and Abas, the father some name in the variant Hyginus records and Apollonius names only to deny.

Verification: ✓ verified — Argonautica 1.139–145 and Fabulae 14 confirmed against the pinned corpus.

## Sterope and Oenomaus — wife or mother?

- **topic**: `oenomaus-sterope-relation`
- **Characters**: `oenomaus`, `sterope-pleiad`, `ares`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | Sterope, a Pleiad, was married to Oenomaus. | Bibliotheca 3.10.1 |
| Pausanias | On the pediment at Olympia, Oenomaus stands with Sterope his wife, one of the daughters of Atlas. | Description of Greece 5.10.6 |
| Hyginus | Oenomaus was the son of Mars and Asterope, daughter of Atlas. | Fabulae 84 |

Significance: the same Pleiad name binds Oenomaus either as husband or as son — Asterope and Sterope are the same figure under variant spellings, so the chariot-king's tie to the Atlantid line forks between marriage and parentage.

Verification: ✓ verified — Bibliotheca 3.10.1, Description of Greece 5.10.6, and Fabulae 84 confirmed against the pinned corpus.

## Did Dardanus have a son Ilus?

- **topic**: `ilus-parentage`
- **Characters**: `ilus`, `ilus-childless`, `dardanus`, `tros`, `laomedon`

| Author | Claim | Citation |
|---|---|---|
| Homer | In Aeneas' recitation Dardanus begat a son, King Erichthonius; Erichthonius begat Tros, from Tros three sons were born — Ilus, Assaracus, and Ganymede — and Ilus again begat peerless Laomedon. The barrow in the plain is that of 'Ilus the Dardanid', an elder of old, a name Homer gives Priam too. | Iliad 20.219–236; 11.371–372; 3.303 |
| Pseudo-Apollodorus | Dardanus had sons Ilus and Erichthonius, of whom Ilus died childless; Erichthonius succeeded and begat Tros, whose son Ilus founded Ilium and begat Laomedon — two different men named Ilus in one stemma. | Bibliotheca 3.12.2–3 |

Significance: both tellers make Laomedon the son of Ilus son of Tros; they part over Dardanus' sons. Homer's line runs from Dardanus through Erichthonius, and his 'Ilus the Dardanid' of the barrow need mean no more than a descendant of Dardanus; Apollodorus gives Dardanus a second son Ilus who died childless, so that the name stands twice in one stemma.

Verification: ✓ verified — Iliad 20.219–236 (Dardanus, Erichthonius, Tros, Ilus, Laomedon), Iliad 11.371–372 and 3.303 (Ilus and Priam each called Dardanid) and Bibliotheca 3.12.2–3 (a childless Ilus son of Dardanus; the founder Ilus son of Tros, father of Laomedon) confirmed against the pinned corpus.

## Troilus' paternity

- **topic**: `troilus-paternity`
- **Characters**: `troilus`, `priam`, `apollo`, `hecuba`

| Author | Claim | Citation |
|---|---|---|
| Homer | Troilus the warrior charioteer stands among the sons Priam mourns having begotten. | Iliad 24.257 |
| Apollodorus | Troilus closes the list of Hecuba's sons by Priam, yet "this last she is said to have had by Apollo" — the hedge preserved against his own catalogue. | Bibliotheca 3.12.5 |
| Hyginus | Troilus appears without comment in the roll of Priam's children. | Fabulae 90 |

## Who gave Pandora life?

- **topic**: `pandora-animation`
- **Characters**: `pandora`, `hephaestus`, `athena`

| Author | Claim | Citation |
|---|---|---|
| Hesiod | Zeus orders Hephaestus to mix earth with water and to put in the moulded maiden "the voice and strength of human kind"; Athena's part is only to gird, clothe and teach her. | Works and Days 60–64; Theogony 571–584 |
| Hyginus | Vulcan, at Jove's command, made the woman's form from clay, and it was Minerva who gave it a soul (cui Minerva animam dedit); the other gods added their gifts. | Fabulae 142 |

Significance: the animating power passes from the smith-god to the war-goddess — in Hesiod Hephaestus breathes voice and strength into the clay and Athena merely adorns it, while in Hyginus the body is Vulcan's and the soul is Minerva's.

Verification: ✓ verified — Works and Days 60–64 and the "cui Minerva animam dedit" of Fabulae 142 confirmed against Perseus and ToposText; the land-and-sea-creatures detail on the diadem (Theogony 581–584) is not used as data pending verification.

## Why Phrixus fled — the stepmother's plot or the false accusation

- **topic**: `phrixus-cretheus-parentage`
- **Characters**: `phrixus`, `athamas`, `nephele`, `cretheus`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | Phrixus is the son of Athamas of Boeotia by Nephele; his stepmother Ino contrives a famine by parching the seed-corn and suborns the Delphic messengers so that the oracle demands Phrixus be sacrificed to Zeus, forcing him to the altar and then to flight. | Bibliotheca 1.9.1 |
| Hyginus | Beside Ino's parched seed-grain, which he calls the chief cause of the flight, Hyginus records another telling: Cretheus' wife Demodice (others name her Biadice) desired Phrixus, son of Athamas, and when refused accused him falsely of assault, so that Cretheus persuaded Athamas to put the youth to death. | Astronomica 2.20.1–2.20.2; Fabulae 2 |

Significance: the same flight is driven by two different households' malice — Apollodorus' jealous stepmother Ino faking an oracle against Nephele's children, versus the spurned Demodice, wife of Cretheus, of the telling Hyginus records beside Ino's, framing the boy in a Potiphar's-wife pattern. The atlas keeps a single Phrixus node with both motives tagged to this topic.

Verification: ✓ verified — Bibliotheca 1.9.1 and Astronomica 2.20.2 confirmed against the pinned corpus; Hyginus' Demodice/Biadice variant and its Cretheus framing are explicit in the Astronomica passage; Hyginus also gives Ino's parched grain as the chief cause of the flight (Astronomica 2.20.1; Fabulae 2).

## Where did the golden ram come from?

- **topic**: `ram-golden-ram-parentage`
- **Characters**: `phrixus`, `nephele`, `hermes`, `athamas`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | The ram with the golden fleece was a marvel Nephele had received from Hermes. | Bibliotheca 1.9.1 |
| Apollonius | Argus tells how Phrixus the Aeolid reached Aea bestriding a ram which Hermes had made all of gold. | Argonautica 2.1140–1145 |
| Hyginus | The gilded ram was no god-wrought wonder but the offspring of Neptune and Theophane. | Fabulae 3 |

Significance: whether the ram is a divine artifact from Hermes (Apollodorus, Apollonius) or a living animal sired by Poseidon on the transformed Theophane (Hyginus) changes the fleece from a god's gift into a beast of Poseidon's stock.

Verification: ✓ verified — Bibliotheca 1.9.1, Argonautica 2.1140–1145 and Fabulae 3 confirmed against the pinned corpus.

## Is Aeolus the patriarch the same as the keeper of the winds?

- **topic**: `aeolus-name-conflation`
- **Characters**: `aeolus-hellene`

| Author | Claim | Citation |
|---|---|---|
| Homer | Two distinct men share the name: the Aeolid patriarch stands at the head of the mortal house (Sisyphus and the rest his issue), while the keeper of the winds in his floating isle is Aeolus son of Hippotas — never merged. | Odyssey 10.1–2; Iliad 6.152–155 |
| Hyginus | Retelling the Odyssey, Hyginus makes the wind-keeper himself "Aeolus, son of Hellen, to whom control of the winds had been given by Jove," lending the Aeolid patronymic to the lord of the storms. | Fabulae 125 |
| Ovid | Ovid calls Ceyx's wife Alcyone "Aeolis" and makes her father "Hippotades," who holds the strong winds in prison; while she broods on the sea for seven winter days, Aeolus keeps the winds in and gives his grandchildren a calm sea. He never says outright that the wind-keeper is the patriarch. | Metamorphoses 11.431–432, 11.444, 11.573, 11.745–748 |

Significance: the trunk of the broadest mortal house in Greek myth is, by a later confusion, fused with a minor wind-god — exactly the kind of same-name collision the source lens exists to keep apart.

Verification: ✓ verified — Odyssey 10.1–2 names the wind-keeper "son of Hippotas"; Fabulae 125's "Aeolus son of Hellen" conflation confirmed on ToposText. Ovid Met. 14.223–224 calls the wind-king "Hippotades" with no merger, and Met. 11.431 and 11.573 make Alcyone "Aeolis" and the wind-keeper Hippotades her father, an implicit equation, not an explicit renaming — the prose attributes the explicit equation to Hyginus alone.

## Why does Sisyphus roll the stone?

- **topic**: `reason-for-sisyphus-punishment`
- **Characters**: `sisyphus`

| Author | Claim | Citation |
|---|---|---|
| Homer | Odysseus sees Sisyphus in violent torment, heaving the ever-rebounding stone — but no cause for the punishment is given. | Odyssey 11.593–600 |
| Pseudo-Apollodorus | Sisyphus is punished because he betrayed Zeus: when Zeus carried off Aegina, daughter of the river Asopus, Sisyphus told her searching father where she had gone. | Bibliotheca 1.9.3 |

Significance: the most famous punishment in Hades comes with no stated crime in our oldest source; the betrayal-of-Zeus motive (and the cheating-of-Death tale, which is in none of the seven) accretes later.

Verification: ✓ verified — Odyssey 11.593–600 gives the torment without cause; Bibliotheca 1.9.3 supplies the Aegina/Asopus betrayal.

## The mother of Jason

- **topic**: `jason-mother`
- **Characters**: `jason`, `aeson`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | Aeson, son of Cretheus, had a son Jason by Polymede, daughter of Autolycus. | Bibliotheca 1.9.16 |
| Apollonius | Aeson had wedded Alcimede, daughter of Phylacus (herself born of Clymene daughter of Minyas); she is Jason's mother. | Argonautica 1.45–47, 1.230–233 |
| Hyginus | Jason is the son of Aeson and Alcimede, Clymene's daughter — agreeing with Apollonius against Apollodorus. | Fabulae 13, 14 |

Significance: the leader of the Argonauts has two different mothers across the sources — a clean parentage fork that re-wires the maternal line of the saga's hero.

Verification: ✓ verified — Bibliotheca 1.9.16 (Polymede) and Argonautica 1.45–47 / Fabulae 14 (Alcimede) confirmed.

## The mother of Patroclus

- **topic**: `patroclus-mother`
- **Characters**: `patroclus`, `sthenele-acastus`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | Patroclus, son of Menoetius, by Sthenele daughter of Acastus. | Bibliotheca 3.13.8 |
| Pseudo-Apollodorus | The mother of Patroclus was Periopis, daughter of Pheres. | Bibliotheca 3.13.8 |
| Pseudo-Apollodorus (Philocrates) | The mother of Patroclus was Polymele, daughter of Peleus. | Bibliotheca 3.13.8 |
| Homer | Patroclus' ghost names only Menoetius as father and the exile from Opus; the mother's name is unstated. | Iliad 23.83–90 |

Significance: Apollodorus records three rival mothers for Achilles' comrade in a single passage — Sthenele of the Iolcan royal house, Periopis of the Pheraean line, or Polymele of Peleus' house — while Homer leaves the maternal line open.

Verification: ✓ verified — Bibliotheca 3.13.8 (Sthenele / Periopis / Polymele) and Iliad 23.83–90 (father only) confirmed against Perseus.

## Who was Minyas of Orchomenus?

- **topic**: `minyas-genealogy`
- **Characters**: `minyas-orchomenus`, `clymene-minyas`

| Author | Claim | Citation |
|---|---|---|
| Pausanias | Chryses son of Poseidon succeeded Phlegyas and begot Minyas, who built the treasury and begot Orchomenus the eponym. | Description of Greece 9.36.4–9.36.6 |
| Apollonius | Minyas the Aeolid built long ago the city of Orchomenus bordering on the Cadmeians; Jason's mother Alcimede was born of Clymene daughter of Minyas. | Argonautica 1.228–233, 3.1093–1095 |
| Hyginus | The Argonauts were called Minyae because Jason's mother was a daughter of Clymene, daughter of Minyas. | Fabulae 14.4 |

Significance: the name-giving king of the Minyae is either Pausanias' son of Chryses — Poseidon's son by Chrysogeneia, daughter of Sisyphus' son Almus, and so no descendant of Phlegyas — or Apollonius' Aeolid founder; the two genealogies give him rival fathers only if Apollonius' "Aeolid" means a son of Aeolus rather than a descendant.

Verification: ✓ verified — Pausanias 9.36.4–9.36.6 (Chryses → Minyas) and Argonautica 3.1094 (Αἰολίδην Μινύην, Minyas the Aeolid) confirmed against Perseus.

## Why is Athamas driven mad?

- **topic**: `cause-of-athamas-madness`
- **Characters**: `athamas`, `ino`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | Athamas loses the children of Ino through the wrath of Hera — a wrath rooted, elsewhere in Apollodorus, in his and Ino's rearing of the infant Dionysus, the son of Zeus by Semele. | Bibliotheca 1.9.2, 3.4.3 |
| Ovid | Juno, jealous of Ino's pride in her divine foster-child and her good fortune, descends to the underworld and sends the Fury Tisiphone to madden Athamas and Ino. | Metamorphoses 4.416–542 |
| Hyginus | Athamas, driven mad by Jove, slew his son Learchus; elsewhere Hyginus says that because Semele had lain with Jove, Juno was hostile to her whole race, and so Athamas in madness killed his son with arrows while hunting. | Fabulae 2, 5 |

Significance: Apollodorus and Ovid root the madness in the same wrath — Hera's anger over Athamas and Ino's rearing of Dionysus, Semele's son by Zeus, which in Ovid Juno carries out through the Fury Tisiphone; Hyginus divides, once making Jove himself the sender of the madness, once tracing it to Juno's hostility to Semele's whole race — the same catastrophe with different theological causes.

Verification: ✓ verified — Bibliotheca 1.9.2 (simple Hera-wrath) and 3.4.3 (Dionysus-nursing), Ovid Met. 4.416–542 (Juno and Tisiphone) confirmed; Hyginus Fabulae 2 (driven mad by Jove) and 5 (Juno hostile to Semele's race) added.

## How did Melicertes die?

- **topic**: `melicertes-death-cauldron-vs-leap`
- **Characters**: `athamas`, `ino`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | In one account Ino threw the boy Melicertes into a boiling cauldron, then leapt into the sea carrying the dead child. | Bibliotheca 3.4.3 |
| Ovid | The maddened Ino snatches the living Melicertes and leaps with him from a sea-cliff into the waves — no cauldron. | Metamorphoses 4.519–542 |
| Pausanias | Ino flung herself with Melicertes from the Molurian Rock; a dolphin bore the boy ashore, and as Palaemon he received the Isthmian honours. | Description of Greece 1.44.7–8 |

Significance: the child whose death founds the Isthmian games dies by boiling cauldron in one telling and is carried alive into the sea in others — the difference between a horror and a sea-change into the god Palaemon.

Verification: ✓ verified — Bibliotheca 3.4.3 (cauldron) against Ovid Met. 4.519–542 and Pausanias 1.44.7–8 (the leap and the dolphin).

## The father of Pelias

- **topic**: `pelias-paternity`
- **Characters**: `pelias`, `poseidon`, `cretheus`

| Author | Claim | Citation |
|---|---|---|
| Homer | Tyro bore Pelias and Neleus to Poseidon, who had come to her in the likeness of the river Enipeus. | Odyssey 11.253–254 |
| Pseudo-Apollodorus | Pelias and Neleus are the twin sons of Poseidon by Tyro. | Bibliotheca 1.9.8 |
| Hyginus | In the tale of the one-sandalled man Pelias is the son of Cretheus and Tyro — a mortal father in place of the god; yet Hyginus' own list of the sons of Neptune names Neleus and Pelias by Tyro. | Fabulae 12, 157 |

Significance: the usurper of Iolcus who launches the Argonaut voyage is a son of Poseidon in the mainstream and a son of the mortal Cretheus in one of Hyginus' tales, though Hyginus himself is divided — the divine paternity that dignifies the antagonist is not universal.

Verification: ✓ verified — Odyssey 11.253–254 and Bibliotheca 1.9.8 (Poseidon) against Fabulae 12 (Cretheus); Hyginus' own list of Neptune's sons (Fabulae 157) names Pelias by Tyro.

## The father of Aethlius

- **topic**: `aethlius-paternity`
- **Characters**: `aethlius`, `zeus`, `aeolus-hellene`, `protogeneia`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | Aethlius is the son of Zeus by Protogeneia, daughter of Deucalion. | Bibliotheca 1.7.2 |
| Pausanias | Pausanias records both: that Aethlius was a son of Zeus and Protogeneia, but adds that "they say Aethlius too was a son of Aeolus." | Description of Greece 5.1.3, 5.8.2 |

Significance: the founder of the Elean line hangs off Zeus in the mainstream account but is folded back into the Aeolid stock by a local Elean tradition — which, since he married the Aeolid Calyce, would make his marriage one between siblings.

Verification: ✓ verified — Bibliotheca 1.7.2 (Zeus + Protogeneia) and Pausanias 5.8.2 ("Aethlius too was a son of Aeolus") confirmed.

## The descent of Endymion

- **topic**: `endymion-parentage`
- **Characters**: `endymion`, `aethlius`, `zeus`, `calyce`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | Calyce and Aethlius had a son Endymion — "but some say that he was a son of Zeus." | Bibliotheca 1.7.5 |
| Pausanias | Endymion is the son of Aethlius, who was himself a son of Zeus and Protogeneia. | Description of Greece 5.1.3 |

Significance: the eternal sleeper loved by the Moon is an Aeolid great-grandson through Calyce and Aethlius in the systematic genealogy, yet Apollodorus himself preserves the rival claim that Zeus fathered him directly.

Verification: ✓ verified — Bibliotheca 1.7.5 ("but some say a son of Zeus") and Pausanias 5.1.3 confirmed.

## The origin of Cecrops I

- **topic**: `cecrops-origin`
- **Characters**: `cecrops`, `actaeus-athens`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | Cecrops, a son of the soil with a body compounded of man and serpent, was the first king of Attica; the country formerly called Acte he named Cecropia after himself. | Bibliotheca 3.14.1 |
| Hyginus | Cecrops, son of Terra (Earth), heads the list of the kings of the Athenians. | Fabulae 48 |
| Pausanias | Actaeus was the first king of what is now Attica; when he died, Cecrops, the son-in-law of Actaeus, received the kingdom. | Description of Greece 1.2.6 |

Significance: the founder of Athens is either the land's first autochthonous king or the successor of an earlier ruler Actaeus — a whole reign appears or vanishes with the teller, and Cecrops' marriage to Agraulus daughter of Actaeus sits awkwardly beside the soil-born genealogy.

Verification: ✓ verified — Bibliotheca 3.14.1 (autochthon, Cecropia); Fabulae 48 (earth-born); Description of Greece 1.2.6 (Actaeus first, Cecrops son-in-law) confirmed against the pinned corpus.

## The parentage of Amphictyon

- **topic**: `amphictyon-parentage`
- **Characters**: `amphictyon`, `deucalion`, `pyrrha`, `gaia`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | Amphictyon, third king of Attica, was a son of Deucalion (and Pyrrha) — the second child after Hellen. | Bibliotheca 1.7.2 |
| Pseudo-Apollodorus | "Some say that Amphictyon was a son of Deucalion, others that he was a son of the soil" — an autochthon like the kings he ruled among. | Bibliotheca 3.14.6 |

Significance: the king who received Attica after Cranaus is either the flood-survivor's son — knitting the Athenian throne into the Deucalionid stock — or one more earth-born Attic autochthon, owing nothing to the line of Hellen. Apollodorus preserves both within his own pages.

Verification: ✓ verified — Bibliotheca 1.7.2 (son of Deucalion) and 3.14.6 ("some say… a son of the soil") confirmed; Pausanias 1.2.6 names him king and Cranaus' son-in-law without pressing the descent.

## The father of Theseus

- **topic**: `theseus-paternity`
- **Characters**: `theseus`, `aegeus`, `poseidon`, `aethra`

| Author | Claim | Citation |
|---|---|---|
| Homer | Theseus is simply "son of Aegeus, a man like the immortals" — purely mortal paternity. | Iliad 1.265 |
| Pseudo-Apollodorus | Aegeus lay with Aethra, "but in the same night Poseidon also had connexion with her" — the paternity left open. | Bibliotheca 3.15.7 |
| Pausanias | Poseidon is said to have lain with Aethra on the island Sphaeria after a dream from Athena, and when Minos denied that Theseus was Poseidon's son, Theseus is said to have brought up from the sea the ring Minos threw in; in the Troezenian legend Pausanias also records, Aegeus left the tokens for the child. | Description of Greece 2.33.1, 1.17.3, 1.27.8 |
| Hyginus | Neptune and Aegeus both lay with Aethra the same night, but "Neptune conceded the child to Aegeus." | Fabulae 37 |

Significance: the founder-hero of Athens is the son of a mortal king, of the sea-god, or of both at once — a paternity the city itself never settled, half-claiming Theseus for the Aegean.

Verification: ✓ verified — Iliad 1.265 (son of Aegeus); Bibliotheca 3.15.7 and Hyginus 37 (the same-night reconciliation); Pausanias 2.33.1 (Poseidon at Sphaeria), 1.17.3 (Minos' ring) and 1.27.8 (Aegeus' tokens).

## The Amazon mother of Hippolytus

- **topic**: `theseus-amazon-wife-name`
- **Characters**: `theseus`, `antiope-amazon`, `hippolyta`, `hippolytus`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | Theseus carried off an Amazon whom he names Antiope and by her begot Hippolytus. | Epitome 1.16 |
| Pseudo-Apollodorus | Some call the captive Melanippe, and Simonides calls her Hippolyte — rival names for the same Amazon. | Epitome 1.16 |
| Hyginus | The Amazon is Antiope: Hercules gave her to Theseus as a captive, she bore him Hippolytus, and Theseus killed her because of an oracle of Apollo. | Fabulae 30, 241, 250 |
| Pausanias | The Amazon is Antiope in every account he gives — carried off by Peirithous and Theseus in Pindar, or in Hegias of Troezen surrendering Themiscyra for love of Theseus; Hippolyte is her sister, who led the Amazons against Athens and died of grief at Megara, where her tomb stands. | Description of Greece 1.2.1, 1.41.7 |

Significance: the warrior bride who bore Hippolytus is Antiope in Apollodorus' list, Melanippe in others, and Hippolyte in Simonides — three names for one captive, and she must never be merged with Antiope the Theban mother of Amphion.

Verification: ✓ verified — Epitome 1.16 (Antiope, Melanippe and Simonides' Hippolyte in the same passage); Fabulae 30, 241, 250 (Antiope); Pausanias 1.2.1, 1.41.7 (Antiope, and Hippolyte her sister).

## The father of Odysseus

- **topic**: `odysseus-paternity`
- **Characters**: `odysseus`, `laertes`, `sisyphus`, `anticleia`

| Author | Claim | Citation |
|---|---|---|
| Homer | Odysseus is the son of Laertes; in the underworld Anticleia tells of Laertes grieving in the country for his son's return, and says she herself died of longing for Odysseus, his counsels and his gentleness. | Iliad 3.200; Odyssey 11.85–96, 11.187–203 |
| Pseudo-Apollodorus | Ulysses sailed to Troy as son of Laertes and Anticlia. | Epitome 3.12 |
| Hyginus | Sisyphus seduced Anticleia while he delayed at her father Autolycus' house; some writers accordingly call Odysseus Sisyphean for his shrewdness. | Fabulae 201 |

Significance: the man of many devices is either the legitimate son of Laertes or the fruit of Sisyphus' cunning — a paternity dispute that explains the epithet some authors applied to his wit.

Verification: ✓ verified — Odyssey 11.85–96 (Anticleia, daughter of Autolycus, wife of Laertes); Epitome 3.12 (Laertes and Anticlia); Fabulae 201 (Sisyphus and Anticleia).

## The mother of Philammon

- **topic**: `philammon-mother`
- **Characters**: `philammon`, `chione-daedalion`, `apollo`

| Author | Claim | Citation |
|---|---|---|
| Ovid | Chione, daughter of Daedalion, lay with Apollo and Mercury on the same night; to Phoebus she bore Philammon, famous for song and lyre, twin to Autolycus. | Metamorphoses 11.301–317 |
| Hyginus | Apollo and Mercury slept the same night with Chione (or Philonis), daughter of Daedalion; by Apollo she bore Philammon, by Mercury Autolycus. | Fabulae 200 |
| Hyginus | Apollo begat Philammon on Leuconoe, daughter of Lucifer (Hesperos). | Fabulae 161 |

Significance: the singer who founded the Lernaean mysteries is either the son of Chione in the famous twin-birth tale that links him to Autolycus and Odysseus' line, or the child of a different woman in Lucifer's house.

Verification: ✓ verified — Metamorphoses 11.301–317 (Chione and twins); Fabulae 200 (Chione/Philonis and twins); Fabulae 161 (Leuconoe daughter of Lucifer).

## Penelope and Antinous

- **topic**: `penelope-antinous-affair`
- **Characters**: `penelope`, `antinous`, `odysseus`, `icarius`, `hermes`, `pan`

| Author | Claim | Citation |
|---|---|---|
| Homer | Penelope keeps faith for twenty years, beguiling the suitors with her weaving until Odysseus returns; Agamemnon's shade praises her prudent heart. | Odyssey 2.93–110; 11.444–446; 23.171–204 |
| Pseudo-Apollodorus | Some say Penelope was seduced by Antinous and sent away by Odysseus to her father Icarius; in Mantinea she is said to have borne Pan to Hermes. | Epitome 7.38 |
| Pausanias | The Mantineans say Odysseus cast Penelope out for paramours; she went first to Lacedaemon, then to Mantinea, where she died. | Description of Greece 8.12.6 |

Significance: the queen of Ithaca is either the unmatched type of marital fidelity in Greek epic or a figure later slandered with an affair that Homer's poem refuses to tell.

Verification: ✓ verified — Odyssey 2.93–110, 11.444–446 (faithful Penelope); Epitome 7.38 (seduced by Antinous, sent to Icarius, Pan by Hermes at Mantinea); Description of Greece 8.12.6 (Mantinean exile tradition).

## Penelope and Amphinomus

- **topic**: `penelope-amphinomus-affair`
- **Characters**: `penelope`, `amphinomus-dulichium`, `odysseus`

| Author | Claim | Citation |
|---|---|---|
| Homer | Penelope keeps faith; Amphinomus pleases her most of the suitors with his words, for he has good sense; Odysseus warns him to go home, but Athena binds him to fall by Telemachus' spear, and Telemachus strikes him down in the slaughter of the suitors — Penelope lives to know her husband again. | Odyssey 16.394–398; 18.125–157; 22.89–98; 23.171–204 |
| Pseudo-Apollodorus | Others say Penelope was seduced by Amphinomus and met her end at Odysseus' own hands on that account. | Epitome 7.39 |

Significance: the prudent Dulichian suitor whom Homer marks for death while Penelope survives becomes, in another ending, the alleged lover whose betrayal costs the queen her life at her husband's hand — a slander even harsher than the Antinous exile tradition.

Verification: ✓ verified — Odyssey 16–18, 22–23 (faithful Penelope, Amphinomus slain by Telemachus) against Epitome 7.39 confirmed against the pinned corpus (Perseus).

## How did Odysseus die?

- **topic**: `odysseus-death`
- **Characters**: `odysseus`, `telegonus-circe`, `circe`, `penelope`, `neoptolemus`, `thoas-aetolia`, `leontophonus`

| Author | Claim | Citation |
|---|---|---|
| Homer | Odysseus is reunited with Penelope, reconciled with Laertes, and survives the feud of the suitors' kin when Athena stays the slaughter; Teiresias foretells him a gentle death ἐξ ἁλός ("far from the sea", or "out of the sea") when sleek old age has worn him down, his people prosperous around him. | Odyssey 11.134–137; 23.171–204; 23.281–284; 24.330–360; 24.528–548 |
| Pseudo-Apollodorus | Telegonus, son of Odysseus and Circe, unknowingly kills his father with a sting-ray barb when he comes to Ithaca; Penelope is taken to Circe and married to Telegonus. | Epitome 7.16, 7.36–7.37 |
| Pseudo-Apollodorus | Some say the kinsfolk of the slain suitors accuse Odysseus; Neoptolemus, hoping to gain Cephallenia, condemns him to exile; Odysseus marries the daughter of Thoas in Aetolia, leaves Leontophonus, and dies in old age. | Epitome 7.40 |

Significance: the man of many wiles either lives on after Athena's peace to the gentle death in old age that Teiresias foretold, is killed by the son he begot on Circe, or ends his days as an exile in Aetolia — three incompatible closures to the same homecoming.

Verification: ✓ verified — Odyssey 23–24 (survival) and 11.134–137, 23.281–284 (Teiresias' prophecy); Epitome 7.36–7.37 (Telegonus); Epitome 7.40 (Neoptolemus' judgment and Aetolian death) confirmed against the pinned corpus (Perseus).

## Odysseus after Ithaca: Thesprotian kingship

- **topic**: `odysseus-thesprotian-kingship`
- **Characters**: `odysseus`, `penelope`, `callidice-thesprotian`, `polypoetes-thesprotian`, `poliporthes`, `tiresias`, `telemachus`

| Author | Claim | Citation |
|---|---|---|
| Homer | Telemachus is Odysseus' only son ("Odysseus begot me as his only son"); and after the suitors' slaughter Odysseus tells Penelope of the journey Teiresias laid on him: to go forth to many cities of men bearing an oar, till he comes to men who know nothing of the sea, to sacrifice to Poseidon and return home; and Teiresias foretold him a gentle death in sleek old age among a prosperous people. | Odyssey 11.121–137; 16.117–120; 23.264–284 |
| Pseudo-Apollodorus | After sacrificing to Hades, Persephone, and Tiresias, Odysseus journeys through Epirus, marries Callidice queen of the Thesprotians, reigns and begets Polypoetes; when Callidice dies he leaves the kingdom to their son and returns to Ithaca, where Penelope has borne Poliporthes in his absence. | Epitome 7.34–7.35 |

Significance: Homer closes with the king at home beside one son, with only the inland journey Teiresias laid on him still to come; Apollodorus makes that journey a Thesprotian reign, with a son by Callidice, and adds another son on Ithaca — a post-homecoming chapter Homer never tells.

Verification: ✓ verified — Odyssey 11.121–137, 16.117–120 and 23.264–284 against Epitome 7.34–7.35 confirmed against the pinned corpus (Perseus).

## Whom did Erechtheus slay at Eleusis?

- **topic**: `who-erechtheus-slew`
- **Characters**: `erechtheus`, `eumolpus`, `immaradus`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | Erechtheus slew Eumolpus himself, the Thracian son of Poseidon who led the Eleusinians. | Bibliotheca 3.15.4 |
| Pausanias | The man Erechtheus killed was Immaradus, son of Eumolpus; Eumolpus himself remained at Eleusis. | Description of Greece 1.27.4, 2.14.2 |

Significance: whether the Athenian king cut down the invading priest-king or only his son decides whether the founder of the Eleusinian Mysteries died in the war that the Mysteries' truce later commemorated.

Verification: ✓ verified — Bibliotheca 3.15.4 (Eumolpus slain) against Description of Greece 1.27.4 (Immaradus the victim, Eumolpus surviving).

## How Erechtheus died

- **topic**: `death-of-erechtheus`
- **Characters**: `erechtheus`, `poseidon`, `zeus`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | Poseidon, whose son Eumolpus Erechtheus had slain, destroyed Erechtheus and his whole house. | Bibliotheca 3.15.5 |
| Hyginus | At Neptune's request, Erechtheus was smitten with a thunderbolt by Jove (Zeus). | Fabulae 46 |
| Pausanias | Erechtheus was simply killed in the battle with the Eleusinians, alongside Immaradus — no divine smiting. | Description of Greece 1.38.3 |

Significance: the victor's death is the god's revenge in one telling, the king of heaven's thunderbolt in another, and an ordinary battlefield fall in the third — the same war won and lost three ways.

Verification: ✓ verified — Bibliotheca 3.15.5 (Poseidon destroys him), Fabulae 46 (Zeus' thunderbolt at Poseidon's request), Description of Greece 1.38.3 (killed in battle).

## The father of Ion

- **topic**: `ion-paternity`
- **Characters**: `ion`, `xuthus`, `apollo`, `creusa-athens`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | Xuthus, son of Hellen, married Creusa daughter of Erechtheus and by her had Achaeus and Ion. | Bibliotheca 1.7.3 |
| Pausanias | Ion is the son of Xuthus by the daughter of Erechtheus; below the Gateway of the Acropolis Pausanias shows the cave where Apollo is believed to have met Creusa, daughter of Erechtheus, but he names no child of that meeting. | Description of Greece 7.1.2, 1.28.4 |
| Euripides (Ion) | The god, not Xuthus, is Ion's true father: Apollo met Creusa in the cave below the Acropolis, and Ion is his son. | — |

Significance: the eponym of the Ionians is the lawful son of the Hellene Xuthus in every teller who names his father, but in Euripides' Ion, outside the seven, he is secretly Apollo's — the meeting Pausanias places in the cave below the Acropolis — turning Athens itself, not Thessaly, into the cradle of the Ionian race.

Verification: ✓ verified — Bibliotheca 1.7.3 and Description of Greece 7.1.2 (Xuthus the father) and Pausanias 1.28.4 (Apollo met Creusa in the cave below the Acropolis, no child named); the explicit Apollo-paternity is Euripides' Ion, out of the seven-source set, so it is carried as an outside claim.

## The eponym of the Achaeans

- **topic**: `achaean-eponym`
- **Characters**: `achaea`, `achaeus`, `xuthus`, `creusa-athens`, `zeus`

| Author | Claim | Citation |
|---|---|---|
| Hesiod | The genealogical roll at the close of the Theogony (Tier-B roster, Th. 1000) names Achaea among Zeus' offspring in the ethnic eponym series — a feminine figure paired with Hellen and Dorus at Th. 1002. | Theogony 1000 (roster line; English corpus ends at Medea/Medeus in Evelyn-White) |
| Pseudo-Apollodorus | The Achaeans take their name from Achaeus, son of Xuthus and Creusa daughter of Erechtheus — not from a daughter of Zeus. | Bibliotheca 1.7.3 |
| Pausanias | Gives Achaeus a historical career: return to Phthiotis, sons in Argos, and the naming of Peloponnesian peoples before the Dorian return. | Description of Greece 7.1.2–7.1.7 |

Significance: the Hesiodic roll preserves a feminine ethnic eponym in Zeus' catalogue, while the genealogists who map the post-flood division of Hellas make the name flow through the male hero Achaeus and the Athenian marriage of Xuthus — two incompatible founders for the same ethnonym.

Verification: ✓ verified — Bibliotheca 1.7.3 and Pausanias 7.1.2–7.1.7 (Achaeus line); Theogony 1000 Achaea entry follows project roster indexing (Hesiodic ethnic roll); no Pleiad mother for Achaea is named in the seven-source set.

## How many generations from Lelex to the eponyms?

- **topic**: `eponym-generation-count`
- **Characters**: `eurotas`, `myles`, `lelex-laconia`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | Eurotas is the son of Lelex directly, by the Naiad Cleocharia — Myles is omitted. | Bibliotheca 3.10.3 |
| Pausanias | Lelex's son Myles reigned next (the mill-inventor), and only on his death did his son Eurotas succeed — making Eurotas the grandson. | Description of Greece 3.1.1 |

Significance: a whole reign of the Laconian king-list appears or vanishes with the teller — the foundation of Sparta is one generation deeper in Pausanias than in Apollodorus.

Verification: ✓ verified — Bibliotheca 3.10.3 (Eurotas son of Lelex) against Description of Greece 3.1.1 (Myles between them).

## Whose son is Perieres?

- **topic**: `perieres-parentage`
- **Characters**: `perieres-aeolid`, `aeolus-hellene`, `cynortas`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus, Pausanias / the Aeolid tradition | Perieres is a son of Aeolus, listed among the Aeolids; he took Messene and married Gorgophone, and Pausanias too calls him the son of Aeolus. | Bibliotheca 1.7.3, 1.9.5; Description of Greece 2.21.7, 4.2.2, 6.22.2 |
| Pseudo-Apollodorus (the Laconian line) | "Many say that Perieres was not the son of Aeolus but of Cynortas, son of Amyclas" — the Spartan stemma, which Apollodorus follows when he comes to the family of Atlas. | Bibliotheca 1.9.5, 3.10.3 |

Significance: the seam where the Aeolid stemma meets the Laconian one — Perieres belongs to Thessaly's house of Aeolus or to the Spartan line of Amyclas, and the marriage to Gorgophone (a Perseid) sits on whichever side the teller chooses.

Verification: ✓ verified — Apollodorus himself reports both: a son of Aeolus at 1.7.3 and 1.9.5, where "many say… of Cynortas", and a son of Cynortes at 3.10.3; Pausanias calls him son of Aeolus (2.21.7, 4.2.2, 6.22.2), and his 3.1.3 gives Cynortas a son Oebalus, not Perieres.

## Whose son is Tyndareus?

- **topic**: `tyndareus-parentage`
- **Characters**: `tyndareus`, `perieres-aeolid`, `oebalus`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | Perieres by Gorgophone begat Tyndareus, Icarius, Aphareus and Leucippus. | Bibliotheca 1.9.5, 3.10.3 |
| Pausanias | Cynortas' son was Oebalus, and it is Oebalus (by Gorgophone) who fathers Tyndareus — the Spartan kings descend through Oebalus. | Description of Greece 3.1.3–4 |
| Hyginus | "Tyndareus, son of Oebalus." | Fabulae 78 |

Significance: an entire generation (Oebalus) is inserted or skipped between Perieres/Cynortas and Tyndareus, depending on whether the Aeolid or the Spartan king-list is followed.

Verification: ✓ verified — Bibliotheca 3.10.3 (Perieres) against Description of Greece 3.1.4 and Fabulae 78 (Oebalus).

## Whose son is Hyacinthus?

- **topic**: `hyacinthus-parentage`
- **Characters**: `hyacinthus`, `amyclas`, `oebalus`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus / Pausanias | Hyacinthus is a son of Amyclas (by Diomede), brother of Cynortas, who died before his father. | Bibliotheca 3.10.3; Description of Greece 3.1.3, 3.19.4 |
| Hyginus | Hyacinthus is a son of the later king Oebalus. | Fabulae 271 |

Significance: the youth Apollo loved is set a generation apart depending on the source — son of the founder of Amyclae, or of the king who later fathered Tyndareus.

Verification: ✓ verified — Bibliotheca 3.10.3 (Amyclas) against Fabulae 271 (Oebalus); Ovid (Met. 10) leaves the father unstressed.

## Who was Helen's mother?

- **topic**: `helen-parentage`
- **Characters**: `helen`, `leda`, `nemesis`, `zeus`

| Author | Claim | Citation |
|---|---|---|
| Homer / Pseudo-Apollodorus / Hyginus (mainline) | Leda, wife of Tyndareus, bore Helen to Zeus. Homer calls Helen the daughter of Zeus and names Castor and Polydeuces, Leda's sons, her brothers born of one mother; in Apollodorus and Hyginus Zeus comes to Leda as a swan. | Iliad 3.236–238, 3.418; Odyssey 11.298–300, 4.219; Bibliotheca 3.10.7; Fabulae 77 |
| Pseudo-Apollodorus (some say) / Hyginus / Pausanias (the egg of Nemesis) | Zeus pursued Nemesis, who laid an egg merely brought to Leda; Helen's true mother is Nemesis, Leda only her nurse. Apollodorus gives this as what some say; Hyginus tells the egg first, then the swan and Leda, and leaves the matter undecided. | Bibliotheca 3.10.7; Astronomica 2.8; Description of Greece 1.33.7 |

Significance: the most beautiful woman in the world is the daughter of a Spartan queen or of the goddess of retribution herself — and at Rhamnous Nemesis was worshipped as Helen's mother.

Verification: ✓ verified — Homer's Helen, daughter of Zeus and sister by one mother of Leda's sons (Iliad 3.236–238, 3.418; Odyssey 11.298–300, 4.219), Bibliotheca 3.10.7 and Fabulae 77 (Leda and the swan), and the egg of Nemesis in Apollodorus' own "some say" (Bibliotheca 3.10.7), Description of Greece 1.33.7 and Astronomica 2.8, where Hyginus leaves the matter undecided.

## Was the Helen of Troy real?

- **topic**: `helen-phantom-egypt`
- **Characters**: `helen`, `menelaus`, `proteus`, `paris`

| Author | Claim | Citation |
|---|---|---|
| Homer | Helen sailed from Troy with Menelaus and received Telemachus with him in Sparta — the queen at the feast is the same woman whose abduction began the war. | Odyssey 4.1–356 |
| Pseudo-Apollodorus | According to some, Menelaus had only a phantom of Helen made of clouds until he discovered the real queen at the court of Proteus in Egypt. | Epitome 6.29 |

Significance: the Returns shelf must hold two incompatible Helens — the wife who feasts in Lacedaemon in Homer's Odyssey and the cloud likeness some mythographers place at Troy while the true queen waits in Egypt.

Verification: ✓ verified — Odyssey 4.1–356 (Helen at the Spartan feast) against Epitome 6.29 ("phantom of her made of clouds" / "discovered Helen at the court of Proteus").

## Who was Mopsus of Colophon?

- **topic**: `mopsus-colophon-parentage`
- **Characters**: `mopsus-colophon`, `apollo`, `manto`, `rhacius-crete`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | Mopsus who defeated Calchas at Colophon is a son of Apollo and Manto. | Epitome 6.3 |
| Pausanias | Manto crossed to Asia, married Rhacius the Cretan, and bore Mopsus, who drove the Carians from the land. | Description of Greece 7.3.1–2 |

Significance: the seer who outprophesied Calchas has two parentages — divine paternity through Apollo in the Returns contest, or colonizer lineage through Rhacius and Manto in the foundation tale of the Ionian coast.

Verification: ✓ verified — Epitome 6.3 (Apollo and Manto) against Description of Greece 7.3.12 (Rhacius and Manto).

## Are the Dioscuri mortal or divine?

- **topic**: `dioscuri-paternity`
- **Characters**: `castor`, `polydeuces`, `tyndareus`, `zeus`

| Author | Claim | Citation |
|---|---|---|
| Homer | Castor and Polydeuces are both sons of Tyndareus by Leda — yet the earth holds them living on alternate days, honoured like gods. | Odyssey 11.298–304 |
| Apollonius of Rhodes | Leda bore the two at a single birth in the house of Tyndareus; yet the poet calls Polydeuces both Tyndarid and son of Zeus, and the pair the sons of Zeus. | Argonautica 1.146–150, 2.41–43, 2.163, 4.650–651 |
| Pseudo-Apollodorus / Hyginus | Zeus and Tyndareus lay with Leda the same night: she bore Polydeuces (and Helen) to Zeus, Castor (and Clytemnestra) to Tyndareus — so one twin is immortal, the other mortal. | Bibliotheca 3.10.7; Fabulae 77 |

Significance: whether the Dioscuri are wholly Tyndareus' mortal sons or a split mortal/immortal pair is the very point of their myth — for it is Polydeuces' divine half that he shares with dead Castor so the two alternate between Olympus and the grave.

Verification: ✓ verified — Odyssey 11.298–304 (both Tyndareus', alternating life) and Argonautica 1.146–150 (one birth in Tyndareus' house, though 2.43, 2.163 and 4.650–651 call Polydeuces and the pair sons of Zeus) against Bibliotheca 3.10.7 and Fabulae 77 (the split paternity).

## Who killed Phocus?

- **topic**: `phocus-murder`
- **Characters**: `phocus-aeacid`, `telamon`, `peleus`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | Peleus and Telamon together plotted against their half-brother Phocus, and one of them — in the lot that fell, Telamon — struck him dead with the quoit at the games; for the murder both were banished by Aeacus. | Bibliotheca 3.12.6 |
| Pausanias | Telamon and Peleus drew Phocus into a pentathlon, and when it was Peleus' turn to hurl the stone he struck Phocus on purpose, to please their mother; the sons of Endeis fled by ship, and Telamon, who denied plotting the death, was condemned as implicated and sailed to Salamis. Elsewhere too Pausanias has Peleus plot to kill Phocus on his return to Aegina. | Description of Greece 2.29.9–10, 10.30.4 |

Significance: the founding crime of the Aeacid diaspora — which sent Telamon to Salamis and Peleus to Phthia, and so seeded the two greatest Greek houses of the Trojan War — cannot agree on which brother's hand threw the fatal discus.

Verification: ✓ verified — Bibliotheca 3.12.6 (Telamon by the cast of the quoit, both exiled) against Pausanias 2.29.9–10 and 10.30.4 (Peleus' deliberate cast; Telamon's plea of innocence and his condemnation as implicated).

## Idas, Apollo and the choice of Marpessa

- **topic**: `marpessa-suitor`
- **Characters**: `idas`, `apollo`, `marpessa`

| Author | Claim | Citation |
|---|---|---|
| Homer | Idas, mightiest of men, took up his bow against Phoebus Apollo himself for the sake of fair-ankled Marpessa. | Iliad 9.557–564 |
| Pseudo-Apollodorus | Idas carried Marpessa off; when Apollo would have taken her, Zeus parted the rivals and let Marpessa choose — and she chose the mortal Idas, fearing the god would desert her when she aged. | Bibliotheca 1.7.8–9 |
| Pausanias | The chest of Cypselus showed "Idas bringing back Marpessa, not unwilling, from Apollo." | Description of Greece 5.18.2 |

Significance: a mortal who out-faces a god with the bow, and a woman granted the rarest thing in myth — the choice of her own husband, made against immortality.

Verification: ✓ verified — Iliad 9.557–564 (Idas vs Apollo) and Bibliotheca 1.7.8–9 (Marpessa's choice) confirmed; Pausanias 5.18.2 (the Cypselus chest) corroborates the willing return.

## Whose son is Idas?

- **topic**: `idas-parentage`
- **Characters**: `idas`, `aphareus`, `poseidon`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus / Apollonius | Idas is a son of Aphareus and Arene, the brother of Lynceus. | Bibliotheca 3.10.3; Argonautica 1.151 |
| Pseudo-Apollodorus (the variant) | "But according to many, Idas was begotten by Poseidon." | Bibliotheca 3.10.3 |

Significance: the strongest mortal of his age is, in the rival tradition, no mortal at all but a son of the sea-god — which alone could explain a man bold enough to draw his bow against Apollo.

Verification: ✓ verified — Bibliotheca 3.10.3 carries both the Aphareus parentage and the "many say Poseidon" variant; Apollonius 1.151 names him an Apharetid.

## Whose son is Meleager?

- **topic**: `meleager-father`
- **Characters**: `meleager`, `oeneus`, `ares`, `althaea`

| Author | Claim | Citation |
|---|---|---|
| Homer | Meleager is the son of Oeneus, king of Calydon — "Meleager, son of Oeneus." | Iliad 9.543 |
| Pseudo-Apollodorus | Lists Meleager among the children Althaea bore to Oeneus, but adds "they say that he was begotten by Ares." | Bibliotheca 1.8.2 |
| Hyginus | Oeneus and Mars (Ares) lay with Althaea in one and the same night, and from them Meleager was born. | Fabulae 171 |
| Ovid | Calls him Oeneus' son — "Oenides" — and has Althaea ask whether happy Oeneus shall enjoy his victorious son; his "Mavortius" (the martial one) may allude to Mars (Ares) but states no paternity. | Metamorphoses 8.414, 8.437, 8.486 |

Significance: the boar-slayer of Calydon is, in the older epic, simply the son of mortal Oeneus; the later mythographers slip the war-god into his begetting, so that the hero whose temper destroys his own house carries Ares' blood. Apollodorus preserves both readings side by side.

Verification: ✓ verified — Iliad 9.543 (Οἰνῆος… Μελέαγρος) and Bibliotheca 1.8.2 ("they say… by Ares") confirmed against Perseus; Hyginus 171 corroborates the divine paternity, while Ovid names Oeneus the father (Met. 8.414, 8.486) and his "Mavortius" (8.437) is an epithet, not a paternity.

## Whose daughter is Deianira?

- **topic**: `deianira-parentage`
- **Characters**: `deianira`, `oeneus`, `dionysus`, `althaea`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | Counts Deianira among the children of Oeneus and Althaea, yet notes she "is said to have been begotten by Dionysus." | Bibliotheca 1.8.1 |
| Hyginus | Liber (Dionysus), received as a guest, lay with Althaea and begot Deianira, giving Oeneus the vine in recompense. | Fabulae 129 |

Significance: Heracles' fatal wife is, in the household reckoning, a princess of Calydon — but the same sources whisper that the wine-god, not Oeneus, fathered her, the night Dionysus paid for his host's hospitality with the gift of the vine.

Verification: ✓ verified — Bibliotheca 1.8.1 carries both the Oeneus parentage and the "begotten by Dionysus" variant; Hyginus 129 (Oeneus) tells the guest-friendship and Liber's begetting of Deianira, confirmed against ToposText.

## Whose son is Thestius?

- **topic**: `thestius-parentage`
- **Characters**: `thestius`, `ares`, `agenor-aetolian`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | Thestius is born to Demonice by Ares — "Demonice had Evenus, Molus, Pylus, and Thestius by Ares." | Bibliotheca 1.7.7 |
| Pausanias | Citing the early poet Asius, makes Thestius the son of Agenor son of Pleuron, so that his fatherhood of Leda descends from the Aetolian house, not the war-god. | Description of Greece 3.13.8 |

Significance: the father of Leda and Althaea — the hinge that joins Calydon to Sparta — is in one line the son of Ares, in the other a purely human Aetolian; the choice decides whether the Tyndarids and the boar-hunters trace divine or mortal blood through Pleuron's house.

Verification: ✓ verified — Bibliotheca 1.7.7 (Thestius by Ares) and Pausanias 3.13.8 (Asius: Thestius son of Agenor son of Pleuron) confirmed against Perseus.

## Who was Tydeus' mother?

- **topic**: `tydeus-mother`
- **Characters**: `tydeus`, `periboea-oeneus`, `gorge`, `oeneus`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | Oeneus, having married Periboea daughter of Hipponous after Althaea's death, begot Tydeus by her — the dominant account. | Bibliotheca 1.8.4–5 |
| Pseudo-Apollodorus (Peisander's variant) | "But Peisander says that the mother of Tydeus was Gorge, for Oeneus by the will of Zeus lay with his own daughter." | Bibliotheca 1.8.5 |
| Hyginus | Names Periboea as the mother of Tydeus. | Fabulae 69, 70 |

Significance: whether the father of Diomedes — the second-greatest Greek at Troy — was born of Oeneus' second wife or, in the darker strand, of Oeneus' own daughter Gorge, hides an incest at the root of the Aetolian hero-line. Apollodorus alone preserves both, crediting the Gorge version to the epic poet Peisander.

Verification: ✓ verified — Bibliotheca 1.8.4–5 carries the Periboea parentage and the Peisander/Gorge variant in the same passage; Hyginus 69–70 corroborate Periboea.

## Was Amphidamas a son of Aleus or of Lycurgus?

- **topic**: `amphidamas-generation`
- **Characters**: `amphidamas-arcadia`, `aleus`, `lycurgus-arcadia`

| Author | Claim | Citation |
|---|---|---|
| Pausanias | Amphidamas is a son of Aleus, brother of Cepheus and Lycurgus — a generation above the boar-hunters. | Description of Greece 8.4.8 |
| Apollonius | The Argonaut catalogue brings "Amphidamas and Cepheus, who held Tegea and the allotment of Apheidas, two sons of Aleus." | Argonautica 1.161–164 |
| Pseudo-Apollodorus | Amphidamas is instead a son of Lycurgus (son of Aleus), brother of Ancaeus, Epochus, and Iasus — a generation below. | Bibliotheca 3.9.2 |

Significance: the slip of one generation tangles the Tegean Argonaut roster — whether Amphidamas sailed beside his brother Cepheus or beside his cousin Ancaeus — and it follows from the same uncertainty over whether Aleus' sons or Lycurgus' sons were the Tegean crew of the Argo.

Verification: ✓ verified — Pausanias 8.4.8 and Apollonius 1.161–164 make Amphidamas a son of Aleus; Apollodorus 3.9.2 makes him a son of Lycurgus, confirmed against Perseus.

## Whose daughter is Atalanta?

- **topic**: `atalanta-parentage`
- **Characters**: `atalanta`, `iasus-arcadia`, `schoeneus`, `clymene-minyas`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus (Arcadian) | Atalanta is the daughter of Iasus the Arcadian by Clymene daughter of Minyas — exposed at birth because her father wanted sons, and suckled by a she-bear. | Bibliotheca 3.9.2 |
| Pseudo-Apollodorus (Schoeneus) | Elsewhere the same author calls the boar-hunt Atalanta "daughter of Schoeneus," from Arcadia. | Bibliotheca 1.8.2 |
| Hyginus | Gives both: "Atalanta, daughter of Iasius," who exposed her son by Meleager on Mount Parthenius, against "Atalanta, daughter of Schoeneus," at the boar-hunt and in the foot-race. | Fabulae 70, 99, 173, 185, 244 |
| Ovid | The swift virgin whom Hippomenes wins in the footrace is Schoeneia, daughter of Schoeneus. | Metamorphoses 10.609, 10.660 |

Significance: the huntress comes with two fathers — Iasus, who exposed her at birth, and Schoeneus — and the ancient mythographers, Apollodorus among them, never settle which Atalanta is which, sometimes splitting her in two and sometimes merging her.

Verification: ✓ verified — Bibliotheca 3.9.2 (Iasus/Clymene) and 1.8.2 (Schoeneus) carry both filiations; Hyginus 70 and 99 (Iasius) and 173, 185 and 244 (Schoeneus) carry both as well; Ovid calls the runner Schoeneia (Metamorphoses 10.609, 10.660); checked against the pinned corpus.

## Who won the foot-race and married Atalanta?

- **topic**: `atalanta-husband`
- **Characters**: `atalanta`, `melanion`, `hippomenes`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | Melanion, the persistent Arcadian suitor, dropped Aphrodite's golden apples in the course, won the race, and so married Atalanta. | Bibliotheca 3.9.2 |
| Ovid | Hippomenes, great-grandson of Poseidon, wins Atalanta with the three golden apples of Venus; the pair, lying together in Cybele's shrine, are turned into lions. | Metamorphoses 10.560–707 |
| Hyginus | Names Hippomenes son of Megareus as the victor of the apple-race and Atalanta's husband. | Fabulae 185 |

Significance: the one race won by cunning rather than speed has two winners — the Arcadian Melanion of the local tradition and the Boeotian Hippomenes of Ovid — the same doubling that splits Atalanta's own parentage between Arcadia and Boeotia.

Verification: ✓ verified — Apollodorus 3.9.2 (Melanion) and Ovid Met. 10.560–707 / Hyginus 185 (Hippomenes) confirmed against Perseus.

## Who fathered Parthenopaeus?

- **topic**: `parthenopaeus-father`
- **Characters**: `parthenopaeus`, `atalanta`, `melanion`, `ares`, `meleager`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | Parthenopaeus is the son of Atalanta by Melanion — or, the same author adds, by Ares. | Bibliotheca 3.9.2 |
| Pseudo-Apollodorus | In the muster of the Seven he is "Parthenopaeus, son of Melanion." | Bibliotheca 3.6.3 |
| Hyginus | Makes him the son of Meleager by Atalanta — folding the boar-hunt lovers into his begetting. | Fabulae 70, 99, 270 |

Significance: the youngest and fairest of the Seven against Thebes hangs his paternity on Atalanta's tangled love-life — the husband Melanion, the war-god Ares, or her boar-hunt companion Meleager — so that the hero's blood is claimed at once for the mortal, the divine, and the Calydonian lines.

Verification: ✓ verified — Bibliotheca 3.9.2 (Melanion/Ares) and 3.6.3 (Melanion) and Hyginus 70/99/270 (Meleager) confirmed against Perseus/ToposText.

## Whose child is Echidna?

- **topic**: `echidna-parentage`
- **Characters**: `echidna`, `phorcys`, `ceto`, `tartarus`, `gaia`

| Author | Claim | Citation |
|---|---|---|
| Hesiod | Echidna, the half-maiden half-serpent, is born in the sequence of Phorcys and Ceto's monstrous brood (commonly read as their daughter). | Theogony 295–305 |
| Pseudo-Apollodorus | Echidna is the daughter of Tartarus and Gaia (Earth). | Bibliotheca 2.1.2 |

Significance: the "mother of monsters" is rooted either in the sea (Phorcys and Ceto) or in the very abyss (Tartarus and Earth) — a difference between a marine and a chthonic origin for the dam of Cerberus and the Hydra.

Verification: ✓ verified — Theogony 295–305 places her among the Phorcyad brood; Apollodorus 2.1.2 names Tartarus and Gaia, confirmed against Perseus.

## Whose child is Ladon, the apple-dragon?

- **topic**: `ladon-parentage`
- **Characters**: `ladon`, `phorcys`, `ceto`, `typhon`, `echidna`

| Author | Claim | Citation |
|---|---|---|
| Hesiod | The serpent that guards the golden apples is the youngest child of Ceto and Phorcys. | Theogony 333–336 |
| Pseudo-Apollodorus | The apple-guarding dragon is the offspring of Typhon and Echidna. | Bibliotheca 2.5.11 |

Significance: the dragon of the Hesperides is either a sea-born Phorcyad like the Gorgons, or one more beast of the Typhon–Echidna litter beside Cerberus and the Hydra.

Verification: ✓ verified — Theogony 333–336 (Ceto and Phorcys) and Apollodorus 2.5.11 (Typhon and Echidna) confirmed against Perseus.

## Whose child is the Chimera?

- **topic**: `chimera-parentage`
- **Characters**: `chimera`, `typhon`, `echidna`, `hydra`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | The Chimera is the offspring of Typhon and Echidna. | Bibliotheca 2.3.1 |
| Hesiod | In the Theogony the Chimera's mother is left ambiguous — the antecedent "she" may be Echidna or the Lernaean Hydra named just before. | Theogony 319–325 |

Significance: the fire-breathing hybrid is either another child of Echidna or, in the strict reading of Hesiod's lines, born of her own monstrous sister the Hydra — a knot in the brood's own genealogy.

Verification: ✓ verified — Apollodorus 2.3.1 (Typhon and Echidna); Theogony 319–325 carries the Echidna/Hydra ambiguity, confirmed against Perseus.

## Whose child is the Nemean Lion?

- **topic**: `nemean-lion-parentage`
- **Characters**: `nemean-lion`, `orthrus`, `echidna`, `chimera`, `typhon`

| Author | Claim | Citation |
|---|---|---|
| Hesiod | The Nemean Lion was borne to Orthrus by "her" — Echidna or the Chimaera, for the antecedent is ambiguous — and reared by Hera in the hills of Nemea. | Theogony 326–331 |
| Pseudo-Apollodorus | The lion is an invulnerable beast begotten by Typhon. | Bibliotheca 2.5.1 |
| Hyginus | The Nemean Lion, an invulnerable monster, was nourished by Luna (the Moon) in a two-mouthed cave. | Fabulae 30 |

Significance: the invulnerable lion of Heracles' first labour is either the whelp of Orthrus by Echidna or by the Chimaera, reared by Hera, or a son of Typhon — and Hyginus gives it to the Moon to nurse in a two-mouthed cave: irreconcilable origins for one beast.

Verification: ✓ verified — Theogony 326–331 (borne to Orthrus by Echidna or the Chimaera, the antecedent being ambiguous; reared by Hera) and Apollodorus 2.5.1 (begotten by Typhon; no lunar variant) confirmed against Perseus; Hyginus Fabulae 30 (nourished by Luna) against the pinned corpus.

## Whose child is the Sphinx?

- **topic**: `sphinx-parentage`
- **Characters**: `sphinx`, `orthrus`, `echidna`, `typhon`, `chimera`

| Author | Claim | Citation |
|---|---|---|
| Hesiod | The Sphinx (Phix), sister-beast of the Nemean Lion, was borne to Orthrus by "her" — Echidna or the Chimera named just before, for Hesiod's antecedent is ambiguous. | Theogony 326–327 |
| Pseudo-Apollodorus | The Sphinx is the daughter of Echidna and Typhon. | Bibliotheca 3.5.8 |

Significance: the riddling terror of Thebes descends either from the hound Orthrus or straight from Typhon himself — the same fork that splits her litter-mate the Nemean Lion, now reaching the figure already standing in the Theban sky.

Verification: ✓ verified — Theogony 326–327 (Orthrus, and a "she" who may be Echidna or the Chimera) and Apollodorus 3.5.8 (Typhon and Echidna) confirmed against Perseus.

## Whose child is Scylla, the sea-monster?

- **topic**: `scylla-parentage`
- **Characters**: `scylla-monster`, `phorcys`, `typhon`

| Author | Claim | Citation |
|---|---|---|
| Homer | Scylla is the child of Crataeis, who "bore her for a bane to mortals" — no father named. | Odyssey 12.124–125 |
| Pseudo-Apollodorus | Scylla is the daughter of Crataeis and Trienus, or of Phorcus (Phorcys). | Epitome 7.20 |
| Hyginus | Lists Scylla among the monstrous offspring of Typhon and Echidna. | Fabulae preface |

Significance: the cliff-monster of the strait is variously a daughter of the obscure Crataeis, of the old sea-god Phorcys (sister then to the Gorgons), or one more of Typhon's brood — and a separate strand (Ovid) makes her no monster by birth at all, but a nymph whom Circe poisoned into the thing that haunts the rock.

Verification: ✓ verified — Homer Od. 12.124–125 (Crataeis) and Apollodorus Epit. 7.20 (Crataeis/Phorcus) confirmed against Perseus; Hyginus' preface places her in the Typhon–Echidna litter.

## Who was Amphitryon's mother?

- **topic**: `amphitryon-mother`
- **Characters**: `amphitryon`, `anaxo-alcaeus`, `astydamia-pelops`, `alcaeus-perseid`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | Alcaeus had Amphitryon and Anaxo by Astydamia, daughter of Pelops — but some say by Laonome, daughter of Guneus, and others by Hipponome, daughter of Menoeceus. | Bibliotheca 2.4.5 |
| Pausanias | Amphitryon is son of Alcaeus by Laonome of Pheneus, daughter of Guneus, and not by Lysidice, daughter of Pelops. | Description of Greece 8.14.2 |

Significance: three rival mothers within and across sources for the Perseid prince who married Alcmena; `astydamia-pelops` carries Apollodorus' primary reading only. Not Astydamia wife of Acastus at Iolcus (`astydamia-acastus`).

## Whose son is Heracles?

- **topic**: `heracles-father`
- **Characters**: `heracles`, `zeus`, `amphitryon`, `alcmene`

| Author | Claim | Citation |
|---|---|---|
| Hesiod | Alcmene "was joined in love with Zeus who drives the clouds and bare Heracles" — the divine sire. | Theogony 526–532, 943–944 |
| Pseudo-Apollodorus | On one night Zeus came to Alcmene in the likeness of Amphitryon, and the next Amphitryon himself returned; she bore Heracles to Zeus and Iphicles to Amphitryon. | Bibliotheca 2.4.8 |
| Homer | Hera's trick at the birth has Zeus boast that the child of his blood born that day would rule — so Heracles is Zeus' son, cheated of Mycenae by Eurystheus. | Iliad 19.95–133 |

Significance: the archetypal double-fatherhood — the same night gives Alcmene a god's son and a man's, the divine Heracles and the mortal Iphicles — so the hero is at once a Perseid prince and the son of Zeus, the tension that drives Hera's hatred and the whole career of labours.

Verification: ✓ verified — Hesiod Theog. 526–532 (Zeus the father), Apollodorus 2.4.8 (the two nights, the twin paternity), and Homer Il. 19.95–133 (Zeus' oath and Hera's trick) confirmed against Perseus.

## What became of Erginus after the Minyan war?

- **topic**: `erginus-fate`
- **Characters**: `erginus-orchomenus`, `heracles`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | Having received arms from Athena and taken the command, Heracles killed Erginus, put the Minyans to flight, and compelled them to pay the Thebans double the tribute. | Bibliotheca 2.4.11 |
| Pausanias | Heracles conquered the Orchomenians and their king Erginus son of Clymenus; Erginus made peace, later took a young wife by oracle, and begot Trophonius and Agamedes. | Description of Greece 9.17.2, 9.37.3–9.37.5 |

Significance: the Minyan king whom Heracles overthrew either dies in the rout that wins Megara for the hero or survives to restore his former wealth and father Trophonius and Agamedes, builders of Apollo's temple at Delphi and of Hyrieus' treasury — the same war, two incompatible fates for the same king.

Verification: ✓ verified — Bibliotheca 2.4.11 (Erginus slain) and Pausanias 9.37.3–9.37.4 (peace, late marriage, Trophonius and Agamedes) confirmed against Perseus.

## Whose son is Augeas?

- **topic**: `augeas-father`
- **Characters**: `augeas`, `helios`, `poseidon`, `eleius-elis`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | Augeas was a son of the Sun, Helios — or, some say, of Poseidon (others of Phorbas), king of Elis and rich in herds. | Bibliotheca 2.5.5 |
| Pausanias | Eleius had a son Augeas; those who exaggerate his glory give a turn to the name Eleius and make Helius his father. | Description of Greece 5.1.9 |

Significance: the owner of the inexhaustible herds whose stables Heracles must flush is fittingly made a son of the Sun — the divine cattle-lord — though a rival tradition grounds him in Poseidon or in a mortal king of Elis, the glory of the solar descent against a plainer pedigree.

Verification: ✓ verified — Apollodorus 2.5.5 carries Helios with the Poseidon/Phorbas variants; Pausanias 5.1.9 makes Eleius the father and the Helios paternity a flattering turn of his name, confirmed against the pinned corpus.

## Who killed Eurystheus?

- **topic**: `eurystheus-slayer`
- **Characters**: `eurystheus`, `hyllus`, `iolaus`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | When Eurystheus pursued the Heraclids and was routed in Attica, Hyllus pursued him and cut off his head. | Bibliotheca 2.8.1 |
| Pausanias | After the battle with the Heraclids Eurystheus fled from Attica and was killed by Iolaus on the road from Megara to Corinth, where his tomb is shown. | Description of Greece 1.44.10 |

Significance: the persecutor of Heracles' line falls at last either to the hero's eldest son Hyllus or to his old companion Iolaus, the two who carried Heracles' cause into the next generation — and in Apollodorus Alcmene's vengeance on his severed head caps the feud that began before Heracles was born.

Verification: ✓ verified — Apollodorus 2.8.1 (Hyllus beheads Eurystheus) and Pausanias 1.44.10 (Iolaus kills him as he flees, by his tomb on the road from Megara to Corinth) confirmed against Perseus.

## Birth order of the Hundred-Handers

- **topic**: `hundred-handers-birth-order`
- **Characters**: `cottus`, `gyges-hecatoncheir`, `briareus`, `uranus`, `gaia`

| Author | Claim | Citation |
|---|---|---|
| Hesiod | The Hundred-Handers Cottus, Briareos, and Gyes are named last among the children of Earth and Heaven, after the Titans and the Cyclopes. | Theogony 139–153 |
| Pseudo-Apollodorus | Sky, having wedded Earth, "begat first the Hundred-handed, as they are named: Briareus, Gyes, Cottus" — the very first-born, before the Cyclopes and the Titans. | Bibliotheca 1.1.1 |

Significance: the same three monstrous brothers are placed at opposite ends of the first generation — Hesiod's afterthought to the Titans against Apollodorus' first issue of Sky and Earth — reshuffling the whole opening of the cosmos and which children Uranus first feared and bound.

Verification: ✓ verified — Hesiod Theog. 139–153 (Hundred-Handers named after Titans and Cyclopes) and Apollodorus Bibliotheca 1.1.1 (the Hundred-handed begotten first) confirmed against the pinned corpus (Perseus).

## When and why were the Gigantes born?

- **topic**: `gigantes-parentage`
- **Characters**: `gigantes`, `uranus`, `gaia`, `cronus`

| Author | Claim | Citation |
|---|---|---|
| Hesiod | The Giants spring from the bloody drops of the castrated Uranus that fell upon Gaia — in the same gush that bore the Erinyes and the Meliae, at the moment of Cronus' deed against his father. | Theogony 183–186 |
| Pseudo-Apollodorus | Gaia conceived the Giants by Sky (Uranus) and brought them forth in her wrath over the fallen Titans — a second revolt bred to avenge the older defeated race, not born from the castration wound itself. | Bibliotheca 1.6.1 |

Significance: the earthborn army of the Gigantomachy is either coeval with the very first violence of the succession myth — sprung from Uranus' blood alongside the Furies — or a later brood raised specifically to punish Zeus for overthrowing Cronus, shifting the war's motive from primal cosmic crime to dynastic revenge.

Verification: ✓ verified — Hesiod Theog. 183–186 (Giants from Uranus' blood on Earth) and Apollodorus Bibliotheca 1.6.1 (Giants born of Gaia's wrath over the Titans) confirmed against the pinned corpus (Perseus).

## Whose children are the Erinyes (Furies)?

- **topic**: `erinyes-parentage`
- **Characters**: `erinyes`, `uranus`, `gaia`, `aether`

| Author | Claim | Citation |
|---|---|---|
| Hesiod | Gaia (Earth) brought forth the strong Erinyes from the bloody drops of the castrated Uranus that fell upon her. | Theogony 183–187 |
| Pseudo-Apollodorus | The Furies — Alecto, Tisiphone and Megaera — were born from the drops of blood of the castrated Uranus, keeping to Hesiod's cosmogony. | Bibliotheca 1.1.4 |
| Hyginus | The three Furies (Alecto, Megaera, Tisiphone) are children of Aether and Terra (Earth), not spirits sprung from Uranus' wound. | Fabulae preface |

Significance: the avengers of kin-bloodshed have two incompatible origins — born of the primal violence against a father (Hesiod, Apollodorus) versus an ordinary pairing of upper air and earth (Hyginus) — so the very crime they punish either is or is not written into their birth.

Verification: ✓ verified — Hesiod Theog. 183–187 and Apollodorus Bibliotheca 1.1.4 (Furies from the blood-drops of Uranus) and Hyginus Fabulae preface (Furies as children of Aether and Terra) confirmed against the pinned corpus (Perseus).

## Antaeus' father: Earth or Poseidon?

- **topic**: `antaeus-parentage`
- **Characters**: `antaeus-giant`, `poseidon`, `gaia`

| Author | Claim | Citation |
|---|---|---|
| Hyginus | Antaeus is a son of Terra (Earth) — the Libyan giant Hercules slew, who forced visitors to wrestle and killed them when exhausted. | Fabulae 31 |
| Pseudo-Apollodorus | Antaeus, the giant who ruled Libya and killed strangers by forcing them to wrestle, is a son of Poseidon. | Bibliotheca 2.5.11 |

Significance: the giant's two filiations each anchor a different half of his legend — descent from Earth explains the secret of his strength (he is invincible while he touches his mother), while descent from Poseidon explains the temple of skulls he raises to the sea-god. The sources let the clash stand rather than reconcile it.

Verification: ✓ verified — Hyginus Fabulae 31 (Antaeus son of Earth) and Apollodorus Bibliotheca 2.5.11 (Antaeus son of Poseidon) confirmed against the pinned corpus (Perseus). Distinct from the Arcadian Argonaut Antaeus, son of Lycurgus (Apollonius, Argonautica 1.161).

## Whose son is the giant Tityos?

- **topic**: `tityos-parentage`
- **Characters**: `tityos`, `gaia`, `zeus`

| Author | Claim | Citation |
|---|---|---|
| Homer | Tityos is the son of glorious Gaia (Earth), seen by Odysseus among the punished dead. | Odyssey 11.576 |
| Pseudo-Apollodorus | Tityos was a son of Zeus and Elare, daughter of Orchomenus; Zeus hid her under the earth for fear of Hera, and there Earth brought the monstrous child to birth. | Bibliotheca 1.4.1 |

Significance: the giant whose crime against Leto defines him is either a pure son of Earth (Homer's stark cosmic monster) or a concealed bastard of Zeus reborn from the ground (Apollodorus' harmonizing version, which still routes the birth through Earth) — so his outrage is either an earth-born sacrilege or, awkwardly, a son's assault on his own father's consort. Apollonius preserves the same compromise: Elare bore him, but Earth nursed him and gave him a second birth (Argonautica 1.761–762).

Verification: ✓ verified — Homer Odyssey 11.576 ("Tityos, son of glorious Gaia") and Apollodorus Bibliotheca 1.4.1 (son of Zeus and Elare, brought to birth by Earth) confirmed against the pinned corpus (Perseus); Apollonius Argonautica 1.759–762 corroborates the double-birth harmonization.

## Whose daughters are the Hesperides?

- **topic**: `hesperides-parentage`
- **Characters**: `hesperides`, `aegle-hesperid`, `erytheia-hesperid`, `hesperia-hesperid`, `arethusa-hesperid`, `nyx`, `erebus`, `atlas`

| Author | Claim | Citation |
|---|---|---|
| Hesiod | Nyx (Night) bore the Hesperides alone, among her dark brood, to guard the golden apples beyond glorious Ocean — no father named. | Theogony 213–216 |
| Hyginus | The Hesperides are listed among the children of Nox (Night) and Erebus. | Fabulae, preface (Theogony) |
| Pherecydes (via Hyginus) | When Earth's golden apples were planted in Juno's garden by Mount Atlas, the daughters of Atlas kept plucking them, and Juno set the serpent there as guard — whether these daughters are the Hesperides, whose apples the serpent guards, is not said. | Astronomica 2.3.1 |

Significance: the keepers of the golden apples are powers of evening sprung from primeval Night — fatherless in Hesiod, fathered by Erebus in Hyginus — or, if the daughters of Atlas in Pherecydes are the Hesperides, daughters of the Titan, anchored to the same western edge of the world where he upholds the sky: a shift from cosmic abstraction to Titan lineage that mirrors the Moirai's double parentage.

Verification: ✓ verified — Hesiod Theogony 213–216 (Nyx, lying with none, bears the Hesperides), Hyginus Fabulae preface (from Night and Erebus) and Astronomica 2.3.1 (Pherecydes: Atlas' daughters pluck the apples, not named as Hesperides) confirmed against the pinned corpus (Perseus); Bibliotheca 2.5.11 names four Hesperides but gives them no parent.

## Whose daughter is Styx?

- **topic**: `styx-parentage`
- **Characters**: `styx`, `oceanus`, `tethys`, `nyx`, `erebus`

| Author | Claim | Citation |
|---|---|---|
| Hesiod | Styx is the eldest and chiefest of the Oceanid daughters of Oceanus and Tethys. | Theogony 361, 383–385 |
| Pseudo-Apollodorus | Styx is named among the Oceanids born to Ocean and Tethys. | Bibliotheca 1.2.2 |
| Hyginus | Styx is listed among the children of Nox (Night) and Erebus. | Fabulae, preface (Theogony) |

Significance: the goddess of the binding oath is either the foremost of the world-encircling river's daughters (Hesiod, Apollodorus), which roots the divine oath in the same Ocean stream a tenth of whose water she is, or a child of primeval Night and Erebus (Hyginus) — recasting the oath-power as a creature of darkness rather than of the cosmic waters, in step with Hyginus' wider habit of routing primordial figures back through Nox.

Verification: ✓ verified — Hesiod Theogony 361 and 383–385 (eldest Oceanid of Ocean and Tethys) and Apollodorus Bibliotheca 1.2.2 (Oceanid line) confirmed against the pinned corpus (Perseus); Hyginus Fabulae preface lists Styx under Nox and Erebus per the project's pre-verified canonical facts.

## Who was the mother of Rhesus?

- **topic**: `rhesus-mother`
- **Characters**: `euterpe`, `calliope`, `strymon`, `rhesus`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | Euterpe bore Rhesus, the Thracian king slain by Diomedes at Troy, to the river-god Strymon — "but some say his mother was Calliope." | Bibliotheca 1.3.4 |
| Homer | Knows Rhesus only as the son of Eïoneus, with no Muse as his parent, when Odysseus and Diomedes kill him in his camp by night. | Iliad 10.435, 10.474–502 |

Significance: the Thracian ally cut down with his white horses on the night raid is, in the mythographic genealogies, the child of a Muse by the river Strymon — and Apollodorus himself cannot settle which Muse, naming Euterpe but admitting the rival claim of her sister Calliope, while Homer's epic gives the king a wholly mortal father in Eïoneus and no divine mother at all.

Verification: ✓ verified — Bibliotheca 1.3.4 carries both the Euterpe parentage and the "some say Calliope" variant in the same sentence; Homer Iliad 10 names Rhesus son of Eïoneus, confirmed against the pinned corpus (Perseus).

## Schedius' father — Iphitus or Perimedes?

- **topic**: `schedius-parentage`
- **Characters**: `schedius-phocis`, `hector`

| Author | Claim | Citation |
|---|---|---|
| Homer | In the Catalogue of Ships, Schedius and Epistrophus, sons of great-souled Iphitus son of Naubolus, are captains of the Phocians. | Iliad 2.517–518 |
| Homer | When Hector smites Schedius beneath the collar-bone, he is the son of Iphitus, far the best of the Phocians, king over many men at Panopeus. | Iliad 17.304–311 |
| Homer | In the scattered fight at the ships, Hector slew Schedius son of Perimedes, a leader of the Phocians. | Iliad 15.515–516 |

Significance: Homer names the same Phocian captain twice with different fathers — Iphitus in the muster-roll and Book 17, Perimedes in Book 15 — so the genealogical line behind one Catalog of Ships entry cannot be stated without a dispute badge.

Verification: ✓ verified — all three Iliad passages confirmed against the pinned corpus (Perseus); the contradiction is internal to Homer, not an inter-author clash.

## Hippothous' father — Lethus or Pelasgus?

- **topic**: `hippothous-pelasgian-parentage`
- **Characters**: `hippothous-pelasgian`, `lethus-pelasgian`, `pelasgus-larissa`, `teutamus-pelasgian`

| Author | Claim | Citation |
|---|---|---|
| Homer | Hippothous and Pylaeus lead the Pelasgi from deep-soiled Larisa as sons twain of Pelasgian Lethus, son of Teutamus. | Iliad 2.820–855 |
| Homer | When Hippothous drags Patroclus by the foot, he is the glorious son of Pelasgian Lethus. | Iliad 17.275–315 |
| Pseudo-Apollodorus | Among the allies who joined the Trojans, Hippothous is son of Pelasgus from Larissa. | Epitome 3.35 |

Significance: the Pelasgian captain at Troy has a full three-generation stemma in Homer (Teutamus → Lethus → Hippothous) but a single named father in Apollodorus' ally catalogue — the atlas wires both parent edges under one topic rather than choosing one genealogy.

Verification: ✓ verified — Iliad 2.820–855, 17.275–315 and Epitome 3.35 confirmed against the pinned corpus (Perseus).

## The death of Thersites

- **topic**: `thersites-death`
- **Characters**: `thersites`, `achilles`, `penthesilea`

| Author | Claim | Citation |
|---|---|---|
| Homer | Thersites survives the Iliad — last seen rebuked and beaten at assembly after railing at Agamemnon; the poem ends with Hector's funeral and no further mention of his death. | Iliad 2.211–277 |
| Pseudo-Apollodorus | After Achilles killed Penthesilea and fell in love with her in death, Thersites jeered at him; Achilles slew him for it. | Epitome 5.1 |

Significance: the reviling common soldier, whom the Iliad last shows beaten at the assembly and never kills, is in the Epic Cycle aftermath preserved by Apollodorus slain by Achilles for jeering at him after Penthesilea's death — an Aethiopis episode outside the Iliad itself.

Verification: ✓ verified — Iliad 2.211–277 (Thersites beaten, no death) against Epitome 5.1 (Achilles slays Thersites after Penthesilea) confirmed against the pinned corpus (Perseus).

## Which Muse mothered the Sirens?

- **topic**: `sirens-mother`
- **Characters**: `sirens`, `achelous`, `melpomene`, `terpsichore`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | The Sirens are the daughters of the river-god Achelous and the Muse Melpomene. | Bibliotheca 1.3.4, Epitome 7.18 |
| Hyginus | The Sirens are the daughters of the River Achelous and the Muse Melpomene. | Fabulae 125, 141 |
| Apollonius | The Sirens are the daughters of Achelous and the Muse Terpsichore, born on the isle Anthemoessa. | Argonautica 4.892–896 |

Significance: the parentage of the death-singing Sirens names two different Muses as their mother by the same river-god — Melpomene in the mythographers (Apollodorus, Hyginus) but Terpsichore in Apollonius — so that the choice of Muse, both of them sisters of song, reassigns the Sirens' lethal music to one or the other branch of the Muses' family while leaving Achelous fixed as the father.

Verification: ✓ verified — Apollodorus Bibliotheca 1.3.4 and Epitome 7.18 (Achelous and Melpomene), Hyginus Fabulae 125 and 141 (Achelous and Melpomene), and Apollonius Argonautica 4.892–896 (Achelous and Terpsichore) confirmed against the pinned corpus (Perseus) and the project's pre-verified canonical facts.

## Was Orpheus the son of the Muse Calliope?

- **topic**: `orpheus-parentage`
- **Characters**: `calliope`, `orpheus`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | Calliope bore Orpheus (and Linus) to Oeagrus, or nominally to Apollo. | Bibliotheca 1.3.2 |
| Apollonius | Orpheus, whom Calliope bore wedded to Thracian Oeagrus near the Pimpleian height. | Argonautica 1.23 |
| Hyginus | Orpheus is the son of Oeagrus and the Muse Calliope. | Fabulae 14 |
| Pausanias | It is one of the untruths believed by the Greeks that Orpheus was a son of the Muse Calliope; he was in truth a son of the daughter of Pierus. | Description of Greece 9.30.4 |

Significance: the mythographic and Argonautic tradition makes the archetypal singer the child of the foremost Muse — a fitting divine pedigree for his irresistible song — but Pausanias singles this very descent out as a popular falsehood, demoting Orpheus' mother from the goddess Calliope to a mortal daughter of Pierus and stripping away the marvels (charmed beasts, the descent to Hades) that the Muse-parentage was held to explain.

Verification: ✓ verified — Apollodorus Bibliotheca 1.3.2, Apollonius Argonautica 1.23, and Hyginus Fabulae 14 (Calliope as mother) and Pausanias Description of Greece 9.30.4 (the rejection) confirmed against the pinned corpus (Perseus) and the project's pre-verified canonical facts.

## When may Orpheus look back at Eurydice?

- **topic**: `eurydice-return-condition`
- **Characters**: `orpheus`, `eurydice-orpheus`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | Pluto promised Eurydice would follow if Orpheus did not turn until he reached his own house; he disobeyed, beheld his wife, and she turned back. | Bibliotheca 1.3.2 |
| Ovid | Orpheus received Eurydice on the condition that he not turn his eyes back until he had left the vales of Avernus; not far from the margin of the upper earth, fearing she might falter and longing to see her, he looked back — and instantly she slipped away. | Metamorphoses 10.50–63 |

Significance: both sources agree that a single backward glance destroys the bargain — but Apollodorus sets the safe limit at Orpheus' own house, while Ovid places the fatal test at the threshold of the upper world, so the distance Eurydice must travel in silence and the exact moment of failure differ between the mythographer's spare account and Ovid's psychologically charged scene.

Verification: ✓ verified — Apollodorus Bibliotheca 1.3.2 and Ovid Metamorphoses 10.50–63 (citation corrected from 10.77–95) confirmed against the pinned corpus (Perseus) and the project's pre-verified canonical facts.

## Whose children are the Muses?

- **topic**: `muse-parentage`
- **Characters**: `clio`, `polyhymnia`, `urania`, `zeus`, `mnemosyne`, `uranus`

| Author | Claim | Citation |
|---|---|---|
| Hesiod | The nine Muses are the daughters of Zeus and Mnemosyne (Memory), begotten in Pieria over nine nights. | Theogony 53–62, 75–79, 915–917 |
| Pseudo-Apollodorus | By Memory (Mnemosyne) Zeus had the Muses — Calliope, Clio, Melpomene, Euterpe, Erato, Terpsichore, Urania, Thalia, and Polymnia. | Bibliotheca 1.3.1 |
| Pausanias | The elegist Mimnermus, he records, makes the elder Muses daughters of Uranus, and other, younger Muses the children of Zeus. | Description of Greece 9.29.4 |

Significance: the canonical descent of the Muses from Zeus and Mnemosyne — a single divine sisterhood of memory and song shared by Hesiod and the mythographers — is set against the elegist Mimnermus, as Pausanias records him, for whom the elder Muses are daughters of Uranus and only a younger set the children of Zeus; Pausanias also hears that the mortal Pierus established the nine and gave them their present names, and that some made the so-called children of the Muses sons of Pierus' daughters instead.

Verification: ✓ verified — Hesiod Theogony 53–62, 75–79, 915–917 (Zeus and Mnemosyne), Pseudo-Apollodorus Bibliotheca 1.3.1 (the nine borne by Memory to Zeus), and Pausanias Description of Greece 9.29.4 (Mimnermus: the elder Muses daughters of Uranus, the younger of Zeus) confirmed against the pinned corpus (Perseus) and the project's pre-verified canonical facts.

## Whose children are the Charites (Graces)?

- **topic**: `charites-parentage`
- **Characters**: `thalia-charis`, `zeus`

| Author | Claim | Citation |
|---|---|---|
| Hesiod | Eurynome, the daughter of Ocean, bore Zeus three Charites — Aglaia, Euphrosyne, and lovely Thaleia. | Theogony 907–911 |
| Pseudo-Apollodorus | By Eurynome, daughter of Ocean, Zeus had the Graces — Aglaia, Euphrosyne, and Thalia. | Bibliotheca 1.3.1 |
| Pausanias | Hesiod makes the Graces daughters of Zeus and Eurynome under the names Euphrosyne, Aglaia and Thalia; but Antimachus calls them daughters of Aegle and the Sun, and Homer, who knows the Charites, names only Pasithea and a Grace wedded to Hephaestus. | Description of Greece 9.35.4–9.35.5 |

Significance: the canonical Hesiodic descent of the three named Graces from Zeus and the Oceanid Eurynome — shared by the mythographer Apollodorus — is set against rival ancient accounts that Pausanias collects, in which the Graces are children of Aegle and the Sun (Antimachus) and in which Homer names a wholly different pair (Pasithea, the bride promised to Sleep, and an unnamed Grace married to Hephaestus), so that even the parentage and the very names of the Charites vary by author.

Verification: ✓ verified — Hesiod Theogony 907–911 (Zeus and Eurynome; "lovely Thaleia"), Pseudo-Apollodorus Bibliotheca 1.3.1 (the three Graces by Eurynome), and Pausanias Description of Greece 9.35.4–9.35.5 (the Hesiodic line plus the Antimachus and Homeric variants) confirmed against the pinned corpus (Perseus) and the project's pre-verified canonical facts.

## What kind of goddess is Hecate?

- **topic**: `hecate-sphere`
- **Characters**: `hecate`

| Author | Claim | Citation |
|---|---|---|
| Hesiod | Hecate is a benevolent universal honorand: Zeus left her the share of earth, sky and sea she held under the older gods, and she favours kings in judgement, warriors, horsemen, fishermen and herdsmen, and nurtures the young. | Theogony 411–452 |
| Apollonius | Hecate is the dread, night-wandering patron of sorcery whom Medea serves as priestess — queen among the dead, propitiated by night at a pit with torches, honey and a black ewe, coming serpent-crowned from the depths when called as Brimo. | Argonautica 3.210, 3.515, 3.1025–1041, 3.1211 |
| Ovid | Hecate is the three-faced goddess of enchantment and the powers of Night, whose herbs and altars belong to magic and whom Medea and Circe invoke. | Metamorphoses 7.74, 7.241–242 |

Significance: the same daughter of Perses and Asteria is presented in radically different keys — Hesiod's hymnic, kindly cosmic power whose privilege predates and survives the Olympian order, against the later poets' chthonic, torch-bearing mistress of witchcraft, the dead and the crossroads. The parentage itself is undisputed (Hesiod and Apollodorus agree on Perses and Asteria); what the authors contest is her very nature and sphere.

Verification: ✓ verified — Hesiod Theogony 404–452 (parentage and the benevolent triple share), Pseudo-Apollodorus Bibliotheca 1.2.4 (Perses and Asteria), Apollonius Argonautica 3.1025–1041, 3.1211 (the night rite, black ewe and Brimo) and 4.829 (mother of Scylla as Crataeis), and Ovid Metamorphoses 7 (the magic patron) confirmed against the pinned corpus (Perseus) and the project's pre-verified canonical facts.

## How many Horae, and who are they?

- **topic**: `horae-roster`
- **Characters**: `eunomia`, `dike`, `eirene`

| Author | Claim | Citation |
|---|---|---|
| Hesiod | Themis bore Zeus three Horae — Eunomia (Order), Dike (Justice) and blooming Eirene (Peace), "who mind the works of mortal men." | Theogony 901–906 |
| Hyginus | The Horae, daughters of Jove and Themis, are an expanded set: Auco, Eunomia (Order), Pherusa, Carpo (Fruit), Dike (Justice), Euporia, Eirene (Peace), Orthosie and Thallo. | Fabulae 183 |

Significance: Hesiod's canonical triad of moral-civic Horae — Order, Justice and Peace — is set against the larger, partly seasonal-agricultural catalogue preserved by Hyginus, so that the number and even the membership of the Seasons varies by author; the three Hesiodic sisters (Eunomia, Dike, Eirene) recur in Hyginus's list but are folded into a wider company of Hours.

Verification: ✓ verified — Hesiod Theogony 901–906 (the three Horae Eunomia, Dike, Eirene) and Hyginus Fabulae 183 (the nine-name catalogue including the same three) confirmed against the pinned corpus (Perseus) and the project's pre-verified canonical facts.

## How did Palamedes die?

- **topic**: `palamedes-death-manner`
- **Characters**: `palamedes`, `odysseus`, `diomedes`, `agamemnon`, `nauplius-amymone`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | The allies stoned Palamedes in the Greek camp at Troy on a forged charge of treason; Agamemnon was Odysseus' accomplice in the murder. | Epitome 3.8, 6.8 |
| Hyginus | Odysseus forged a letter and buried gold in Palamedes' tent; the allies stoned him as a traitor. | Fabulae 105 |
| Pausanias (Cypria) | Palamedes was drowned when he put out to catch fish; Diomedes and Odysseus were his murderers. | Description of Greece 10.31.2 |

Significance: the Epic Cycle and Returns agree that Odysseus hated the counsellor who exposed his feigned madness, but Apollodorus and Hyginus send him to death by stoning in camp while Pausanias, citing the lost Cypria, knows drowning on a fishing expedition — the injustice Nauplius avenges on the fleet is the same, the manner of death is not.

Verification: ✓ verified — Apollodorus Epitome 3.8, 6.8; Hyginus Fab. 105; Pausanias 10.31.2 confirmed against the pinned corpus (Perseus).

## Nestor's queen: Eurydice or Anaxibia?

- **topic**: `nestor-wife-identity`
- **Characters**: `nestor`, `eurydice-nestor`, `anaxibia-nestor`, `clymenus-pylos`, `cratieus-pylos`

| Author | Claim | Citation |
|---|---|---|
| Homer | Nestor's revered wife at the Pylians' sacrifice is Eurydice, eldest daughter of Clymenus; in the same passage Polycaste, youngest daughter of Nestor, bathes Telemachus. | Odyssey 3.450–495 |
| Hyginus | In the catalogue of the host against Troy, Thrasymedes follows Nestor as "his brother, by Eurydice", just before Antilochus, son of Nestor; only if he is read as Nestor's son does Eurydice become Nestor's wife, for the text as it stands calls him a brother. | Fabulae 97 |
| Pseudo-Apollodorus | Nestor married Anaxibia, daughter of Cratieus, and begot Pisidice, Polycaste, Perseus, Stratichus, Aretus, Echephron, Pisistratus, Antilochus, and Thrasymedes. | Bibliotheca 1.9.9 |

Significance: the queen of sandy Pylos — mother in Apollodorus' full stemma of the princes Homer shows at the feast — bears one name in epic (Eurydice daughter of Clymenus) and another in the mythographer's genealogy (Anaxibia daughter of Cratieus). The same royal household, the same children in later reckoning, but a classic wife-name clash; not to be confused with the homonymous Anaxibia who married Pelias (Bibliotheca 1.9.10).

Verification: ✓ verified — Odyssey 3.450–495 (Eurydice wife of Nestor, daughter of Clymenus), Hyginus Fabulae 97 (Thrasymedes, "his brother", by Eurydice), and Pseudo-Apollodorus Bibliotheca 1.9.9 (Anaxibia, daughter of Cratieus) confirmed against the pinned corpus (Perseus).

## Pelias' wife

- **topic**: `pelias-wife-identity`
- **Characters**: `pelias`, `anaxibia-pelias`, `bias-aeolid`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | Pelias dwelt in Thessaly and married Anaxibia, daughter of Bias, and begat Acastus and the daughters Pisidice, Pelopia, Hippothoe, and Alcestis — though according to some his wife was Phylomache, daughter of Amphion. | Bibliotheca 1.9.10 |
| Hyginus | Acastus is son of Pelias and Anaxibia, daughter of Bias, of Iolchus; Alcestis is daughter of Pelias and Anaxibia, Bias' daughter. | Fabulae 14.4, 51 |

Significance: Apollodorus' primary stemma names Anaxibia daughter of Bias as queen of Iolcus and mother of the Peliades, but the same passage records the alternate wife-name Phylomache daughter of Amphion — a quiet genealogical fork within one author. Not to be confused with the homonymous Anaxibia who married Nestor (Bibliotheca 1.9.9) or the Danaid Anaxibia (`anaxibia-danaid`).

Verification: ✓ verified — Bibliotheca 1.9.10 and Hyginus Fabulae 14.4, 51 confirmed against the pinned corpus (Perseus).

## Who begot Nausithous?

- **topic**: `nausithous-parentage`
- **Characters**: `nausithous-phaeacian`, `poseidon`, `periboea-phaeacian`, `odysseus`, `calypso`, `circe`

| Author | Claim | Citation |
|---|---|---|
| Homer | Nausithous, founder of the Phaeacians on Scheria, was born from Poseidon and Periboea daughter of Eurymedon; he begat Rhexenor and Alcinous. | Odyssey 6.1–13, 7.40–75 |
| Hesiod | Calypso was joined to Odysseus in sweet love and bore him Nausithous and Nausinous. | Theogony 1017–1018 |
| Hyginus | Circe lay with Ulysses, conceived, and bore two sons, Nausithous and Telegonus. | Fabulae 125 |

Significance: Homer's Phaeacian founder is a divine son of Poseidon, while Hesiod and Hyginus attach the name Nausithous to a son of Odysseus — by Calypso in Hesiod, by Circe in Hyginus — either a homonym or a competing genealogy for the same legendary name.

Verification: ✓ verified — Odyssey 7.40–75 (Poseidon and Periboea), Theogony 1017–1018 (Calypso and Odysseus), and Hyginus Fabulae 125 (Circe and Ulysses) confirmed against the pinned corpus (Perseus).

## The parentage of Theoclymenus

- **topic**: `theoclymenus-parentage`
- **Characters**: `theoclymenus`, `polypheides`

| Author | Claim | Citation |
|---|---|---|
| Homer | Theoclymenus is the son of Polypheides, himself a Melampodid seer made prophet by Apollo after Amphiaraus' death; father and son dwell at Hyperesia in the Argive tradition embedded in Telemachus' voyage. | Odyssey 15.225–260 |
| Hyginus | In the catalogue of augurs, Theoclymenus is son of Proteus (with a garbled aside naming Thestor and Telemus). | Fabulae 128 |

Significance: Telemachus' companion at Pylos and Ithaca is either a named link in Homer's Melampodid prophecy-chain or a figure Hyginus attaches to the Egyptian sea-god Proteus — the same name, two unrelated parentages.

Verification: ✓ verified — Odyssey 15.225–260 (Polypheides and Theoclymenus) and Hyginus Fabulae 128 (son of Proteus) confirmed against the pinned corpus (Perseus).

## The death of Apsyrtus

- **topic**: `apsyrtus-death`
- **Characters**: `apsyrtus-colchis`, `medea-colchis`, `jason`, `aeetes`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | Medea murdered her brother Apsyrtus aboard the fleeing Argo, cut him limb from limb, and threw the pieces into the sea so Aeetes would gather the child's limbs and fall behind in pursuit; Zeus later sent storm and demanded purification for the murder. | Bibliotheca 1.9.23–24 |
| Apollonius | Apsyrtus is an adult commander who pursues the Argonauts; Medea promises to beguile him to come alone to hear her, Jason lies in ambush on the sacred island of Artemis, and Apsyrtus is slain there — Zeus is wrathful at the ruthless murder and the Argo must be purified by Circe. | Argonautica 4.303, 4.391–481, 4.557 |

Significance: the same fratricide that delays Aeetes' pursuit is told in two incompatible keys — Pherecydes' child-dismemberment at sea, preserved by Apollodorus, against Apollonius' Hellenistic softening into an adult's ambush on land with Jason as the slayer and Medea as the lure.

Verification: ✓ verified — Bibliotheca 1.9.23–24 (brother aboard ship, limb from limb, Tomi) and Apollonius Argonautica 4.391–481, 4.557 (pursuit, beguilement, Artemis island, Jason's ambush, Zeus' wrath) confirmed against the pinned corpus (Perseus).

## The death of Medea's children at Corinth

- **topic**: `medea-children-corinth`
- **Characters**: `medea-colchis`, `jason`, `mermerus-corinth`, `pheres-corinth`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | Some say Medea herself killed the children she had borne Jason when she fled Corinth after sending the poisoned robe to Glauce. | Bibliotheca 1.9.28 |
| Pseudo-Apollodorus | Another tradition: she left the children still infants as suppliants on the altar of Hera of the Height, and the Corinthians removed them and wounded them to death. | Bibliotheca 1.9.28 |
| Pausanias | At Corinth the sons Mermerus and Pheres were stoned to death by the Corinthians because of Medea's gifts to Glauce; their tomb stood above the Well of Glauce and the city long offered them cult. | Description of Greece 2.3.6–7 |

Significance: the most famous later version (Euripides' deliberate infanticide) is not in the pinned corpus, but the surviving Greek sources already fork on agency — Medea as killer in one Apollodoran strand, the Corinthians as killers in another, with Pausanias naming the victims and grounding the stoning in local cult.

Verification: ✓ verified — Bibliotheca 1.9.28 (both Apollodoran traditions) and Pausanias Description of Greece 2.3.6–7 (Mermerus, Pheres, stoning, tomb) confirmed against the pinned corpus (Perseus).

## Ixion's cloud-mate and the birth of Centaurus

- **topic**: `ixion-cloud-mother`
- **Characters**: `centauros`, `ixion`, `nubes-ixion`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | Zeus fashioned a cloud in Hera's likeness; Ixion lay with it and the cloud bore Centaurus. | Epitome 1.20 |
| Hyginus | Ixion's mate is Nubes (the cloud); centaurs such as Nessus are sons of Ixion and Nubes. | Fabulae 34 |

Significance: the progenitor of the wild centaurs is born from a cloud in both traditions, but Apollodorus makes the cloud Zeus' trap in Hera's shape while Hyginus names a distinct cloud-mate Nubes — do not merge with `nephele` the Athamantid cloud.

Verification: ✓ verified — Epitome 1.20 and Hyginus Fabulae 34 confirmed against the pinned corpus.

## Parentage of Nessus

- **topic**: `nessus-parentage`
- **Characters**: `nessus`, `ixion`, `nubes-ixion`, `centauros`

| Author | Claim | Citation |
|---|---|---|
| Hyginus | Nessus is a centaur, son of Ixion and Nubes. | Fabulae 34 |
| Encyclopedic tradition | Nessus is son of Centaurus (progenitor of the centaur stock). | — |

Significance: Hyginus gives direct parentage to Ixion and the cloud; the Centauros-son genealogy is common in later summaries but is not attested in the seven atlas lenses — model Hyginus in data, narrate the other branch in prose on `centauros`.

Verification: ✓ verified — Hyginus Fabulae 34 confirmed against the pinned corpus.

## Parentage of Endeïs

- **topic**: `endeis-parentage`
- **Characters**: `endeis`, `chiron`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | Endeis is daughter of Sciron. | Bibliotheca 3.12.6 |
| Hyginus | Endeis is daughter of Chiron; Peleus and Telamon are sons of Aeacus and Endeis. | Fabulae 14.2 |

Significance: the Aeacid queen's parentage forks between a Megarian warlord and the just centaur — only the Hyginus edge is wired (`chiron` parent `endeis`); Sciron stays prose until promoted.

Verification: ✓ verified — Bibliotheca 3.12.6 and Fabulae 14.2 confirmed against the pinned corpus.

## Parentage of Peirithous

- **topic**: `peirithous-paternity`
- **Characters**: `peirithous`, `ixion`, `zeus`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | Pirithous is son of Ixion from Larissa. | Bibliotheca 1.8.2 |
| Hyginus | Peirithous is son of Ixion, brother of Centaurus, in the roll of the Argonauts; yet Hyginus' list of the sons of Jove includes Pirithous by Dia, daughter of Deioneus. | Fabulae 14.2, 155 |
| Homer | Zeus loved the wife of Ixion, who bore Peirithous; in the Catalogue Polypoetes is son of Peirithous whom immortal Zeus begat. | Iliad 14.317–328, 2.740–741 |

Significance: the Lapith king is Ixion's son in Apollodorus' genealogy and divinely begotten in Homer, while Hyginus gives both fathers in different lists — the same double-paternity pattern as Theseus.

Verification: ✓ verified — Bibliotheca 1.8.2, Fabulae 14.2 and 155, Iliad 14.317–328 and 2.740–741 confirmed against the pinned corpus.

## Parentage of Amphitrite

- **topic**: `amphitrite-parentage`
- **Characters**: `amphitrite`, `doris-oceanid`, `nereus`, `oceanus`, `tethys`

| Author | Claim | Citation |
|---|---|---|
| Hesiod | Amphitrite is born to Nereus and Doris among the Nereids. | Theogony 240–264 |
| Pseudo-Apollodorus | Amphitrite is among the Nereids born to Nereus and Doris. | Bibliotheca 1.2.7 |
| Pseudo-Apollodorus | Amphitrite is among the Oceanids born to Ocean and Tethys. | Bibliotheca 1.2.2 |

Significance: the sea-queen sits in both genealogies — Nereid daughter of the Old Man of the Sea in Hesiod and the Nereid roll, but an Oceanid in Apollodorus' Titan catalogue. The atlas wires both parent sets under the shared topic rather than flattening her to one line.

Verification: ✓ verified — Theogony 240–264 and Bibliotheca 1.2.2, 1.2.7 confirmed against the pinned corpus.

## Mother of Tyndareus, Hippocoon, and Icarius

- **topic**: `tyndareus-mother`
- **Characters**: `tyndareus`, `hippocoon`, `icarius`, `batia-naiad`, `gorgophone`, `oebalus`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus (Stesichorean line) | Gorgophone, daughter of Perseus, bore Tyndareus, Icarius, Aphareus, and Leucippus to Perieres. | Bibliotheca 1.9.5, 3.10.3 |
| Pausanias | Gorgophone, daughter of Perseus, bore Aphareus and Leucippus to Perieres; widowed, she married Oebalus and bore him Tyndareus, so that Aphareus is Tyndareus' brother on his mother's side. He names no mother for Icarius or Hippocoon. | Description of Greece 3.1.4, 4.2.4, 2.21.7 |
| Pseudo-Apollodorus (rival line) | Oebalus begat Tyndareus, Hippocoon, and Icarius by the Naiad nymph Batia. | Bibliotheca 3.10.4 |

Significance: the Spartan royal house forks not only on whether Tyndareus is son of Perieres or of Oebalus (`tyndareus-parentage`), but on whether his mother is a Perseid princess or a Laconian Naiad — the same fork that decides Hippocoon and Icarius' maternity.

Verification: ✓ verified — Bibliotheca 1.9.5, 3.10.3–3.10.4 and Description of Greece 3.1.4, 4.2.4, 2.21.7 confirmed against the pinned corpus.

## Mother of Lycaon

- **topic**: `lycaon-mother`
- **Characters**: `lycaon`, `pelasgus-arcadia`, `cyllene-oread`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus (main line) | Pelasgus begat Lycaon by Meliboea, daughter of Ocean. | Bibliotheca 3.8.1 |
| Pseudo-Apollodorus (others) | Pelasgus begat Lycaon by a nymph named Cyllene. | Bibliotheca 3.8.1 |

Significance: at the very root of the Arcadian royal house, Lycaon's maternity forks between an Oceanid princess and a mountain nymph of Cyllene — the same peak later famed as Hermes' birthplace and as the Pleiads' birth-mountain.

Verification: ✓ verified — Bibliotheca 3.8.1 confirmed against the pinned corpus.

## Actaeon's offense

- **topic**: `actaeon-offense`
- **Characters**: `actaeon`, `aristaeus`, `autonoe`, `artemis`, `zeus`, `semele`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus (Acusilaus) | Zeus was angry at Actaeon because he wooed Semele. | Bibliotheca 3.4.4 |
| Pseudo-Apollodorus (others) | Actaeon saw Artemis bathing and was punished for it. | Bibliotheca 3.4.4 |
| Hyginus | Actaeon saw Diana bathing, desired her, and Diana set horns on his head so his own dogs tore him apart. | Fabulae 180–181 |
| Ovid | Actaeon wandered into Gargaphie, saw Diana bathing, and was transformed into a stag until his hounds ran him down. | Metamorphoses 3.138–252 |

Significance: Apollodorus preserves two incompatible charges against the hunter grandson of Cadmus without choosing between them — the Semele-wooing strand ties Actaeon's ruin to the Theban house's divine affairs, while Hyginus and Ovid fix the offense on the sacred bath of Artemis alone.

Verification: ✓ verified — Bibliotheca 3.4.4 confirmed against the pinned corpus; Hyginus and Ovid bath-narratives align with `actaeon-artemis`.

## Regional affiliation of Smyrna

- **topic**: `smyrna-regional-affiliation`
- **Places**: `smyrna`

| Strand | Claim | Citation |
|---|---|---|
| Aeolian | Smyrna was one of the twelve Aeolian cities on the coast, on the site later called the old town. | Description of Greece 7.5.1 |
| Ionian | Ionians from Colophon displaced the Aeolians and later admitted Smyrna to the Ionian assembly at Panionium; elsewhere Pausanias calls the Smyrnaeans an Ionian people. | Description of Greece 7.5.1, 4.21.5 |

Significance: the city's ethnic label forks within the atlas lenses — geographic metadata prefers the Aeolian sub-region (`aeolis`), while Pausanias also records its Ionian membership and Ionian resettlement.

Verification: ✓ verified — Description of Greece 7.5.1 and 4.21.5 confirmed against the pinned corpus.

## Parentage of Peirene

- **topic**: `peirene-parentage`
- **Characters**: `peirene-naiad`, `achelous`, `oebalus`

| Author | Claim | Citation |
|---|---|---|
| Pausanias | Peirene is daughter of Achelous; by Poseidon she bore Leches and Cenchrias, eponyms of Corinth's harbours. | Description of Greece 2.2.3 |
| Pausanias (rival line) | In the poem called the Great Eoeae, Peirene is said to be a daughter of Oebalus. | Description of Greece 2.2.3 |

Significance: the Corinthian spring nymph's genealogy forks within a single Pausanias passage — Achelous' river-house versus the Spartan/Laconian stem of Oebalus — without either line being dismissed.

Verification: ✓ verified — Description of Greece 2.2.3 confirmed against the pinned corpus.

## Children of Endymion

- **topic**: `endymion-children`
- **Characters**: `endymion`, `aetolus`, `iphianassa-elean`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | Endymion had by a Naiad nymph — or, as some say, by Iphianassa — a son Aetolus. | Bibliotheca 1.7.6 |
| Pausanias | Endymion begat Paeon, Epeius, Aetolus, and Eurycyda by a mortal wife — Asterodia, or Cromia daughter of Itonus, or Hyperippe daughter of Arcas. | Description of Greece 5.1.4 |

Significance: Aetolus' maternity forks three ways — unnamed Naiad, named princess Iphianassa, or one of Pausanias' mortal queens — while all strands agree Endymion fathered the eponym of Aetolia.

Verification: ✓ verified — Bibliotheca 1.7.6 and Description of Greece 5.1.4 confirmed against the pinned corpus.

## Mother of Bucolion

- **topic**: `bucolion-mother`
- **Characters**: `bucolion-trojan`, `calybe-nymph`, `abarbarea-trojan`, `laomedon`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | Laomedon begat a son Bucolion by a nymph Calybe. | Bibliotheca 3.12.3 |
| Homer | Bucolion was son of lordly Laomedon, his eldest born, though the mother that bare him was unwed; while shepherding his flocks he lay with the fountain-nymph Abarbarea, who bare twin sons Aesepus and Pedasus. | Iliad 6.1–35 |

Significance: Apollodorus names the nymph Calybe as Bucolion's mother, whom Homer leaves unnamed, saying only that she bore him out of wedlock; Homer's fountain-nymph Abarbarea is Bucolion's lover and the mother of his twin sons, not his mother, so the atlas keeps the two nymphs apart rather than merging them.

Verification: ✓ verified — Bibliotheca 3.12.3 and Iliad 6.1–35 confirmed against the pinned corpus.

## Parentage of Callisto

- **topic**: `callisto-parentage`
- **Characters**: `callisto`, `lycaon`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus (Eumelus and others) | Callisto is the daughter of Lycaon, who ruled in Arcadia. | Bibliotheca 3.8.2 |
| Pseudo-Apollodorus (Hesiod) | Callisto is one of the nymphs. | Bibliotheca 3.8.2 |
| Pseudo-Apollodorus (Asius) | Callisto is a daughter of Nycteus. | Bibliotheca 3.8.2 |
| Pseudo-Apollodorus (Pherecydes) | Callisto is a daughter of Ceteus. | Bibliotheca 3.8.2 |
| Hyginus | The maiden of the Great Bear is Callisto, daughter of Lycaon who ruled in Arcadia, citing Hesiod as authority. | Astronomica 2.1.1 |
| Pausanias | Lycaon had a daughter Callisto, loved by Zeus and turned into a bear by Hera. | Description of Greece 8.3.6 |

Significance: at the root of the Arcadian bear-myth, Callisto's maternity forks between a Lycaonid princess and several nymph or collateral-royal lines that Apollodorus records without choosing among them — the Hesiodic nymph strand underpins her `oread` kind, while Pausanias and Hyginus keep the Lycaonid default.

Verification: ✓ verified — Bibliotheca 3.8.2, Astronomica 2.1.1, and Description of Greece 8.3.6 confirmed against the pinned corpus.

## Consort and maternity of Arcas' sons

- **topic**: `arcas-consort-mother`
- **Characters**: `arcas`, `erato-dryad`, `chrysopelia-naiad`, `elatus-arcadia`

| Author | Claim | Citation |
|---|---|---|
| Pausanias | Arcas' wife was no mortal woman but a Dryad nymph named Erato, by whom he had Azan, Apheidas, and Elatus. | Description of Greece 8.4.2 |
| Pseudo-Apollodorus (default) | Arcas had two sons, Elatus and Aphidas, by Leanira daughter of Amyclas. | Bibliotheca 3.9.1 |
| Pseudo-Apollodorus (some say) | The same sons were born of Meganira daughter of Croco. | Bibliotheca 3.9.1 |
| Pseudo-Apollodorus (Eumelus) | The same sons were born of a nymph Chrysopelia. | Bibliotheca 3.9.1 |

Significance: Pausanias' Dryad marriage gives Arcas three eponymous sons including Azan, while Apollodorus' roll names only Elatus and Aphidas and forks their mother three ways — mortal Leanira, mortal Meganira, or the nymph Chrysopelia — without harmonizing the son-lists.

Verification: ✓ verified — Description of Greece 8.4.2 and Bibliotheca 3.9.1 confirmed against the pinned corpus.

## Mother of Sarpedon

- **topic**: `sarpedon-mother`
- **Characters**: `sarpedon`, `zeus`, `europa`, `laodameia-lycian`

| Author | Claim | Citation |
|---|---|---|
| Homer | Sarpedon, captain of the Lycians at Troy, is the son of Zeus and Laodameia, daughter of Bellerophon. | Iliad 6.198–199 |
| Pseudo-Apollodorus | Europa bore Zeus three sons in Crete — Minos, Sarpedon, and Rhadamanthys — "but according to Homer, Sarpedon was a son of Zeus by Laodamia, daughter of Bellerophon"; driven out by Minos, this Sarpedon became king of Lycia, and Zeus granted him to live for three generations. | Bibliotheca 3.1.1–3.1.2 |
| Hyginus | Sarpedon, whom Patroclus slew, is the son of Jove and Europa, brother of Minos and Rhadamanthus. | Fabulae 106, 155, 178 |

Significance: Zeus is the father everywhere, but the mother moves Sarpedon across two generations and two houses — a grandson of Bellerophon in Homer, a brother of Minos in the mythographers. Apollodorus records Homer's version himself and bridges the gap with a life three generations long, so the atlas keeps one `sarpedon` star and tags the two mothers instead of splitting the figure.

Verification: ✓ verified — Iliad 6.198–199 (English and Greek), Bibliotheca 3.1.1–3.1.2, and Fabulae 106, 155, 178 confirmed against the pinned corpus. The `sarpedon-parent-europa` edge previously listed `homer` among its sources; Homer never names Europa as Sarpedon's mother, so that attribution was removed.

## Heracles on the Argo

- **topic**: `heracles-on-the-argo`
- **Characters**: `heracles`, `hylas`, `omphale`, `jason`

| Author | Claim | Citation |
|---|---|---|
| Apollonius of Rhodes | Heracles joins the Argo of his own will, straight from carrying the Erymanthian boar alive to Mycenae; he is left behind in Mysia searching for Hylas, destined to go back to the labours of Eurystheus. | Argonautica 1.122–131, 1.1273–1357 |
| Pseudo-Apollodorus (main line) | The Argonauts left Heracles and Polyphemus in Mysia when Hylas was carried off by the nymphs. | Bibliotheca 1.9.19 |
| Pseudo-Apollodorus (Herodorus) | Heracles did not sail at all at that time; he was serving as a slave at the court of Omphale. | Bibliotheca 1.9.19 |
| Pseudo-Apollodorus (Pherecydes) | He was left behind at Aphetae in Thessaly, the Argo having declared with a human voice that she could not bear his weight. | Bibliotheca 1.9.19 |
| Pseudo-Apollodorus (Demaratus, Dionysius) | Heracles sailed all the way to Colchis — Dionysius even makes him the leader of the Argonauts. | Bibliotheca 1.9.19 |
| Hyginus | Hercules is counted among the Argonauts, with Hylas as his companion. | Fabulae 14 |

Significance: where the voyage falls in Heracles' life orders the heroic age. If he sails in the midst of his labours (Apollonius, the main line of Apollodorus), the Argo comes before his servitude to Omphale, his wrestling for Deianira and his death; on Herodorus' reckoning the voyage and the Lydian servitude run together. The atlas's time axis follows the voyage-within-the-labours line — the death of Heracles is dated after the Argo in `data/chronology.json` — while `omphale-and-troy` keeps the Herodorus strand in view.

Verification: ✓ verified — Argonautica 1.122, 1.1273, 1.1296 and 1.1344, Bibliotheca 1.9.19 and Fabulae 14 confirmed against the pinned corpus.

## Who killed Coronis?

- **topic**: `coronis-death`
- **Characters**: `apollo`, `artemis`, `hermes`, `ischys-elatid`, `asclepius`

| Author | Claim | Citation |
|---|---|---|
| Ovid | Apollo himself shoots Coronis through the breast; repenting too late, he tears his unborn son from her womb on the pyre and carries him to Chiron's cave. | Metamorphoses 2.600–632 |
| Pseudo-Apollodorus | Apollo kills Coronis and, while she burns, snatches the babe from the pyre and brings him to Chiron. | Bibliotheca 3.10.3 |
| Hyginus | Apollo strikes Coronis and takes Asclepius from her womb; her lover Ischys dies by Jove's thunderbolt — or, in the star-myths, by Apollo's arrows. | Fabulae 202; Astronomica 2.40.2 |
| Pausanias | Artemis kills Coronis to avenge the insult to her brother, and Hermes snatches the infant from the pyre already alight. | Description of Greece 2.26.6 |

Significance: the god who loved her is her killer in the poet and the mythographers, while the tradition Pausanias heard gives the killing to Artemis and the rescue to Hermes — and within Hyginus even Ischys dies two different deaths.

Verification: ✓ verified — Metamorphoses 2.600–632 line-checked in the Latin; Bibliotheca 3.10.3 and Description of Greece 2.26.6 in the Greek; Fabulae 202 and Astronomica 2.40.2 in the corpus English.

## Who was the mother of Asclepius?

- **topic**: `asclepius-mother`
- **Characters**: `asclepius`, `arsinoe-leucippid`, `apollo`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | Arsinoe, daughter of Leucippus, bore Asclepius to Apollo; "some say" his mother was Coronis, daughter of Phlegyas, in Thessaly. | Bibliotheca 3.10.3 |
| Pausanias | The Epidaurians say Phlegyas' daughter bore him in secret in their land and exposed him on Mount Titthion; the Messenians claim him as Arsinoe's son, which Pausanias judges the least true, citing the Pythia's verse that Coronis bore him in rocky Epidaurus. | Description of Greece 2.26.3–7, 4.3.2 |
| Apollonius of Rhodes | Divine Coronis bore him in bright Lacereia, at the outflow of the Thessalian Amyrus. | Argonautica 4.616–617, 1.596 |
| Ovid | His mother is Coronis of Larisa in Haemonia. | Metamorphoses 2.542–632 |

Significance: Thessaly, Epidaurus and Messenia each claimed the healer's birth. The Messenian version makes him a Leucippid and gives Messenia his sons; the Delphic verse Pausanias quotes settles it for Epidaurus, the seat of his greatest sanctuary.

Verification: ✓ verified — Bibliotheca 3.10.3 and Description of Greece 2.26.3–7 in the Greek, 4.3.2 in the corpus English; Argonautica 4.616–617 and 1.596 line-checked in the Greek; Metamorphoses 2.542 in the Latin.

## Whom did Asclepius raise, and who revived Glaucus?

- **topic**: `glaucus-revival`
- **Characters**: `asclepius`, `hippolytus`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | With the Gorgon's blood Asclepius raised Capaneus, Lycurgus, Hippolytus, Tyndareus, Hymenaeus and Glaucus son of Minos; yet in the Cretan saga it is the seer Polyidus who revives the drowned Glaucus with a herb a serpent showed him. | Bibliotheca 3.10.3, 3.3.1 |
| Hyginus | Asclepius is said to have restored Glaucus or Hippolytus and was struck by the thunderbolt for it; the fable of Glaucus gives the revival to Polyidus and the serpent's herb. | Fabulae 49, 136; Astronomica 2.14.6 |
| Ovid | Hippolytus, reborn as Virbius, owes his second life to the strong medicine of Apollo's son. | Metamorphoses 15.531–535 |
| Pausanias | An old slab at Epidaurus records twenty horses Hippolytus dedicated to the god, and the Aricians say Asclepius raised him. | Description of Greece 2.27.4 |

Significance: the same resurrection of a Cretan prince is credited both to the healer-god's son and to a mortal seer, and the mythographers cannot agree which raising — Glaucus' or Hippolytus' — brought down the thunderbolt that killed Asclepius.

Verification: ✓ verified — Bibliotheca 3.10.3 in the Greek and 3.3.1 in the corpus English; Fabulae 49 and 136 and Astronomica 2.14.6 in the corpus English; Metamorphoses 15.531–535 in the Latin; Description of Greece 2.27.4 in the Greek.

## Did Heracles kill Augeas?

- **topic**: `phyleus-restoration`
- **Characters**: `augeas`, `phyleus-dulichium`, `heracles`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | Heracles took Elis, killed Augeas and his sons, and brought Phyleus back from exile to give him the kingdom. | Bibliotheca 2.7.2 |
| Pausanias | Heracles gave Elis to Phyleus out of respect for him but left Augeas unpunished; Phyleus set the realm in order and went back to Dulichium, and Augeas died in old age — the Eleans still sacrifice to him as a hero. | Description of Greece 5.3.1–3, 5.4.2 |

Significance: the king whose broken bargain started the war either dies with his sons or lives on to be honoured as a hero of Elis, and Phyleus either rules a conquered kingdom or restores his father's house and leaves. The Phyleus reign in `data/lineages/pisa-elis.json` carries the same topic.

Verification: ✓ verified — Bibliotheca 2.7.2 and Description of Greece 5.3.1–3 and 5.4.2 in the Greek.

## Why and where did Heracles sack Pylos — and did Neleus survive?

- **topic**: `heracles-at-pylos`
- **Characters**: `heracles`, `neleus`, `nestor`, `hades`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | Neleus had refused to purify Heracles after the murder of Iphitus; Heracles took Pylos, killed Neleus and all his sons but Nestor, then being reared among the Gerenians, and wounded Hades, who fought for the Pylians. | Bibliotheca 2.6.2, 2.7.3 |
| Hyginus | Heracles killed Neleus and ten of his sons because Neleus would not purify him after he had killed Megara and her children. | Fabulae 10, 31 |
| Homer | Heracles crushed Pylos and of Neleus' twelve sons only Nestor was left — yet in Nestor's tale Neleus still reigns; Hades took Heracles' arrow "at Pylos among the dead". | Iliad 11.682–693, 11.717; 5.395–402 |
| Pausanias | The Eleans say it was at their own Pylos, in Elis, that Hades fought against Heracles, with Athena on Heracles' side — and that is why they alone honour Hades. | Description of Greece 6.25.2–3 |

Significance: the sack of Nestor's home either wipes out the Neleid house but for its youngest son or leaves the old king on his throne; the purification Neleus refused has two different victims behind it; and the Eleans moved the battle, wounded god and all, to their own Pylos.

Verification: ✓ verified — Bibliotheca 2.6.2 and 2.7.3 in the Greek; Iliad 11.682–693, 11.717 and 5.395–402 line-checked in the Greek; Description of Greece 6.25.2–3 in the Greek; Fabulae 10 and 31 in the corpus English.

## Did Periclymenus escape Heracles?

- **topic**: `periclymenus-fate`
- **Characters**: `periclymenus-neleus`, `heracles`, `poseidon`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | Poseidon's gift let Periclymenus turn into a lion, a snake or a bee, but Heracles killed him with the rest of Neleus' sons. | Bibliotheca 1.9.9, 2.7.3 |
| Ovid | Having tried every shape in vain, Periclymenus became an eagle; Hercules' arrow caught him where wing meets side, and he fell to his death. | Metamorphoses 12.556–572 |
| Hyginus | His grandfather Neptune turned Periclymenus into an eagle, and he escaped the siege alive. | Fabulae 10 |

Significance: the shape-shifter is either the last and hardest kill of the sack of Pylos or, with Nestor, the only son of Neleus to survive it.

Verification: ✓ verified — Bibliotheca 1.9.9 and 2.7.3 in the Greek; Metamorphoses 12.556–572 line-checked in the Latin; Fabulae 10 in the corpus English.

## Where did Iphicles die?

- **topic**: `iphicles-death`
- **Characters**: `iphicles`, `heracles`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | Iphicles fell in Heracles' war on Hippocoon and his sons at Sparta, together with Cepheus of Tegea and his sons. | Bibliotheca 2.7.3 |
| Pausanias | Iphicles was wounded by the sons of Actor in Heracles' first battle against Augeas, was carried to Pheneus, and died and was buried there. | Description of Greece 8.14.9 |

Significance: Heracles' mortal twin falls either in the Spartan campaign that restored Tyndareus or, earlier, of a wound from the Elean war — two different wars for the same death.

Verification: ✓ verified — Bibliotheca 2.7.3 and Description of Greece 8.14.9 in the Greek.

## Were the daughters of Leucippus stolen brides?

- **topic**: `leucippides-abduction`
- **Characters**: `hilaira`, `phoebe-leucippid`, `leucippus`, `castor`, `polydeuces`, `idas`, `lynceus-apharetid`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | The Dioscuri carried off Hilaira and Phoebe, daughters of Leucippus, from Messene and married them; Phoebe bore Mnesileus to Polydeuces and Hilaira bore Anogon to Castor. No betrothal to the sons of Aphareus is mentioned. | Bibliotheca 3.10.3, 3.11.2 |
| Hyginus | Phoebe and Hilaira, priestesses of Minerva and Diana, were already betrothed to Idas and Lynceus when Castor and Pollux, burning with love, carried them off. | Fabulae 80 |
| Ovid | The Tyndarid brothers carried off Phoebe and her sister, and both sons of Aphareus, each pledged to Leucippus as a son-in-law, armed to win them back. | Fasti 5.699–702 |
| Pausanias | The poet of the Cypria called Hilaira and Phoebe daughters of Apollo; at Argos their images stood beside the twins and two sons named Anaxis and Mnasinous. | Description of Greece 3.16.1, 2.22.5 |

Significance: the Dioscuri either take unattached brides or steal their cousins' promised wives, which makes the feud a war over women; and the sisters' father and the names of their sons change with the teller.

Verification: ✓ verified — Bibliotheca 3.10.3 and 3.11.2 and Description of Greece 3.16.1 and 2.22.5 in the Greek; Fabulae 80 in the Latin (The Latin Library); Fasti 5.699–702 in the Latin (The Latin Library) — the Fasti is outside the pinned corpus.

## What set the Dioscuri against the sons of Aphareus?

- **topic**: `apharetid-feud-cause`
- **Characters**: `castor`, `polydeuces`, `idas`, `lynceus-apharetid`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | The four cousins raided cattle in Arcadia; Idas, left to divide the herd, won it all by a trick with a quartered cow and drove it to Messene, and the Dioscuri marched on Messene, drove off the herd and much besides, and lay in wait. | Bibliotheca 3.11.2 |
| Pausanias | The cousins fought over cattle. | Description of Greece 4.3.1 |
| Hyginus | Idas and Lynceus fought to recover the brides Castor and Pollux had carried off. | Fabulae 80 |
| Ovid | The brothers armed to reclaim the promised brides; love drove one pair to demand and the other to refuse, so each fought with equal right. | Fasti 5.699–706 |

Significance: the fatal fight is either a quarrel among cattle-raiders over a cheated share or a war of rival bridegrooms — plunder or love as the cause of the Dioscuri's mortal end.

Verification: ✓ verified — Bibliotheca 3.11.2 and Description of Greece 4.3.1 in the Greek; Fabulae 80 and Fasti 5.699–706 in the Latin (The Latin Library; the Fasti is outside the pinned corpus).

## Who killed whom when the Dioscuri fought the sons of Aphareus?

- **topic**: `castor-slayer`
- **Characters**: `castor`, `polydeuces`, `idas`, `lynceus-apharetid`, `zeus`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | Lynceus spied Castor in ambush and Idas killed him; Polydeuces speared Lynceus and, chasing Idas, was stunned by a stone before Zeus struck Idas with a thunderbolt. | Bibliotheca 3.11.2 |
| Pausanias | Polydeuces killed Lynceus, and Idas was struck by lightning. | Description of Greece 4.3.1 |
| Ovid | Lynceus' sword pierced Castor's chest; Pollux speared Lynceus, and Idas was barely driven back by Jupiter's fire. | Fasti 5.707–714 |
| Hyginus | Castor killed Lynceus; when Castor tried to stop Idas raising a tomb for his brother, Idas drove his sword into Castor's groin, and Pollux killed Idas in single combat. Castor is also said to have died at Aphidnae, in a war of the Lacedaemonians against the Athenians, or when Idas and Lynceus attacked Sparta. | Fabulae 80; Astronomica 2.22 |

Significance: every pairing of killer and victim shifts — Castor falls to Idas or to Lynceus, Lynceus to Polydeuces or to Castor, Idas to Zeus' bolt or to Pollux' hand. Every slayer edge of the fight carries this topic, each tagged with the tellers who make it.

Verification: ✓ verified — Bibliotheca 3.11.2 and Description of Greece 4.3.1 in the Greek (the corpus English of Bibliotheca 3.11.2 says "pursuing Lynceus", but the Greek has Polydeuces pursuing Idas); Fabulae 80 and Astronomica 2.22 in the Latin (The Latin Library); Fasti 5.707–714 in the Latin (The Latin Library; outside the pinned corpus).

## How do the Dioscuri share immortality?

- **topic**: `dioscuri-alternate-life`
- **Characters**: `castor`, `polydeuces`, `zeus`

| Author | Claim | Citation |
|---|---|---|
| Homer | The life-giving earth holds both alive; beneath the earth, honoured by Zeus, they live on alternate days and are dead on the others, with honour equal to the gods'. | Odyssey 11.301–304 |
| Pseudo-Apollodorus | Taken up to heaven, Polydeuces refused immortality while Castor was dead, so Zeus let both be every other day among the gods and among mortals. | Bibliotheca 3.11.2 |
| Hyginus | Jupiter gave a star to Pollux alone, as Castor was Tyndareus' son, until Pollux asked to share it with his brother; the Twins are set in the sky for their devotion. | Fabulae 80; Astronomica 2.22 |
| Ovid | Pollux pleads that half the gift is worth more than the whole, and the brothers keep their stations by turns as stars that help ships in distress. | Fasti 5.715–720 |

Significance: the alternation is constant, but where the twins spend their days is not — under the earth in Homer, between Olympus and the mortal world in Apollodorus, among the stars in Hyginus and Ovid.

Verification: ✓ verified — Odyssey 11.301–304 line-checked in the Greek; Bibliotheca 3.11.2 in the Greek; Fabulae 80 and Astronomica 2.22 in the Latin (The Latin Library); Fasti 5.715–720 in the Latin (The Latin Library; outside the pinned corpus).

## How did Antiope come back from Sicyon?

- **topic**: `antiope-at-sicyon`
- **Characters**: `antiope`, `epopeus`, `nycteus`, `lycus`, `labdacus`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | Pregnant by Zeus and threatened by her father, Antiope fled to Epopeus at Sicyon and married him; Nycteus killed himself in despair, charging his brother Lycus to punish them, and Lycus took Sicyon, killed Epopeus and led Antiope away captive. | Bibliotheca 3.5.5 |
| Hyginus | Nycteus, dying, bound his brother Lycus by oath to punish her and left him the kingdom; the Sicyonian who took her in is called Epaphus, and Antiope is brought back in bonds. | Fabulae 8 |
| Pausanias | Epopeus carried Antiope off, whether after courting her or by force; Nycteus, wounded in the war that followed, made Lycus regent for the boy Labdacus before he died; Epopeus died of a neglected wound, and his successor Lamedon gave Antiope up without a fight. | Description of Greece 2.6.1–3 |

Significance: Antiope either runs to Sicyon or is carried there, her father dies by his own hand or of a battle wound, and Epopeus is killed by Lycus or dies of a neglected wound — three routes to the same captivity.

Verification: ✓ verified — Bibliotheca 3.5.5 and Description of Greece 2.6.1–3 in the Greek; Fabulae 8 in the corpus English and the Latin (Lingua Latina Legenda), which reads Epaphus for the Sicyonian.

## What became of Lycus?

- **topic**: `lycus-fate`
- **Characters**: `lycus`, `amphion`, `zethus`, `dirce`, `hermes`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | Amphion and Zethus killed Lycus and tied Dirce to a bull. | Bibliotheca 3.5.5 |
| Pausanias | The twins overcame Lycus in battle and took the kingdom; his death is not told. | Description of Greece 9.5.6 |
| Hyginus | As the brothers were about to kill Lycus, Mercury stopped them and ordered Lycus to yield the kingdom to Amphion. | Fabulae 8 |

Significance: the usurper of Thebes is executed, merely overthrown, or spared by a god's command — Hyginus' telling, after Euripides' Antiope, ends in divine intervention rather than vengeance.

Verification: ✓ verified — Bibliotheca 3.5.5 and Description of Greece 9.5.6 in the Greek; Fabulae 8 in the corpus English and the Latin (Lingua Latina Legenda).

## How did the house of Amphion end?

- **topic**: `amphion-house-end`
- **Characters**: `amphion`, `zethus`, `niobe`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | Artemis and Apollo shot down Amphion's children after Niobe's boast; after Amphion's death Laius took the kingdom. | Bibliotheca 3.5.6–7 |
| Pausanias | In his list of Theban kings, plague emptied Amphion's house; Zethus' son died through some error of his mother, Zethus died of grief, and the Thebans brought Laius back. | Description of Greece 9.5.9 |
| Homer | Pandareus' daughter, the nightingale, mourns Itylus, son of lord Zethus, whom she killed unwitting. | Odyssey 19.518–523 |

Significance: the end of the twin kings' line is either the gods' punishment of Niobe's pride or a plague and a household accident — and Pausanias, who records the Niobids' arrows and tombs elsewhere, follows the plague in his king-list.

Verification: ✓ verified — Bibliotheca 3.5.6–7 and Description of Greece 9.5.9 in the Greek; Odyssey 19.518–523 line-checked in the Greek.

## Who took Chrysippus, and how did Hippodamia end?

- **topic**: `chrysippus-and-hippodamia`
- **Characters**: `chrysippus`, `laius`, `theseus`, `hippodamia`, `atreus`, `thyestes`, `pelops`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | Laius, Pelops' guest in his exile, fell in love with Chrysippus while teaching him to drive a chariot and carried him off. | Bibliotheca 3.5.5 |
| Hyginus | Laius seized Chrysippus, Pelops' bastard son, at the Nemean games, and Pelops recovered him by war; Atreus and Thyestes, urged on by Hippodamia, killed him, and when Pelops blamed her she killed herself. Another list names Theseus as the one who carried Chrysippus off from the games. | Fabulae 85, 243, 271 |
| Pausanias | Hippodamia withdrew to Midea in the Argolid because of Pelops' anger over Chrysippus' death; the Eleans later brought her bones to Olympia at an oracle's bidding. | Description of Greece 6.20.7 |

Significance: the first crime of the Pelopid house has two abductors and two ends for the queen — suicide under her husband's accusation, or exile at Midea and a precinct at Olympia.

Verification: ✓ verified — Bibliotheca 3.5.5 and Description of Greece 6.20.7 in the Greek; Fabulae 85, 243 and 271 in the corpus English.

## How was Aegisthus conceived?

- **topic**: `aegisthus-birth`
- **Characters**: `aegisthus`, `thyestes`, `pelopia`, `atreus`

| Author | Claim | Citation |
|---|---|---|
| Pseudo-Apollodorus | An oracle told Thyestes that a son begotten on his own daughter would avenge him, and he obeyed and begot Aegisthus by her; the daughter is not named. | Epitome 2.14 |
| Hyginus | In Fabula 87 an oracle tells Thyestes that a child he begets by his daughter Pelopia will be "the avenger of his brother"; the text then has a gap. In Fabula 88 Thyestes, a fugitive at King Thesprotus' court, came by chance at night to Sicyon and, his head veiled, forced his daughter Pelopia, who did not know him, as she washed her robe after a sacrifice to Minerva; Atreus, taking her for Thesprotus' daughter, married her while she carried the child, and reared the exposed Aegisthus, suckled by a goat, as his own. | Fabulae 87–88, 252 |

Significance: both tellers know the oracle that a son by his own daughter will avenge Thyestes: in Apollodorus he obeys it and begets Aegisthus knowingly, while Hyginus' fuller tale makes the begetting a chance rape in the dark at Sicyon, his head veiled and Pelopia not knowing him — and in Hyginus the son grows up in his victim's house as Atreus' own.

Verification: ✓ verified — Epitome 2.14 in the Greek; Fabulae 87–88 and 252 in the corpus English, with Fabula 88 also checked in the Latin (The Latin Library).

## How did Atreus die, and what became of Thyestes?

- **topic**: `thyestes-return`
- **Characters**: `atreus`, `thyestes`, `aegisthus`, `pelopia`, `agamemnon`, `menelaus`, `tyndareus`

| Author | Claim | Citation |
|---|---|---|
| Hyginus | Agamemnon and Menelaus seized Thyestes at Delphi; Atreus sent Aegisthus to kill him in prison, but Thyestes knew the sword, Pelopia killed herself with it, and Aegisthus killed Atreus as he sacrificed on the shore and returned with his father to the ancestral kingdom. | Fabulae 88, 243 |
| Pseudo-Apollodorus | The grown Aegisthus learned who his father was, killed Atreus and restored Thyestes; a nurse carried Atreus' sons to Polyphides of Sicyon and on to Oeneus in Aetolia, until Tyndareus brought them back, Thyestes was sent under oath to Cythera, and Agamemnon ruled Mycenae. | Epitome 2.14–16 |
| Homer | At his death Atreus left the sceptre to Thyestes, and Thyestes in turn left it to Agamemnon to bear as lord of many islands and all Argos. | Iliad 2.105–108 |

Significance: Atreus falls to the son he reared in every version that tells his death, but the Atreids' road back runs through exile and Tyndareus' help in Apollodorus, while in Hyginus they are grown men who hunt Thyestes down themselves — and Homer's sceptre simply passes from brother to brother to son.

Verification: ✓ verified — Epitome 2.14 and 2.16 in the Greek, with Epitome 2.15 read as Frazer's supplement from Tzetzes (Chiliades 1.456–465); Fabulae 88 in the Latin (The Latin Library) and 243 in the corpus English; Iliad 2.105–108 line-checked in the Greek.
