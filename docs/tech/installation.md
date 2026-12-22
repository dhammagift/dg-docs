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

Only the site itself (`dg-node`) can be brought up fully automatically
with one script — everything else (the legacy repo, the texts) it uses
as external data, wired in via symlinks (see `CLAUDE.md` → "Prod: paths
and symlinks"), not as npm dependencies.

## The site (`dg-node`) — from nothing to a running server

Requires **Node.js 22.5 or newer**, **npm** and
**git**. The version floor is not a preference: the server reads its search
database through `node:sqlite`, which only exists from 22.5 on. `setup.sh`
checks this first and stops with a clear message rather than letting it fail
later.

```bash
git clone https://github.com/dhammagift/dg-node.git
cd dg-node
./scripts/setup.sh     # a few minutes, mostly cloning the texts
./scripts/start.sh     # → http://localhost:3000
```

That is the whole thing. `setup.sh` does, in one pass:

1. Sparse-clones three external repositories next to `dg-node` — by
   default into `../dg-data/`:
   - `suttacentral/sc-data` (`sc_bilara_data/`, `structure/`) — Pali texts
   - `dhammagift/offline-data` (`dhammagift/`) — the project's translations
   - `dhammagift/dg` (`assets/`, `4nt/`, `config/`, `login/`, `memo/`,
     `read/`) — legacy assets
2. Rebuilds the symlinks `siteroot/{assets,4nt,config,login,memo,read}`
   and `siteroot/data/{suttacentral.net,dhammagift}` so they point at the
   fresh clones (the same thing CI does, just without `sudo` or system
   paths — this version is meant for a regular dev machine).
3. `npm install` in the `dg-node` root.
4. Clones the built docs portal (the `dist` branch of
   [`dg-docs`](https://github.com/dhammagift/dg-docs)) into `dg-docs/`,
   so `/docs` works right away.
5. `npm run build-search-db` — **`dg.db`, the SQLite/FTS5 corpus the
   production server reads.** Around 1 GB and a minute or two; this is the
   slow step.
6. `node test-search-db.js` — asserts the freshly built database is sane
   before you ever start the server.

Safe to re-run: already-cloned repositories are left alone (unless
`--force` is passed), symlinks are just rebuilt, the databases are rebuilt
from scratch.

`DATA_DIR=/other/path ./scripts/setup.sh` — if you'd rather not clone
next to `dg-node`.

Check it works:

```
http://localhost:3000/search?q=kacchapa&scope=dhamma&langs=ru,en
http://localhost:3000/dn22:1.1
```

### Which server is running

`dg-fastify.js` is production — run under pm2 as `dg-prod`.

| | Engine | Start | Default port |
|---|---|---|---|
| `dg-fastify.js` | Fastify, SQLite FTS5 (`dg.db`) | `./scripts/start.sh`, `npm start`, or `npm run start:fastify` | 3000 |
| `unused/dg-light.js` | Express, searches by shelling out to `grep` — **legacy, unused in prod** | `npm run start:express` | 3001 |

`scripts/start.sh` launches the first one — it is what production serves.
`dg-light.js` is kept only for reference; nothing requires() it and it isn't
kept in sync with the client anymore.

The docs portal (what you're reading now) is its own repository,
[`dg-docs`](https://github.com/dhammagift/dg-docs), built in two locales:

```bash
git clone https://github.com/dhammagift/dg-docs.git && cd dg-docs
npm install
npm run build      # English version → build/
npm run build:ru   # Russian version → build-ru/
```

`dg-node/dg-docs/` is a git-ignored clone of that repository's `dist`
branch (the built pages, which CI publishes); `setup.sh` clones it, and the
servers refresh it from `dist` (a test host may follow `dist-preview`).

## The search database (`dg.db`) and the Fastify server

The Fastify server exists because `grep` was not
the slow part: a full-corpus `/search?q=dukkha` took about 42 seconds, of
which raw `grep` was half a second — the rest was re-reading thousands of JSON
files to fill in quotes, translations and titles for the hits. Moving the
whole corpus into SQLite made that enrichment an indexed lookup instead of a
filesystem walk, and the same query now answers in roughly two seconds.

### Building it

```bash
npm run build-search-db     # → dg.db, about 1 GB, ~85 seconds
```

The build reads the corpus directly — the same trees `scripts/setup.sh` wires
up — and derives everything it needs itself.

`dg.db` is generated and git-ignored. Never hand-edit it: the next build
replaces the file wholesale. Anything written by a person — translator
credits, reader modes, translator priority — lives in `configs/` instead.

To check a freshly built database:

```bash
node test-search-db.js
```

It asserts the invariants a silent build regression would break: that the
corpus is actually there, that the index does substring matching rather than
prefix matching, that diacritics and `ё`/`е` fold, that hidden translations
stay out of the index, that no segment is stored twice, and that the search
queries use indexes instead of scanning.

### Node version

The server reads the database through **`node:sqlite`, built into Node since
22.5** — there is no `better-sqlite3` or other native module to compile. That
also makes the Node version a hard requirement rather than a preference: on
anything older, `require('node:sqlite')` throws
`ERR_UNKNOWN_BUILTIN_MODULE` and the server does not start.

### Running

```bash
npm run start:fastify             # port 3000
PORT=3005 npm run start:fastify   # or anywhere else
```

### Under PM2

```bash
pm2 start dg-fastify.js --name dg-prod -i 2 --max-memory-restart 700M
pm2 save
```

Two things are worth knowing before doing that.

**PM2 spawns cluster workers with its own Node, not the one on your `PATH`.**
If the PM2 daemon was started under an older Node, every worker dies the
instant it reaches `require('node:sqlite')` — and because PM2 pipes a cluster
worker's output through IPC, it dies before anything reaches the log, so you
get an endless restart loop with empty log files. Fork mode hides the problem,
since it launches a fresh `node` from `PATH`. Check with
`ls -l /proc/$(pgrep -f 'God Daemon')/exe`; fix by pointing the `PATH` in
`/etc/systemd/system/pm2-root.service` at a current Node, then
`systemctl daemon-reload && pm2 save && pm2 update`.

**Set a memory ceiling.** Each worker holds its own copy of the
transliteration runtime and settles around 550–600 MB under load, so two
workers on a 4 GB machine is comfortable and three is not. `max_memory_restart`
restarts a worker that grows past the limit while the other keeps serving.

Clustering is worth it because a heavy search occupies the event loop for its
whole duration — `node:sqlite` is synchronous and the enrichment is CPU-bound
JavaScript. On a single process a cheap query issued during a heavy one waits
for it (measured: 0.07 s alone, 2.2 s behind a `dukkha` search); with two
workers it is answered immediately.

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
