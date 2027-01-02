---
title: "Installation and Running"
description: "Run your own Dhamma.Gift: the open repositories and how to install the site, the search server and the apps."
slug: /installation
sidebar_position: 1
---

# Installation and running

The Dhamma.gift ecosystem is several independent git repositories that
together make up one product:

| Repository | What it is |
|---|---|
| [`dg-node`](https://github.com/dhammagift/dg-node) | The main site (Fastify): [search](/search-guide), [reader](/read), the site's API and the [MCP server](./mcp.md) |
| [`dg-docs`](https://github.com/dhammagift/dg-docs) | This docs portal (Docusaurus, EN and RU) |
| [`dg-apps`](https://github.com/dhammagift/dg-apps) | The apps: [Dhamma.Gift](/dhamma-gift-app), [Uposatha](/uposatha) and the [Dictionary](/dictionary) (Capacitor, Android and iOS). The DG app builds its UI from a `dg-node` checkout, nothing is copied by hand |
| [`pali-tts`](https://github.com/dhammagift/pali-tts) | The [voice](/tts) service behind `api.dhamma.gift/api/tts`, and the Pāḷi pronunciation rules |
| [`dg-php`](https://github.com/dhammagift/dg-php) (formerly `dg`) | The legacy PHP site — the source of assets (`assets/`), 4nt, the TTS player (`read/`) and old pages (`config/`, `login/`, `memo/`) that `dg-node` links to via symlinks |
| [`offline-data`](https://github.com/dhammagift/offline-data) | The project's own translations (best ru/en translation, second opinion, AI translation) |
| [`suttacentral/sc-data`](https://github.com/suttacentral/sc-data) | The external SuttaCentral repository — Pali texts and translations in Bilara format (not ours, public) |
| [`dgift_bot`](https://github.com/dhammagift/dgift_bot) | The Telegram bot (Python) |
| [`dictPlugin`](https://github.com/dhammagift/dictPlugin) | The [browser extension](/browser-extension) (Chrome/Firefox/Safari) + userscript |

## Your own site, one command

- **Windows:** open PowerShell as administrator, run `wsl --install`, restart the computer and open **Ubuntu** from the Start menu.
- **macOS, Linux:** open a terminal.

Paste this and press Enter (**git** and **curl** are needed; on Ubuntu: `sudo apt update && sudo apt install git curl`):

```bash
git clone --depth 1 https://github.com/dhammagift/dg-node.git &&
  dg-node/scripts/start.sh
```

Then open [http://localhost:3000](http://localhost:3000). The first start installs everything by itself: a minute or
two on a fast connection, about 650 MB to download and 2 GB on disk. The search, the reader, all the editions and
translations, the Uposatha calendar and these docs run on your machine.

| | |
|---|---|
| Start it again | `dg-node/scripts/start.sh` |
| Stop it | `Ctrl+C` |
| Another port | `PORT=3005 dg-node/scripts/start.sh` |
| Update | `cd dg-node && git pull && scripts/setup.sh` |
| Remove it | delete the folders `dg-node` and `dg-data` |

What stays with dhamma.gift: the [voice](/tts) and the search by meaning come from `api.dhamma.gift`, so they need the
internet, and signing in needs the site's own keys.

## Your own translations

Put your files into `dg-node/my-translations/` and start the site again. They appear in the reader, in the list of
translations and in the search, beside the others; a new language works too. Take a file out, and it is gone at the next start.

The format is SuttaCentral's (Bilara): one JSON file per text, named *text*`_translation-`*language*`-`*translator*`.json`, for
example `dn22_translation-en-anna.json`:

```json
{
  "dn22:1.1": "So I have heard. ",
  "dn22:1.2": "At one time the Buddha was staying in the land of the Kurus… "
}
```

- The line numbers are those of the Pāḷi text on the site. A line you have not translated is simply left out.
- The translator's name takes Latin letters and digits; it has to be one the site does not have yet for that text.
- Folders inside are fine. Another place: `DG_MY_TRANSLATIONS=/path/to/folder dg-node/scripts/start.sh`.
- What could not be taken, and why, is printed at the start.

## What the installation does

`scripts/start.sh` runs `scripts/setup.sh` the first time. It changes nothing outside the two folders and needs no `sudo`:

1. **Node.js.** The server needs 22.5 or newer (`node:sqlite`). If the machine has none, an official build goes into
   `dg-node/.node/`.
2. **npm packages.**
3. **The older files** the site still uses (icons, styles, scripts) from
   [`dg-php`](https://github.com/dhammagift/dg-php), into `dg-data/` beside `dg-node`. `DATA_DIR=/other/path` puts them elsewhere.
4. **`dg.db`**, the texts, the translations and the search index: the same build dhamma.gift runs on, checked by its
   sum. A broken-off download goes on where it stopped.
5. **These docs**, the built pages from the `dist` branch of `dg-docs`, for `/docs`.

Run `scripts/setup.sh` again at any time: what is there is left alone, and the database is replaced if there is a newer one.

On Debian and Ubuntu the rarer scripts (beyond Devanāgarī, Thai and the other common ones) need `sudo apt install python3-venv`.

### On a server

```bash
cd dg-node && scripts/setup.sh
pm2 start scripts/start.sh --name dg && pm2 save
```

One process is enough: the searches run in worker threads, so a heavy one does not hold up the others. 2 GB of memory will do.

## The search database (`dg.db`)

All the texts are in one SQLite file with a full-text index, and the server (`dg-fastify.js`) reads nothing else. It is
made by a program: never edit it by hand, the next build replaces it. What people write (translators' names, reader modes)
is in `configs/`.

To build it yourself from the source texts instead of downloading it:

```bash
scripts/setup.sh --build
```

It also fetches SuttaCentral's `sc-data` and the project's `offline-data` (about 2 GB more), takes six or seven minutes and
checks the result with `node test-search-db.js`.

## This documentation

Its own repository, [`dg-docs`](https://github.com/dhammagift/dg-docs), built in two languages:

```bash
git clone https://github.com/dhammagift/dg-docs.git && cd dg-docs
npm install
npm run build      # English → build/
npm run build:ru   # Russian → build-ru/
```

## Telegram bot (`dgift_bot`)

Requires: Python 3.9+, and Node.js with a `dg-node` checkout for the Uposatha days.

```bash
git clone https://github.com/dhammagift/dgift_bot.git
cd dgift_bot
./setup.sh
```

The script creates a venv (`telegram/`), installs the dependencies
(`python-telegram-bot>=20`, `watchdog`) and drafts two config files —
`config.dgift_bot.json` and `config.dhammagift_bot.json` (it's the same
code, two bot accounts under different names — see the
[Telegram bot page](/telegram-bot)). Fill in a real `TOKEN` in each.
Then:

```bash
telegram/bin/python main.py config.dgift_bot.json
```

For a production setup (systemd services, autostart for both bots) —
`install_sysctl_bots.sh` in the same repository.

The short meanings in the bot's answers come from the dictionary files of
`dg-node` (`public/overrides/js/standalone-dpd/`). `dpdmini.py` converts them once into
`dpd_mini.sqlite` next to the bot (about 30 MB, not in git, built at the first
query) and checks once a month whether the files are newer, rebuilding in the
background. The path to `dg-node` is set at the top of `dpdmini.py`, in `upo.js` and in `main.py` (`UPO_CORE`).

Word autocomplete and `watcher.py`'s notifications expect a `dg-node`
running alongside (they read `assets/texts/...`) — the bot doesn't crash
without it, those features just silently stay off.

## Browser extension (`dictPlugin`)

The Chrome, Firefox and Safari builds already sit as ready folders in the
repository (`browser-extention/dictLookup-extention-*-{chrome,firefox,safari}/`)
— no build step needed for Chrome/Firefox. To test locally:
`chrome://extensions` → "Developer mode" → "Load unpacked" → pick the
folder. The Safari build needs converting to an Xcode project first — see
`.github/workflows/safari-macos.yml` in that repository.

## See also

The reference for every site endpoint: [Swagger/OpenAPI](https://dhamma.gift/api-docs/).
