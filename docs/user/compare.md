---
title: "Compare 6 Pali Canon Editions — Differences in One Click"
description: "The only place with all six editions of the Pali Canon side by side, differences highlighted, in one click. Any sutta line by line: Siam Rath (Thailand), Buddha Jayanti (Sri Lanka), Chaṭṭha Saṅgāyana (Myanmar), Mahāsaṅgīti 2005, Mahāsaṅgīti and PTS, with the differences highlighted."
keywords: [Pali Canon editions, Tipitaka comparison, BJT, VRI, Chattha Sangayana, Siam Rath, PTS, Mahasangiti]
slug: /compare
sidebar_label: "Compare 6 Editions"
sidebar_position: 3
---

import CompareDiff from '@site/static/img/help/compare-diff-en.png';

<head>
  <title>Compare 6 Pali Canon Editions — Differences in One Click</title>
</head>

# Compare 6 Pali Canon Editions

Only here are all six editions of the Pali Canon side by side: any text, line by line, with the differences highlighted, in one click.

| Tag | Edition | Country, original script | Type of edition | Source |
|---|---|---|---|---|
| [**SR**](#siam-rath-1927-sr) | Siam Rath 1927 | Thailand, Thai | national | E-Tipitaka |
| [**BJT**](#buddha-jayanti-bjt) | Buddha Jayanti (1957-1993) | Sri Lanka, Sinhala | national | [Tipitaka.lk](https://tipitaka.lk) |
| [**VRI**](#chaṭṭha-saṅgāyana-vri) | Chaṭṭha Saṅgāyana (Sixth Council, 1954-1956) | Myanmar, Burmese | national | [Tipitaka.org](https://tipitaka.org) |
| [**MS05**](#mahāsaṅgīti-2005-printed-ms05) | Mahāsaṅgīti 2005, as printed | Roman script | derived: the Sixth Council edition (Myanmar) in Roman script | [Tipitaka2500](https://tipitaka2500.github.io) |
| [**MS**](#mahāsaṅgīti-ms) | Mahāsaṅgīti | Roman script | derived from MS05: SuttaCentral's segments and edits | [SuttaCentral](https://suttacentral.net) |
| [**PTS**](#pts) | Pali Text Society (from the 1880s) | UK, Roman script | critical, European: from manuscripts of Sri Lanka, Myanmar and Thailand | [GRETIL](https://gretil.sub.uni-goettingen.de/), © Pali Text Society and Dhammakaya Foundation, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |

A tag leads to the edition's known problems, below.

Column order: the national editions first, from fewer late texts in the Khuddaka Nikāya to more: SR, BJT, VRI. Then the Mahāsaṅgīti, the printed one (MS05) first, then SuttaCentral's version (MS), and PTS last, a critical edition. Columns you arrange yourself keep your order.

There are three national editions: SR, BJT, VRI. MS05 and MS are derived from the Myanmar one, which is why they are almost the same as VRI. In the late Khuddaka Nikāya books Siam Rath has none of the Milindapañha, Nettippakaraṇa and Peṭakopadesa, Buddha Jayanti has the last two, Chaṭṭha Saṅgāyana all three.

## How to compare

- **✦ → Compare** on any line opens the text with every edition and every translation in your languages, differences on;
  your own Compare settings stay as they were.
- The **Compare** [reader](/read) mode (**Alt+Shift+2**) shows by default every edition, a translation in your main language and
  the differences. What you change there (editions, lines or columns, translators, differences) is kept.
- Choose the editions in [Settings](/settings) (Editions in the reader) or in the Translations window (**⋮⋮** on the Pāḷi / En pill). In columns (**Alt+C**), a column's
  name (**▾**) opens a menu to put another edition or a translation in it, and **−** / **+** remove or add a column.
- The **Differences** switch highlights where an edition departs from the reading of the national editions shown
  (SR, BJT, VRI): their majority decides, any two outweigh the third. With no majority (two shown that differ, or all three
  different) Siam Rath weighs most, then Buddha Jayanti, then Chaṭṭha Saṅgāyana, and the lighter one is marked. MS05, MS and PTS are marked where they differ from it but do not vote. With one
  national edition shown, it is the reference; with none, every edition shown votes.

<img src={CompareDiff} alt="SN 56.11 in Siam Rath, Buddha Jayanti and Chaṭṭha Saṅgāyana, line by line, with Differences on" style={{maxWidth: 'min(720px, 100%)', display: 'block', margin: '0 auto 1.5rem'}} />

Try it: [sn56.11](https://dhamma.gift/sn56.11?mode=multi&editions=th,bjt,my,mso,ms,pts&diff=1).

## Problems of each edition and what we did

✅ fixed here · 📨 reported to the edition · ➖ left as the edition has it, shown by Differences · ❗ not solved yet

### Siam Rath 1927 (SR)

| | what | where |
|---|---|---|
| ✅ | no Pātimokkha: the Mahāmakuṭa Pātimokkha is shown (column **Mahāmakuṭa**), its preliminaries whole in the first line | [pli-tv-bu-pm:1.1](https://dhamma.gift/pli-tv-bu-pm:1.1?mode=multi&editions=th,bjt,my,mso,ms,pts&diff=1) |
| ✅ | Mahāmakuṭa Pātimokkha: OCR misreadings corrected against the Vibhaṅga rules and VRI (`piṇghapātaṃ` → `piṇḍapātaṃ`, `paṭinissajajeyya` → `paṭinissajjeyya` …), 51 lines | [pli-tv-bu-pm:194.1](https://dhamma.gift/pli-tv-bu-pm:194.1?mode=multi&editions=th,bjt,my,mso,ms,pts&diff=1) |

### Buddha Jayanti (BJT)

Reported: [tipitaka.lk#154](https://github.com/pathnirvana/tipitaka.lk/issues/154), [dg-node#72](https://github.com/dhammagift/dg-node/issues/72).

| | what | where |
|---|---|---|
| 📨 | words glued by a quotation mark, 4 places |  |
| ➖ | two suttas where MS has one | [sn37.5:1.1](https://dhamma.gift/sn37.5:1.1?mode=multi&editions=th,bjt,my,mso,ms,pts&diff=1), [sn37.15:1.1](https://dhamma.gift/sn37.15:1.1?mode=multi&editions=th,bjt,my,mso,ms,pts&diff=1) |

### Chaṭṭha Saṅgāyana (VRI)

| | what | where |
|---|---|---|
| ✅ | Pātimokkha rule names and section titles ran into the text | [pli-tv-bu-pm:1.1](https://dhamma.gift/pli-tv-bu-pm:1.1?mode=multi&editions=th,bjt,my,mso,ms,pts&diff=1) |
| ❗ | almost a whole book in its first line | [ya7.2.1:1.1](https://dhamma.gift/ya7.2.1:1.1?mode=multi&editions=th,bjt,my,mso,ms,pts&diff=1) |
| ➖ | `uddissamānena` for `uddissamāne na` (apart in the Vibhaṅga: "does not listen carefully"); the same in MS | [pli-tv-bu-pm:138.4](https://dhamma.gift/pli-tv-bu-pm:138.4?mode=multi&editions=th,bjt,my,mso,ms,pts&diff=1) |

### Mahāsaṅgīti 2005, printed (MS05)

Only clear misprints are corrected: a letter lost or garbled, in one place. Vowel length and the edition's usual spelling are kept. Reported: [tipitaka2500#1](https://github.com/tipitaka2500/tipitaka2500.github.io/issues/1), [dg-node#73](https://github.com/dhammagift/dg-node/issues/73); the full list: [mso-typos.md](https://github.com/dhammagift/offline-data/blob/main/dhammagift/root/build/compare/mso-typos.md).

| | what | where |
|---|---|---|
| ✅ | `ānāmi` → `jānāmi` (8 places), `yoveti` → `yo vedi`, `kharapattasannitaṁ` → `kharapattasannibhaṁ` | [an1.439:1.3](https://dhamma.gift/an1.394-574:an1.439:1.3?mode=multi&editions=th,bjt,my,mso,ms,pts&diff=1), [iti99:6.1](https://dhamma.gift/iti99:6.1?mode=multi&editions=th,bjt,my,mso,ms,pts&diff=1), [ja526:41.2](https://dhamma.gift/ja526:41.2?mode=multi&editions=th,bjt,my,mso,ms,pts&diff=1) |
| ➖ | the negation `na` missing | [mn94:3.6](https://dhamma.gift/mn94:3.6?mode=multi&editions=th,bjt,my,mso,ms,pts&diff=1), [pli-tv-kd2:21.1.1](https://dhamma.gift/pli-tv-kd2:21.1.1?mode=multi&editions=th,bjt,my,mso,ms,pts&diff=1) |
| ➖ | part of a phrase missing (`pāṇātipātaṁ pahāya`, `so rūpe` …), 9 places | [an10.217:20.2](https://dhamma.gift/an10.217:20.2?mode=multi&editions=th,bjt,my,mso,ms,pts&diff=1), [sn22.149:1.7](https://dhamma.gift/sn22.149:1.7?mode=multi&editions=th,bjt,my,mso,ms,pts&diff=1) |
| ➖ | a word no other edition has, 15 places | [dn9:33.26](https://dhamma.gift/dn9:33.26?mode=multi&editions=th,bjt,my,mso,ms,pts&diff=1), [dn29:30.4](https://dhamma.gift/dn29:30.4?mode=multi&editions=th,bjt,my,mso,ms,pts&diff=1) |
| ➖ | vowel length and spelling (`dussilyaṁ`, `thinamiddha` …), 150 readings | [an10.75:9.4](https://dhamma.gift/an10.75:9.4?mode=multi&editions=th,bjt,my,mso,ms,pts&diff=1), [mn10:36.6](https://dhamma.gift/mn10:36.6?mode=multi&editions=th,bjt,my,mso,ms,pts&diff=1) |
| ❗ | a few Paṭṭhāna passages missing from the reconstruction site | [patthana3.3:1.1](https://dhamma.gift/patthana3.3:1.1?mode=multi&editions=th,bjt,my,mso,ms,pts&diff=1) |

### Mahāsaṅgīti (MS)

Errors of SuttaCentral's version, introduced by their edits; the printed edition does not have them. Reported: [sc-data#463](https://github.com/suttacentral/sc-data/issues/463), [dg-node#71](https://github.com/dhammagift/dg-node/issues/71).

| | what | where |
|---|---|---|
| 📨 | `aparimutto` for `parimutto`: the meaning reversed | [sn35.19:2.9](https://dhamma.gift/sn35.19:2.9?mode=multi&editions=th,bjt,my,mso,ms,pts&diff=1), [sn35.20:2.2](https://dhamma.gift/sn35.20:2.2?mode=multi&editions=th,bjt,my,mso,ms,pts&diff=1) |
| 📨 | `Idha, bhikkhave` for `Idhāvuso` | [dn33:1.11.85](https://dhamma.gift/dn33:1.11.85?mode=multi&editions=th,bjt,my,mso,ms,pts&diff=1) |
| 📨 | two segments in the wrong order | [sn22.7:8.2](https://dhamma.gift/sn22.7:8.2?mode=multi&editions=th,bjt,my,mso,ms,pts&diff=1) |
| 📨 | `vā` missing; `ammukhāvinayena` for `sammukhāvinayena` | [pli-tv-bu-vb-ss13:2.8](https://dhamma.gift/pli-tv-bu-vb-ss13:2.8?mode=multi&editions=th,bjt,my,mso,ms,pts&diff=1), [pli-tv-pvr5:122.4](https://dhamma.gift/pli-tv-pvr5:122.4?mode=multi&editions=th,bjt,my,mso,ms,pts&diff=1) |
| 📨 | the English note "On Display: Title of Section Only" instead of Pali | [sn48.137-146:1.1](https://dhamma.gift/sn48.137-146:1.1?mode=multi&editions=th,bjt,my,mso,ms,pts&diff=1), [sn50.67-76:1.1](https://dhamma.gift/sn50.67-76:1.1?mode=multi&editions=th,bjt,my,mso,ms,pts&diff=1) |
| 📨 | the exposition of the four truths, which the print has, left out | [mn10:44.3](https://dhamma.gift/mn10:44.3?mode=multi&editions=th,bjt,my,mso,ms,pts&diff=1) |

### PTS

| | what | where |
|---|---|---|
| ✅ | the start of a sentence torn off before a passage PTS does not print, 38 places | [dn22:18.27](https://dhamma.gift/dn22:18.27?mode=multi&editions=th,bjt,my,mso,ms,pts&diff=1) |
| ❗ | three views told in almost the same formulas: the block of the second stands in place of the first | [mn60:7.1](https://dhamma.gift/mn60:7.1?mode=multi&editions=th,bjt,my,mso,ms,pts&diff=1) |
| ➖ | no end lines or headings; the Jātaka verses only; no Netti or Peṭakopadesa |  |
| ✅ | the Dhammakaya input lost the text from SN 12.66 §20 to SN 12.68 §4: read from the printed edition (Feer 1888, pp. 109-116), 138 lines | [sn12.66:13.10](https://dhamma.gift/sn12.66:13.10?mode=multi&editions=th,bjt,my,mso,ms,pts&diff=1), [sn12.67:1.1](https://dhamma.gift/sn12.67:1.1?mode=multi&editions=th,bjt,my,mso,ms,pts&diff=1) |
| ✅ | end lines PTS does print (Apadāna, saṃyutta ends, Kathāvatthu, Parivāra) and a verse line ending in `samattā` stand in their own lines: 577 lines | [snp4.12:4.4](https://dhamma.gift/snp4.12:4.4?mode=multi&editions=th,bjt,my,mso,ms,pts&diff=1), [tha-ap100:8.1](https://dhamma.gift/tha-ap100:8.1?mode=multi&editions=th,bjt,my,mso,ms,pts&diff=1) |
| ✅ | words PTS prints with no space after a dash or a question mark (`āmantesi:-Tasmātiha`, `paṭisañcikkhati--kāya…`, `vā?kathaṃ`) set apart, each on its own line; false variants gone: 537 lines | [mn123:2.18](https://dhamma.gift/mn123:2.18?mode=multi&editions=th,bjt,my,mso,ms,pts&diff=1), [an4.121:6.2](https://dhamma.gift/an4.121:6.2?mode=multi&editions=th,bjt,my,mso,ms,pts&diff=1) |

### All editions

| | what | where |
|---|---|---|
| ✅ | lines out of place put back: 577 lines in 73 texts, and 185 lines in 19 texts where a repeated passage shifted the alignment | [sn35.229:1.1](https://dhamma.gift/sn35.229:1.1?mode=multi&editions=th,bjt,my,mso,ms,pts&diff=1), [an4.102:3.2](https://dhamma.gift/an4.102:3.2?mode=multi&editions=th,bjt,my,mso,ms,pts&diff=1) |
| ✅ | a chain of headings printed as one line split into its MS headings: 3079 lines in 96 texts (Chaṭṭha Saṅgāyana, Mahāsaṅgīti 2005; Paṭṭhāna, Yamaka) | [patthana3.1:114.0.1](https://dhamma.gift/patthana3.1:114.0.1?mode=multi&editions=th,bjt,my,mso,ms,pts&diff=1), [ya2.2.1:1.0.1](https://dhamma.gift/ya2.2.1:1.0.1?mode=multi&editions=th,bjt,my,mso,ms,pts&diff=1) |
| ✅ | the closing ti of a quotation, printed by PTS as a word of its own, put back on its line: 3026 lines in 1570 texts (PTS, Buddha Jayanti) | [an1.5:1.2](https://dhamma.gift/an1.1-10:an1.5:1.2?mode=multi&editions=th,bjt,my,mso,ms,pts&diff=1), [sn34.50:1.8](https://dhamma.gift/sn34.50-52:sn34.50:1.8?mode=multi&editions=th,bjt,my,mso,ms,pts&diff=1) |
| ✅ | a line that also held the next, empty line cut at the point where both match (mostly a section title at the end: Buddha Jayanti `[sāriputta sīhanādo]`, Thai Paṭṭhāna `kusalattikahetudukaṃ`): 716 lines (Buddha Jayanti, Siam Rath, PTS, VRI) | [dn16:1.16.0](https://dhamma.gift/dn16:1.16.0?mode=multi&editions=th,bjt,my,mso,ms,pts&diff=1), [dn22:22.12](https://dhamma.gift/dn22:22.12?mode=multi&editions=th,bjt,my,mso,ms,pts&diff=1) |
| ❗ | 1050 places left where a word stands in another line (in 250 more the edition prints a passage twice, which is no error); worked through by plan, once a week |  |

In detail, with every place: [editions-problems.md](https://github.com/dhammagift/offline-data/blob/main/dhammagift/root/build/compare/editions-problems.md).

## Differences of sense and stanza order

Places where the editions differ not in spelling but in sense, or print stanzas in another order. They are no alignment errors: this is how it is printed. We keep the text as the edition prints it and show the difference here; in the comparison columns it shows among the differences.

### Sense

| where | edition | reads | the other editions |
|---|---|---|---|
| [sn12.66:13.10](https://dhamma.gift/sn12.66:13.10?mode=multi&editions=th,bjt,my,mso,ms,pts&diff=1) | VRI, MS05, MS | `hitāya sukhāya` ("I will not drink what is for my long welfare and pleasant"; coherent only if the welfare is in not drinking) | BJT, SR, PTS: `ahitāya dukkhāya` ("…harm and pain"); PTS footnote: the Burmese manuscript B reads the same as VRI. Translations (Bodhi, Ṭhānissaro, SV) follow BJT |
| [an3.11:1.1](https://dhamma.gift/an3.11:1.1?mode=multi&editions=th,bjt,my,mso,ms,pts&diff=1) | VRI, MS05, MS | `bahujanadukkhāya` ("for the pain of many") | BJT, SR, PTS: `bahujanāsukhāya` ("not for the pleasure of many"); the same at 1.4 |
| [mn44:29.2](https://dhamma.gift/mn44:29.2?mode=multi&editions=th,bjt,my,mso,ms,pts&diff=1) | SR | `rāgo`: the opposite of pleasant feeling given as passion | the others: `dukkhā vedanā`, painful feeling |
| [sn21.4:5.4](https://dhamma.gift/sn21.4:5.4?mode=multi&editions=th,bjt,my,mso,ms,pts&diff=1) | BJT, SR | `sabbaganthappamocanaṁ` ("release from all ties") | VRI, MS, PTS: `sabbadukkhappamocanaṁ` ("from all pain"); at iti8:4.4 SR alone |
| [snp3.12:54.4](https://dhamma.gift/snp3.12:54.4?mode=multi&editions=th,bjt,my,mso,ms,pts&diff=1) | BJT | `idaṁ dukkhanti upanijjhāyitaṁ`: "what [the world] considers pain" | the others: `idaṁ sukhanti`: "what the world considers pleasant, the noble see as pain" |
| [an6.45:12.2](https://dhamma.gift/an6.45:12.2?mode=multi&editions=th,bjt,my,mso,ms,pts&diff=1) | SR | `evaṁdukkhaṁ` ("so painful") | the others: `evaṅkaṭukaṁ` ("so bitter"); the pair kaṭuka / dukkha also at mn14:17.5 (SR `dukkhāya`) and thi-ap6:3.1 (PTS `dukkhaṁ`) |
| [an4.44:3.3](https://dhamma.gift/an4.44:3.3?mode=multi&editions=th,bjt,my,mso,ms,pts&diff=1) | SR | `dukkhette vuttabījaṁva` ("like seed sown in a bad field") | the others: `sukhette pūtibījaṁva` ("like rotten seed in a good field") |

### Stanza order

| where | edition | order | in MS |
|---|---|---|---|
| [tha-ap376:4.1](https://dhamma.gift/tha-ap376:4.1?mode=multi&editions=th,bjt,my,mso,ms,pts&diff=1), [tha-ap382:4.1](https://dhamma.gift/tha-ap382:4.1?mode=multi&editions=th,bjt,my,mso,ms,pts&diff=1) etc. | SR (18 places), BJT (7) | the stanza `svāgataṃ vata me āsi …` before `kilesā jhāpitā mayhaṃ …` | after it; VRI as MS |

### Misprints in the word dukkha

A misprint that makes another real word changes the sense of the line. The text stays as the edition prints it; we read by the other editions.

| where | edition | printed | the other editions |
|---|---|---|---|
| [mn36:9.5](https://dhamma.gift/mn36:9.5?mode=multi&editions=th,bjt,my,mso,ms,pts&diff=1) | SR | `dakkhā vedanā` ("skilful feeling") | `dukkhā vedanā` |
| [ja524:12.3](https://dhamma.gift/ja524:12.3?mode=multi&editions=th,bjt,my,mso,ms,pts&diff=1) | SR | `dakkho hi luddehi…` ("skilful") | `dukkho` |
| [an9.13:3.1](https://dhamma.gift/an9.13:3.1?mode=multi&editions=th,bjt,my,mso,ms,pts&diff=1) | BJT | `sukhavedanīyaṁ` for `dukkhavedanīyaṁ`, the question loses its sense; the same at 13.1 | `dukkhavedanīyaṁ` |
| [thag16.2:6.4](https://dhamma.gift/thag16.2:6.4?mode=multi&editions=th,bjt,my,mso,ms,pts&diff=1) | BJT | `so mukkhā na hi muccati` | `so dukkhā` |
| [thig2.9:2.1](https://dhamma.gift/thig2.9:2.1?mode=multi&editions=th,bjt,my,mso,ms,pts&diff=1) | BJT | `dikkhadhammehi` | `dukkhadhammehi` |
| [thig16.1:63.1](https://dhamma.gift/thig16.1:63.1?mode=multi&editions=th,bjt,my,mso,ms,pts&diff=1) | PTS | `sukkhaṃ` ("dry") | `dukkhaṁ` |
| [an4.49:1.4](https://dhamma.gift/an4.49:1.4?mode=multi&editions=th,bjt,my,mso,ms,pts&diff=1) | PTS | `adukkhe … dukkhan ti`: the pair turned round | `dukkhe … sukhanti` |
| [sn35.29:1.6](https://dhamma.gift/sn35.29:1.6?mode=multi&editions=th,bjt,my,mso,ms,pts&diff=1) | PTS | `sukkhaṃ vā bukkhaṃ vā` | `sukhaṁ vā dukkhaṁ vā` |
| [mn139:4.6](https://dhamma.gift/mn139:4.6?mode=multi&editions=th,bjt,my,mso,ms,pts&diff=1) | PTS | `anatthadukkhaṃ` | `anatthasaṁhitaṁ` |

Not a word, but no other word either: BJT `dukekhana` (ja536:55.2), `dukakhahetu` (thi-ap17:24.2); PTS `dukkaṃ` (mn101:3.5, sn20.9:4.10, tha-ap430:23.3), `dukka-` (sn56.39:1.2, sn56.42:3.3), `dukkass' antakaro` (tha-ap487:10.2), `dukkhaṃ dukkhaṃ` twice (sn35.73:11.1).

## Editions we plan to add

| Edition | Country, script | Where it stands |
|---|---|---|
| Cambodian Tipiṭaka (Buddhist Institute, Phnom Penh, 1929-1969) | Cambodia, Khmer | national; its Pali is typed for about a third of the volumes ([Silicon Wat](https://huggingface.co/datasets/siliconwat/khmer-tipitaka-transcription), CC0). On test.dhamma.gift as `km`, **a test edition, not complete**: the typed volumes (Vinaya, DN, MN 1-100, AN 1-5, part of the Abhidhamma) and, read from the scans, SN 22.1-102 and some suttas (SN 56.11, MN 141, AN 6.63 and others); most of SN, MN 101-152, AN 6-11 and the Khuddaka Nikāya are not there yet. An empty `km` line means the volume is not there yet, not that the Khmer edition lacks it. The text from the scans was checked against them by one reader: look at the scan before quoting it |
| Lao Tipiṭaka | Laos, Lao | no printed Pali canon in digital form found yet (only a Lao translation from Thai); we are asking monks in Laos |
| Thai edition of 1893 (King Chulalongkorn) | Thailand, Thai | the first printed Tipiṭaka, 39 volumes; a candidate |
| Fifth Council (Mandalay, 1871, the Kuthodaw marble slabs) | Myanmar, Burmese | the older Burmese text; a candidate |

A national edition here is the Tipiṭaka as a people kept and handed it down in its own manuscripts. The Nālandā Devanāgarī edition is not one: it is the Sixth Council text (the same as VRI) set in another script, so it is not planned. The Tai Lue (Sipsongpanna), Lanna, Mon and Shan traditions are national, but they live in manuscripts only: there is no printed edition yet to set line by line beside the others.

Which would you like first, or do you know where one of them is in digital form? Tell us:
[GitHub](https://github.com/dhammagift/offline-data/issues), [Telegram](https://t.me/dhamma_gift) or
[e-mail](mailto:agiftofdhamma@gmail.com).

## Manuscripts online

The printed editions compared here are editors' digests of manuscripts, sometimes with their own corrections. A reading can be checked in the manuscripts themselves. Each row is one body of manuscripts: different rows are different manuscripts, even within one country, and they may differ from each other. Where the same scans are on two sites, both links are in one row. Collections are given by their own (English) names. When you quote a manuscript, give its collection and shelfmark.

| Tradition (script) | Our edition of it | Collection | Where the scans are | What it holds |
|---|---|---|---|---|
| Central Thailand (Khom) | [SR](#siam-rath-1927-sr) | Thai, Lao and Cambodian manuscripts, British Library | [British Library, Asian and African studies blog](https://web.archive.org/web/20231201022508/https://britishlibrary.typepad.co.uk/asian-and-african/thai.html) | the list of what is digitised |
| Central Thailand and Mon (Khom, Mon, Thai) | [SR](#siam-rath-1927-sr) | EAP1123: Thai and Mon manuscripts | [British Library, EAP1123](https://eap.bl.uk/collection/EAP1123-6) | Mon, Khom and Thai scripts |
| Central Thailand (Khom) | [SR](#siam-rath-1927-sr) | Thai manuscripts, Penn Libraries | [OPenn](https://openn.library.upenn.edu/Data/0002/html/mscoll390_item2981.html) | Khom-script manuscripts (an example item) |
| Sri Lanka (Sinhala) | [BJT](#buddha-jayanti-bjt) | Pali Manuscripts, John Rylands Library, University of Manchester | [Manchester Digital Collections](https://www.digitalcollections.manchester.ac.uk/collections/pali) | 21 manuscripts, almost all from Sri Lanka |
| Sri Lanka (Sinhala) | [BJT](#buddha-jayanti-bjt) | Paramaththa | [AISLS: Paramaththa](https://www.aisls.org/paramaththa/) | hundreds of manuscripts from Sri Lankan vihāras, Pali and Sinhala sections |
| Sri Lanka (Sinhala) | [BJT](#buddha-jayanti-bjt) | British Library Sinhalese Manuscripts Pilot Digitisation Project | [AISLS: the project](https://www.aisls.org/british-library-sinhalese-manuscripts-pilot-digitisation-project/) | among them the Dīgha and Majjhima Nikāya |
| Myanmar (Burmese) | [VRI](#chaṭṭha-saṅgāyana-vri) | U Pho Thi Library, Thaton | [Myanmar Manuscript Digital Library](https://mmdl.utoronto.ca) | a monastic library of Lower Myanmar |
| Myanmar (Burmese) | [VRI](#chaṭṭha-saṅgāyana-vri) | Bagaya Monastery collection (National Library of Myanmar) | [Myanmar Manuscript Digital Library](https://mmdl.utoronto.ca) | a monastery of Upper Myanmar |
| Myanmar (Burmese) | [VRI](#chaṭṭha-saṅgāyana-vri) | Fragile Palm Leaves collection | [British Library, EAP1150](https://eap.bl.uk/project/EAP1150) · [BDRC](https://www.bdrc.io) (the full collection, being digitised) | 300 Pali and Burmese manuscripts in Burmese script (EAP); the same collection on BDRC |
| Lanna, Northern Thailand (Tham Lanna) | not yet | Digital Library of Northern Thai Manuscripts | [CrossAsia](https://iiif.crossasia.org/s/lanna) (e.g. [a collection with the Dhammacakkappavattana, Wat Phra That Chang Kham, Nan](https://iiif.crossasia.org/s/lanna/manifests/555054)) | over 5,800 manuscripts from Northern Thai monasteries; the portal joins several collections (Preservation of Northern Thai Manuscripts Project, Harald Hundius collection and others), each manuscript with its monastery |
| Laos (Tham Lao) | not yet | Digital Library of Lao Manuscripts | [CrossAsia](https://iiif.crossasia.org/s/dllm) | manuscripts from monasteries across Laos |
| Laos (Tham Lao) | not yet | EAP1398: Lao manuscripts, British Library | [British Library, EAP1398](https://eap.bl.uk/archive-file/EAP1398-2-868) | among them commentaries on the Dhammacakka |
| Laos, Luang Prabang (Tham Lao, Tham Lue) | not yet | DREAMSEA: Luang Prabang monasteries | [DREAMSEA](https://dreamsea.co) · [vHMML Reading Room](https://www.vhmml.org/readingRoom/) | Pali, Lao and Lue |
| Cambodia (Khmer) | not yet | Khmer Manuscript Heritage Project (FEMC) | [BDRC](https://khmer-manuscripts.bdrc.io) | manuscripts from Cambodian monasteries |
| Cambodia (Khmer) | not yet | Buddhist Institute Tipiṭaka, Phnom Penh 1929-1969 (a printed edition, not manuscripts) | [5000-years.org](https://5000-years.org/kh/albums/1387) (scans) · [siliconwat/khmer-tipitaka-transcription](https://huggingface.co/datasets/siliconwat/khmer-tipitaka-transcription) (typed text, CC0) | the 110 printed volumes, Pali with Khmer translation |
| Shan (Shan, Tai Lue, Tai Khün) | not yet | SEnMai: Shan manuscripts | [Bodleian Libraries](https://senmai.bodleian.ox.ac.uk) | Shan manuscripts in UK and Southeast Asian collections |

**Catalogues across collections**

| Catalogue | Link | What it covers |
|---|---|---|
| Buddhist Digital Resource Center (BDRC) | [library.bdrc.io](https://library.bdrc.io) | hosts several of the collections above (Fragile Palm Leaves, the Khmer FEMC collection) and many more Buddhist manuscripts |
| CrossAsia, Berlin State Library | [iiif.crossasia.org](https://iiif.crossasia.org) | the Lanna and Lao manuscript libraries, with search by title |
| Endangered Archives Programme, British Library | [eap.bl.uk](https://eap.bl.uk) | projects across Southeast Asia (EAP1123, EAP1150, EAP1398 and others) |
| vHMML Reading Room, Hill Museum & Manuscript Library | [vhmml.org](https://www.vhmml.org/readingRoom/) | DREAMSEA and other collections |
| ECHO, Max Planck Institute for the History of Science (archived) | [Fragile Palm Leaves](https://echo.mpiwg-berlin.mpg.de/content/buddhism/fplf) | an experimental, incomplete catalogue of the Burmese Fragile Palm Leaves manuscripts; no longer updated. In print: Peter Nyunt, *A Descriptive Catalogue of Burmese Manuscripts in the Fragile Palm Leaves Collection*, ed. Claudio Cicuzza (2014-2015) |

Some of these sites check for robots before they open; in a browser they open as usual.

## Found a mistake?

Send the line link (**✦ → Share**) and what is wrong:
[GitHub](https://github.com/dhammagift/offline-data/issues), [Telegram](https://t.me/dhamma_gift) or
[e-mail](mailto:agiftofdhamma@gmail.com).
