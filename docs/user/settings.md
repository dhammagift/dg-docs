---
title: "Settings"
description: "Which dictionary opens on a word, voices for the Pali and the translation, Pali in 160 scripts or unpunctuated, your order of languages. Live settings in the help itself."
slug: /settings
sidebar_position: 3
---

import AppFrame from '@site/src/components/AppFrame';
import QuickSettingsFull from '@site/static/img/help/quick-settings-full-en.png';
import SettingsLanguages from '@site/static/img/help/settings-languages-en.png';

# Settings

The real, live Settings page — nothing to click or search for here:

<AppFrame src="/settings/" title="Live Settings page" height={700} />

At the top, **Preview** shows a short passage with your current settings and changes with them. Its
text link opens the passage in the reader, ⟳ refreshes the preview, ︿ folds it.

## Quick Settings — a lighter panel right next to search

Besides this full page, there's a second, lighter panel — **Quick
Settings**, the sliders icon in the search box, left of the magnifying
glass, also reachable with **Alt+S**. It doesn't
duplicate the settings page — it gives
fast access to whatever's most relevant right where you're already
working: on the home screen, in search results, or in the reader,
without leaving for a separate page. Which groups show up depends on
where you are — here are all of them, together:

<img src={QuickSettingsFull} alt="The Quick Settings panel on the search results page — every group at once" style={{maxWidth: 'min(340px, 100%)', display: 'block', margin: '0 auto 1.5rem'}} />

- **Where to search** — the same 4 Nikāyas / Khuddaka Nikāya / Vinaya
  toggles as "Default search scope" below on this page: it is one setting,
  so a change here stays for the next searches too. Under it, **With variant
  readings** — the same as "Search with variant readings" below.
- **Dictionary** — En / Ru (the language of the meanings) and which dictionary mode to use (see
  [Dictionary](/dictionary)).
- **Context lines** — results page only: how many lines to show
  before/after a match.
- **Results view** — Texts / Words (results page only).
- **Reading** — column mode and hide Pāḷi punctuation; in the reader also
  show variant readings and highlight differences (where the Pali editions
  on screen differ).
- **Devanagari script** — only shows up while the reader is in
  "Devanagari" mode (see [Reader](/read)).
- **Several words** — how words typed together are found: In a row, In a
  paragraph, or in the Whole text (see [Search](/search-guide)).
- **Pāḷi diacritics** — buttons for Pali special characters (ā ī ū ṁ ñ ṅ
  ṭ ḍ ṇ ḷ); clicking one inserts it straight into the search box.

Changes in Quick Settings save immediately — it's the same underlying
settings as the full page below, just within reach without navigating
anywhere.

## General

- **Interface language** — English, Russian or Thai: menus and labels
  (doesn't affect text languages).
- **Theme** — light / dark / auto. **Alt+T**. (Stored in
  `localStorage.theme` — the same key this Help site itself uses for its
  own light/dark toggle, so switching it here or on this page keeps both
  in sync live, same-origin.)
- **On start, open** — in the [app](/dhamma-gift-app) and the [installed site](/pwa): **Last place**
  (search, [contents](/toc), a text or [Memo](/memo), wherever you left off) or **Home**.
- **Cloud** — sync bookmarks, history, subscriptions and settings across
  devices, see [Login](/login).
- **Button descriptions** — a short line under each [home-screen](/multitool) button's
  name; turned off, the description stays as a hover tooltip only.

## Reading

- **Reading languages** — far more than just English and Russian: 25
  languages with a text count for each. The first one
  picked is your primary language, and how many you pick determines the
  reader's display mode (see [Reading modes](/read#reading-modes)); drag
  the chips to reorder them.

  <img src={SettingsLanguages} alt="Choosing reading languages — well beyond just English and Russian" style={{maxWidth: 'min(460px, 100%)', display: 'block', margin: '0 auto 1.5rem'}} />

- **Pali script** — Latin (IAST) and about 160 other scripts (see [Pali
  script](/read#pali-script) on the Reader page). The toggle **Only in
  "Devanagari" mode** decides whether the choice applies everywhere or only
  in the reader's "Devanagari" mode.
- **Text size** — plus/minus in steps of 10 %, from 20 % to 250 %, the same **Alt+=** /
  **Alt+-** used everywhere on the site (**Alt+0** goes back to 100 %).
- **Show Pali punctuation** — turn off to strip commas/quotes and
  replace periods/`?`/`!` with a vertical bar — closer to how manuscripts
  look. **Alt+G**

## Search

- **Default search scope** — the same 4 Nikāyas / Khuddaka Nikāya /
  Vinaya checkbox list as in Quick Settings: one setting, kept until you
  change it here or there.
- **Search with variant readings** — also finds words as the other editions
  read them (Siam Rath, Buddha Jayanti, Chaṭṭha Saṅgāyana, PTS); turn it off
  to search the Mahāsaṅgīti text only, which is faster.
- **Search languages** — match your reading languages by default; a
  toggle lets you set a separate language list just for search.
- **Context lines** — how many lines to show before/after a match, as a
  number rather than buttons — the same setting as "Context lines" in
  Quick Settings.
- **Multiple words, any order** — visible in the UI, but honestly labeled
  "not yet implemented server-side" — the toggle is disabled. Words at any
  distance are already found with Quick Settings → **Several words** → In a
  paragraph / Whole text.

## Dictionary

- **Dict.DG** — the master on/off switch for the dictionary platform
  (see [Dictionary](/dictionary)).
- **Mode** — exactly which window/tab opens when you click a word.
- **En / Ru** — the language of the dictionary's meanings.
- **Multi-select** — the same thing as the multi-select button in the
  reader (**Alt+J**): select several words and the dictionary looks them
  up on its own, no button click needed. **Delay** (3 s or 5 s, shown while
  Multi-select is on) — how long it waits after the selection.

## Pali root text

**Editions in the reader** — **SR**, **BJT**, **VRI**, **MS05**, **MS**,
**PTS**: the reader shows the Pali in the editions you pick; a line an
edition lacks comes from the Mahāsaṅgīti (MS). Several editions are shown
line by line or one column each. Works for the Suttas and the Vinaya, and
offline once downloaded in the [Offline library](../tech/offline-db.md). Search always uses the
Mahāsaṅgīti with the variant readings of all editions. See
[Pali editions](/read#pali-editions) and [Compare](/compare).

## Voice

- **Google Cloud API key** — optional: the Google voices work with a
  built-in trial key, your own key is for regular use (stored only in this
  browser) — details on [Voice / TTS](/tts).
- **Voice and reading speed** — opens a separate panel (the same one the
  settings icon in the reader's own player opens, Alt+R) — see
  [Voice / TTS](/tts).

## Data

- **Offline library** — **Choose…** opens the list of what to download:
  the root texts (the Mahāsaṅgīti is required, the other editions are
  optional) and translations, each with its size; what you leave out opens
  online. Search and reading of what is downloaded work without internet;
  "Delete" frees the space. It doesn't work in a private (incognito) window.
- **Search history and favorites** — "Clear" wipes them from this device
  (stored locally unless you're signed in to [the cloud](/login)).
- **Erase all settings** — "Reset all" returns everything on this page to its
  defaults, without touching history, favorites, or your cloud login.

## Related hotkeys

| Key | Action |
|---|---|
| Alt+S | Open/close Quick Settings (the sliders icon next to search) |
| Alt+Shift+S | Open/close this full Settings page |
| Alt+F, Alt+Shift+F or Ctrl+Shift+F (Cmd+Shift+F on Mac) | Find on page; plain Ctrl+F stays the browser's own find bar |
| Alt+Z | Languages in turn: Pali and translation → Pali only → translation only |
| Alt+T | Theme |
| Alt+G | Strip Pali punctuation |
| Alt+J | Multi-select for the dictionary |
| Alt+= / Alt+- / Alt+0 | Text size: larger / smaller / 100 % |
| Ctrl+1 / Ctrl+2 / Ctrl+3 | Home / Table of contents / Dictionary |
| Alt+1 | Site language |
