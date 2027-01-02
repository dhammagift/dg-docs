---
title: "Installation"
description: "Run Dhamma.Gift on your own computer with one command and add your own translations."
slug: /installation
sidebar_position: 1
---

# Installation

Dhamma.Gift on your own computer: the search, the reader, all the editions and translations, the Uposatha calendar.

## 1. Install

- **Windows:** open PowerShell as administrator, run `wsl --install`, restart the computer and open **Ubuntu** from the Start menu.
- **macOS, Linux:** open a terminal.

Paste this and press Enter:

```bash
git clone --depth 1 https://github.com/dhammagift/dg-node.git &&
  dg-node/scripts/start.sh
```

Everything is installed by itself: about 650 MB to download, 2 GB on disk. Then open
[http://localhost:3000](http://localhost:3000) and leave the terminal window open.

If `git` or `curl` is missing, on Ubuntu: `sudo apt update && sudo apt install git curl`.

## 2. Use it

| | |
|---|---|
| Start | `~/dg-node/scripts/start.sh` |
| Stop | `Ctrl+C` |
| Another port | `PORT=3005 ~/dg-node/scripts/start.sh` |
| Update | `cd ~/dg-node && git pull && scripts/setup.sh` |
| Remove | delete the folders `dg-node` and `dg-data` |

The [voice](/tts) and the search by meaning need the internet. Signing in works on dhamma.gift only.

## 3. Your own translations

1. Put your files into `dg-node/my-translations/`.
2. Start the site again.

They are in the reader, in the list of translations and in the search. Take a file out and start again, and it is gone.

The format is SuttaCentral's (Bilara), one file per text. The name says the text, the language and the translator, for
example `dn22_translation-en-anna.json`:

```json
{
  "dn22:1.1": "So I have heard. ",
  "dn22:1.2": "At one time the Buddha was staying in the land of the Kurus… "
}
```

- The line numbers are the same as in the Pāḷi text. Lines without a translation can be left out.
- The translator's name: Latin letters and digits only, and not one the text already has.
- Any language works.
- If a file was not taken, the reason is printed at the start.
- Another folder: `DG_MY_TRANSLATIONS=/path/to/folder ~/dg-node/scripts/start.sh`.

## On a server

```bash
cd ~/dg-node && scripts/setup.sh
pm2 start scripts/start.sh --name dg && pm2 save
```

2 GB of memory is enough.

## For developers

| Repository | What it is |
|---|---|
| [`dg-node`](https://github.com/dhammagift/dg-node) | The site: search, reader, API, [MCP server](./mcp.md) |
| [`dg-apps`](https://github.com/dhammagift/dg-apps) | The apps for Android and iOS |
| [`dg-docs`](https://github.com/dhammagift/dg-docs) | This documentation |
| [`offline-data`](https://github.com/dhammagift/offline-data) | The project's translations |
| [`dictPlugin`](https://github.com/dhammagift/dictPlugin) | The [browser extension](/browser-extension) |
| [`dgift_bot`](https://github.com/dhammagift/dgift_bot) | The [Telegram bot](/telegram-bot) |
| [`pali-tts`](https://github.com/dhammagift/pali-tts) | The [voice](/tts) service |
| [`dg-php`](https://github.com/dhammagift/dg-php) | The old site; some of its files are still in use |

**The database from the source texts** instead of the ready one (2 GB more, 6–7 minutes):

```bash
scripts/setup.sh --build
```

**This documentation:**

```bash
git clone https://github.com/dhammagift/dg-docs.git && cd dg-docs
npm install
npm run build      # English → build/
npm run build:ru   # Russian → build-ru/
```

**The Telegram bot** (Python 3.9+, Node.js and a `dg-node` folder). Put the bot's `TOKEN` into `config.dgift_bot.json` after
`setup.sh`:

```bash
git clone https://github.com/dhammagift/dgift_bot.git && cd dgift_bot
./setup.sh
telegram/bin/python main.py config.dgift_bot.json
```

**The browser extension:** `chrome://extensions` → “Developer mode” → “Load unpacked” → a folder from
`browser-extention/` in the repository.

**The site's API:** [Swagger/OpenAPI](https://dhamma.gift/api-docs/).
