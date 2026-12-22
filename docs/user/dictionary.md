---
title: "Pali Dictionary by the Suttas and Vinaya"
sidebar_label: "Pali Dictionary"
description: "A Pali dictionary by the Suttas and the Vinaya: definitions and similes from the Suttas and the Vinaya themselves, and for 800 key terms their definition with every line where it is given and the Dhamma.Gift rendering. DPD, PTS, Sanskrit and other dictionaries beside it. Offline too."
slug: /dictionary
sidebar_position: 4
---

import AppFrame from '@site/src/components/AppFrame';
import PageTools from '@site/src/components/PageTools';
import SiteLink from '@site/src/components/SiteLink';
import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';
import DictPlatformDropdown from '@site/static/img/help/dict-platform-dropdown-en.png';
import DictMenu from '@site/static/img/help/dict-menu-en.png';
import DictWordPage from '@site/static/img/help/dict-word-page-en.png';
import PopupLight from '@site/static/img/help/dict-popup-light-en.png';
import PopupDark from '@site/static/img/help/dict-popup-dark-en.png';

<head>
  <title>Pali Dictionary by the Suttas and Vinaya — Dict.Dhamma.Gift</title>
</head>

# Pali Dictionary by the Suttas and Vinaya

<a href="https://dict.dhamma.gift" className="dg-page-logo">
  <ThemedImage
    alt="Dict.Dhamma.Gift logo: pāḷi in Brahmi script on a green line"
    sources={{light: useBaseUrl('/img/dict-logo-light.svg'), dark: useBaseUrl('/img/dict-logo-dark.svg')}}
    style={{width: 88, display: 'block'}}
  />
</a>

<div style={{display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center', margin: '1rem 0'}}>
  <a href="https://apps.apple.com/app/dict-dhamma-gift/id6816639947"><img src="/assets/img/buttons/appstore-cta.png" alt="Download Dict.Dhamma.Gift on the App Store" style={{maxWidth: '200px'}} /></a>
  <SiteLink to="/apps?app=dict"><img src="/assets/img/buttons/google-play-cta.png" alt="Get Dict.Dhamma.Gift on Google Play" style={{maxWidth: '200px'}} /></SiteLink>
  <a href="https://apps.microsoft.com/detail/9P3B7HLRXXGC"><img src="/assets/img/buttons/msstore-cta.png" alt="Get Dict.Dhamma.Gift from the Microsoft Store" style={{maxWidth: '200px'}} /></a>
</div>

Dict.Dhamma.Gift is a dictionary by the Suttas and the Vinaya: a word means
what the Suttas and the Vinaya themselves say it means — in their definitions
and in their similes.

- **Definitions from the Suttas and the Vinaya.** For 800 key terms of the
  [glossary](/glossary) — 702 of them defined in the Suttas and the Vinaya — it gives the
  Pali definition, word for word, and every line in the Suttas and the
  Vinaya where it stands (*Katamañca, bhikkhave, dukkhaṁ? …* — DN 22, MN 9,
  MN 141 and six more for *dukkha*), with the Dhamma.Gift rendering in
  English and Russian. Special definitions, given for one context
  (*ariyassa vinaye*), are marked. Where the Suttas call something else by the
  word (*adhivacana*), that is shown too: *dukkha* → *kāma* desire, from
  *‘dukkhan’ti, bhikkhave, kāmānametaṁ adhivacanaṁ* (AN 6.23:1.2, AN 8.56:1.2). Inflected
  forms find the term too: *dukkhassa*, *dukkhena*, *dukkhato*.
- **Then, in the order the word page shows them:** DPD (Digital Pāḷi
  Dictionary); Sutta-Vinaya Definitions and Similes — for any word, the places
  where the Suttas and the Vinaya define it and the similes that explain it; the Gandhari Dictionary (M. Cone and
  others); PTS; Buddhadust; Wisdom Library; and 30+ Sanskrit dictionaries —
  one search, every source on one page.

It is a separate site, [dict.dhamma.gift](https://dict.dhamma.gift), and an app;
it is also built into Dhamma.Gift: it pops up when you click a Pali word while
reading, and it opens in the "Dict" tab of the [Quick Window](/quickmodal).

## Try it on this page

The dictionary is connected right here: click a Pali word — *bhagavā*,
*dukkha*, *nibbāna*. The icon <PageTools inline termSelector="em" /> turns the
dictionary on and off; on the site **Alt+A** does the same.

## Pick a dictionary mode and try it in the reader

Below is a real [reader](/read) page with Quick Settings open. In the "Dictionary"
block pick the language and the mode, then click any Pali word in the text. On
the site Quick Settings open from the sliders icon in the search field or with
**Alt+S**.

<AppFrame src="/mn1?quick=1" title="MN 1 in the reader with Quick Settings" height={560} />

Modes in the list: the built-in DPD, Dict.DG in a popup, in a new window or
mini, DharmaMitra.org, search only, and external apps (DPD Android, DictTango
Android, Mdict iOS, GoldenDict-NG Desktop). **Alt+B** switches the mode.

For a key term of the project's [glossary](/glossary), the popup's first line,
marked **(DG)**, gives the Dhamma.Gift rendering and, after *def.*, every sutta
where the Suttas or the Vinaya define the word; a special definition (one they give for
a particular context) shows that Pali phrase in italics instead of *def.* A
second line, *adhivacana* →, names what the Suttas call by this word, with
those suttas.

It works the other way too. A word of a simile's image leads to its term, marked *metaphor*: *sibbinī* (the seamstress)
→ *taṇhā* clinging, AN 6.61. A word inside a term's definition leads to that term: *kāmupādāna* → *def.* →
*upādāna* sustaining, MN 9; a word found in several definitions lists them under *In the definitions of*. The
*ariyassa vinaye* pairs work both ways: *gīta* (singing) → *ruṇṇa* weeping, AN 3.107.

The **built-in DPD** mode works fully offline: the definitions from the Suttas and the Vinaya and DPD's
short meanings load once (as a script, in English or Russian) and every lookup
after that runs locally in the browser — no request to dict.dhamma.gift or
anywhere else. It is meant for reading with no or a poor connection; the full
Dict.Dhamma.Gift below has every source.

If a word isn't in the built-in DPD, the popup offers two links instead:
**Search on Dhamma.gift** and **Search in the full Dict.Dhamma.Gift**.

### Multi-select: phrases and sentences

A click opens one word. To look up a phrase or translate a whole sentence,
turn on multi-select — the selection icon in the reader toolbar or **Alt+J** —
and select that part of the Pali text. After 3 seconds the selection opens
by itself in the dictionary of the chosen mode. For translating and parsing a
sentence, the DharmaMitra.org mode or a right click on the Dict.Dhamma.Gift
button in the dictionary window works best. The delay (3 or 5 seconds) can be changed
in [Settings](/settings), under "Multi-select".

## The dictionary window

<ThemedImage
  alt="Dictionary entry for bhagavā with the buttons in the top right corner"
  sources={{light: PopupLight, dark: PopupDark}}
  style={{maxWidth: '100%', width: 640, display: 'block', margin: '1rem auto'}}
/>

| Button | What it does |
|---|---|
| 🔍 | Searches the texts on Dhamma.Gift for the word |
| Dict.Dhamma.Gift logo (middle button) | Opens the word in the full dictionary — dict.dhamma.gift |
| The same button with a right click, a middle click or a long tap on a phone | Opens DharmaMitra — grammar analysis of the word |
| ✕ | Closes the window (Esc; on a phone, also Back) |

Drag the window by its title and resize it from the bottom right corner.

## The full version: Dict.Dhamma.Gift

[Dict.Dhamma.Gift](https://dict.dhamma.gift): the definitions from the Suttas and the
Vinaya and the Dhamma.Gift rendering first, then DPD, Sutta-Vinaya Definitions and Similes,
the Gandhari and PTS dictionaries, Buddhadust, Wisdom Library and Sanskrit
dictionaries, in one place.

<AppFrame src="/dict/" title="Dict.Dhamma.Gift" height={550} />

The same dictionary is on the site at [dhamma.gift/dict](https://dhamma.gift/dict),
and it works offline there. Add a word to the address to open its page:
[dhamma.gift/dict/dukkha](https://dhamma.gift/dict/dukkha).

### The word page

<img src={DictWordPage} alt="The page for dukkha: history on the left, buttons next to the word, the Dhamma.Gift rendering with the suttas that define it and the adhivacana line, the DPD entry" style={{maxWidth: '100%', display: 'block', margin: '0 auto 1.5rem'}} />

- **On the left** — favorite and recent words. The clock button in the header
  hides and shows this column; on a phone it opens the list.
- **Next to the word** — ☆ to favorites (Alt+Q), 🔊 [read aloud](/tts) (Alt+R), copy
  the word and a link to it.
- **Under the word** — how many texts and matches Dhamma.Gift [search](/search-guide) finds
  for it, and **"Open on Dhamma.Gift"**, which runs that search (Alt+3 does
  the same). For a key term of the glossary, the Dhamma.Gift rendering and
  **Defined in:** — every sutta where the word is defined; where the Suttas
  call something else by the word, an *adhivacana* → line with those suttas;
  then a folded **In the definitions of** line: the terms whose definitions
  use the word (a click opens it).
- Double-clicking any word inside an entry also searches for it.
- The dictionary blocks can be moved up and down (↑/↓). In the Sanskrit
  block, +/− expands or collapses all its dictionaries.

### The ☰ menu

<img src={DictMenu} alt="The dictionary menu: find on the page, compass, language, theme, font size" style={{maxWidth: 'min(330px, 100%)', display: 'block', margin: '0 auto 1.5rem'}} />

The menu (Alt+M) is one panel:

- **Find on the page** (Alt+F) — search the open entry, the same as on the site.
- **Appearance** — interface language, dark, light or auto theme, font size
  (Alt+− / Alt+= / Alt+0), sans or serif font, niggahita spelling (ṃ/ṁ).
- **Expand right away** — which entry sections open at once (grammar,
  examples, summary) and the "one section at a time" mode.
- **Text and sound** — the sandhi mark (’), the read-aloud voice, project
  links.
- **Data** — the offline dictionary, clearing history and favorites,
  resetting settings.

Help (?, Alt+H) and Share are icons in the menu header. On
dhamma.gift/dict the menu also has **Compass** (Alt+P) — the Dhamma.Gift quick
window with the site's favorites and history, key suttas and [Memo](/memo).

### Offline dictionary

Under **Menu → Data**, a **download** button saves the dictionary right in the browser (~3.9 MB; on the
Russian page ~6.1 MB, with the English meanings too):

- definitions by the Suttas: for a key term, links to the suttas where the Suttas themselves define the word, with the
  project's rendering;
- DPD's short meanings.

The page itself is saved too, so it opens with no network. Once downloaded, it works as an automatic fallback: if a
live lookup can't reach the server, this page shows short entries from the downloaded data instead — no separate
"offline mode" to turn on, it just kicks in when needed. The button turns into **delete** once the data is
downloaded, to free the space back up.

### Other dictionaries — Alt+S

The book button in the search box (or Alt+S) opens the same word in other
dictionaries and resources:

<img src={DictPlatformDropdown} alt="The 'Look this word up in another dictionary' menu" style={{maxWidth: 'min(520px, 100%)', display: 'block', margin: '0 auto 1.5rem'}} />

- **Dhamma.Gift and DharmaMitra.org** — search the texts and grammar analysis.
- **Pali dictionaries** — PTS Dictionary, Cone (Gandhari.org), DPR Analysis,
  Critical Pali Dictionary (CPD).
- **Sanskrit dictionaries** — Monier-Williams and other dictionaries from
  sanskrit-lexicon.uni-koeln.de, Glosbe Pāḷi-Sanskrit, Sanskrit Dictionary,
  LearnSanskrit.
- **Other resources** — WisdomLib, Google Custom Search, Aksharamukha (script
  converter).

### Dictionary hotkeys

| Key | Action |
|---|---|
| `/` | Focus the search box |
| Alt+M or Alt+Shift+S | Menu |
| Alt+P or Alt+Y | Compass — the Dhamma.Gift quick window (only on dhamma.gift/dict) |
| Alt+F | Find on the page |
| Alt+S | Look the word up in another dictionary |
| Alt+H | Help |
| Alt+Q | Add the word to favorites |
| Alt+R | Read the word aloud |
| Alt+T | Toggle theme |
| Alt+− / Alt+= / Alt+0 | Smaller / larger / normal font size |
| Alt+1 | Switch interface language (En/Ru) — or click "Pāḷi → En/Ru" next to the logo |
| Alt+2 | Dhamma.Gift [table of contents](/toc) |
| Alt+3 | This word in Dhamma.Gift search |

## The Dict.Dhamma.Gift app

The app for phones has a few things of its own:

- **Select a word in any app** (Android) — Dict.Dhamma.Gift appears in the
  text-selection menu next to Copy (or under ⋮) and opens the word.
- **Share** — share a word or a link to Dict.Dhamma.Gift. On iPhone and iPad
  the entry opens right in the share sheet.
- **Pāḷi letters above the keyboard** — ā ī ū ṁ ṅ ñ ṭ ḍ ṇ ḷ and a Paste
  key; "…" adds a second row for Sanskrit. The row can be turned off in the
  menu.
- **Recent words on the icon** (Android) — long-press the app icon to open
  one of your last words.
- **Quick open** (Android) — a Quick Settings tile.

## A separate site and browser extensions

Dict.Dhamma.Gift is a separate site you can open directly:
[dict.dhamma.gift](https://dict.dhamma.gift). It also works outside
Dhamma.Gift as a [browser extension](/browser-extension) (Chrome, Firefox,
Edge, Opera, Safari on macOS), in the side panel by default (in Firefox, a popup). The DPD popup dictionary is
available as a Tampermonkey script
([installation](https://github.com/dhammagift/dictPlugin/blob/main/ExtentionMethod.md));
the plugin can be embedded on any site
([details](https://github.com/dhammagift/dictPlugin?tab=readme-ov-file#dictplugin)).
