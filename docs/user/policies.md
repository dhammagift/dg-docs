---
title: "Privacy Policy & Terms"
description: "Dhamma.Gift keeps users anonymous: searching and reading Pali texts never requires revealing who you are."
slug: /policies
sidebar_position: 3
---

import SiteLink from '@site/src/components/SiteLink';

# Privacy Policy & Terms

## Privacy

We are committed to the principle of **maximum user anonymity**. The
Dhamma.gift project is designed to ensure that searching for and reading
Pali texts does not require users to reveal their personal identity.

### Products Covered

**Telegram Services**
- [Telegram Bots](/telegram-bot): [@Dhammagift_bot](https://t.me/dhammagift_bot) (main bot
  for sutta search and Pali dictionary lookups), [@Dgift_bot](https://t.me/dgift_bot)
  (shortname alias).
- Telegram Mini Apps: [Search](https://t.me/dhammagift_bot/find),
  [Reader](https://t.me/dhammagift_bot/read), [Dictionary](https://t.me/dhammagift_bot/dict), [Memo](https://t.me/dhammagift_bot/memo).

**Apps** (each one: [PWA](/pwa), Android, iOS and Windows)
- **[Dhamma.Gift](/dhamma-gift-app)** — <SiteLink to="/">PWA</SiteLink> · <SiteLink to="/apps?app=dg">Android</SiteLink> · [iOS](https://apps.apple.com/app/dhamma-gift/id6813706217) · [Windows](https://apps.microsoft.com/detail/9NK892G5P5GT)
- **[Dict.Dhamma.Gift](/dictionary)** — [PWA](https://dict.dhamma.gift) · <SiteLink to="/apps?app=dict">Android</SiteLink> · [iOS](https://apps.apple.com/app/dict-dhamma-gift/id6816639947) · [Windows](https://apps.microsoft.com/detail/9P3B7HLRXXGC)
- **[Uposatha](/uposatha)** (Uposatha calendar; "Uposatha by the Suttas" on the App Store and Microsoft Store) — <SiteLink to="/uposatha-calendar">PWA</SiteLink> · <SiteLink to="/apps?app=uposatha">Android</SiteLink> · [iOS](https://apps.apple.com/app/uposatha-by-the-suttas/id6816601259) · [Windows](https://apps.microsoft.com/detail/9NMD1L6H52ZN)

The apps work online and offline. Throughout this policy an iOS app behaves exactly as the Android one does.

**[Browser Extensions](/browser-extension)**
- [Chrome Extension](https://chromewebstore.google.com/detail/dhammagift-search-and-wor/dnnogjdcmhbiobpnkhdbfnfjnjlikabd)
- [Firefox Add-on](https://addons.mozilla.org/en-US/firefox/addon/dhamma-gift/)
- [Microsoft Edge Add-on](https://microsoftedge.microsoft.com/addons/detail/dhammagift-search-and-wo/aokegkhdaijkikbdocanadeghllhfmhj)
- [Safari Extension for macOS](https://apps.apple.com/app/dict-dhamma-gift-extension/id6814202865) (Mac App Store: "Dict.Dhamma.Gift Extension"). The
  app that installs it only opens Safari's settings; it collects nothing.

**MCP Server and API**
- The [MCP server](https://dhamma.gift/docs/tech/mcp/) at `https://api.dhamma.gift/mcp`, through which AI assistants
  (Claude, ChatGPT, Gemini and others) read the texts, and the public API need no account or key and set no cookies.
  We do not store the questions an assistant sends or the texts it receives. The server logs (see Data Retention)
  hold the IP address, time, address requested and client name, not the content of MCP requests.

### Cloud Synchronization (Optional)

This is an **opt-in feature** available on the website and within the PWA and the
Android and iOS applications, used solely to [synchronize](/login) your history,
favorites, reading progress, subscriptions, and settings across multiple devices.

- **Infrastructure** — data is stored in **Google Firebase** (a third-party
  cloud database).
- **Authentication methods**:
  - *Anonymous passphrase* — if you use a secret passphrase, it is hashed
    locally on your device (SHA-256) before transmission. Only the
    anonymous identifier is stored; your original passphrase never reaches
    the database.
  - *Google Account* — we use your email address solely for session
    identification. Firebase Authentication (Google) keeps the email as your
    provider gives it, so you can see which account you are signed in with.
  - *Sign in with Apple* — as with Google: we receive your Apple user
    identifier and the email address Apple provides (if you choose "Hide My
    Email", this is a private relay address created by Apple) and use them
    solely for session identification.
- **Data storage** — only your bookmarks (favorites, including quotes saved for memorization in Meditate & Memorize), search history,
  reading progress in texts, Daily Reading subscriptions with their read marks, and your settings (including the text on the [Memo](/memo) page) are saved. This data is accessible only to you
  upon successful authentication.
- **Data deletion** — you may permanently delete all your cloud data at
  any time using the "Delete account & cloud data" button in the Sync menu.

### Data Processing

Our products process only the minimal technical data required for core
functionality:

- **[Search](/search-guide)** — only search queries, text references, or selected
  dictionary terms are transmitted. Like every request, they appear in the
  web server's access logs with your IP address for 14 days.
- **Synchronization** — when enabled, we keep a list of your signed-in
  devices (device model, OS, browser and the full user agent) to help you
  manage them.
- **Uposatha calendar (Uposatha app)** — the place you share (rounded to
  about a kilometre) and your settings stay on your device; the sun and moon
  times are calculated on the device, and reminders are set on the device
  itself. The downloaded .ics file is also made on your device. Two things
  do reach dhamma.gift:
  - the calendar page asks for its app manifest with your time zone and
    interface language in the address;
  - if you subscribe to the calendar (Apple Calendar, Google Calendar or a
    copied link), the feed address contains your place rounded to about
    1 km, your time zone and your reminder settings. Your calendar app
    fetches this address from dhamma.gift; if you subscribe in Google
    Calendar, Google's servers fetch it and Google sees the address too.
  We do not store these: the feed is computed on request and kept in memory
  for at most an hour, and the address appears only in the standard server
  logs (see Logs below).
- **Browser extensions** (Chrome, Firefox, Edge, Safari) — the extension runs
  on the pages you visit so that it can look up a word you click or select;
  it does not read, store or send anything else from those pages. A word is
  sent only when you look it up: by default to dict.dhamma.gift (the "Search"
  button sends it to dhamma.gift). If you choose another destination, the
  word goes there instead: dharmamitra.org (the DharmaMitra mode and the
  "Explain grammar (DharmaMitra)" menu item send the selected text), the
  address you enter as a Custom URL, or a dictionary app on your computer
  (GoldenDict, MDict) or on an Android device (DictTango). The extension's settings stay in your browser's
  extension storage; the size and position of the dictionary window are kept
  in the visited site's local storage. The extension has no analytics and no
  account.
- **Telegram bot** — to remember your choices, the bot keeps under your
  Telegram user ID only the interface language and the city you saved for the
  Uposatha list (`/uposatha reset` forgets the city). Our server looks a city
  name up in the Open-Meteo geocoding service (geocoding-api.open-meteo.com),
  without your ID. Inline queries are written to the bot's log together with
  the user ID; the log is kept for 30 days, then deleted.
- **Technical logs** — standard request metadata (IP address, User-Agent)
  is collected by web servers for security purposes and DDoS protection.

### Information We Do Not Collect

- Personal identification (except the email address used during Google
  or Apple Login).
- Private Telegram chat histories (the bot keeps only what is listed under
  Telegram bot above).
- Browsing history outside of our specific services.
- Persistent tracking identifiers (beyond the scope of a user-initiated
  sync session).

### Data Transmission

Our own services:

- <SiteLink to="/">dhamma.gift</SiteLink> / [dict.dhamma.gift](https://dict.dhamma.gift/)
  — for search and reader functionality.
- **api.dhamma.gift** (and its reserve api2.dhamma.gift) — the [DG voices](/tts):
  it receives the text being read aloud, and for the AI search the query
  text. It also serves the MCP server and the API.
- **files.dhamma.gift** — MP3 files of the texts.
- **s.dhamma.gift** — other Pali editions side by side.
- **Google Firebase** — solely to provide the optional cloud
  synchronization service, and only if you sign in.

External services:

- [dpdict.net](https://dpdict.net/) — the Digital Pāḷi Dictionary, for
  dictionary entries our own bundled dictionary does not cover. Only the
  single Pāḷi word being looked up is sent, with no account, identifier or
  other context attached. Some of these lookups are made by our server on
  your behalf; others your browser or the app makes directly, in which case
  dpdict.net also sees your IP address as it would on any website you visit.
  This is their service, under their own privacy policy, not ours.
- [sanskrit-lexicon.uni-koeln.de](https://www.sanskrit-lexicon.uni-koeln.de/)
  — the Cologne Sanskrit dictionaries. Dict.Dhamma.Gift sends the word
  being looked up to show Sanskrit entries. Your browser makes the request,
  so they also see your IP address.
- Other dictionaries in Dict.Dhamma.Gift — Sutta-Vinaya Definitions and
  Similes (tripitaka-mcp.com), Gandhari Dictionaries (gandhari.org), PTS
  Dictionary (dsal.uchicago.edu) and Wisdom Library (wisdomlib.org). Their
  sections are collapsed by default. When you open one, your browser loads
  that site's page with the word being looked up.
- [dharmamitra.org](https://dharmamitra.org/) — machine translation and
  grammar explanation. Dhamma.gift, Dict.Dhamma.Gift and the browser
  extensions link to it (for example "Explain grammar (DharmaMitra)", or
  DharmaMitra chosen as the dictionary). Only when you use such a link does
  your browser open DharmaMitra with the selected word or text, so they also
  see your IP address. Their service, under their own privacy policy.
- **Google Fonts** (fonts.googleapis.com, fonts.gstatic.com) — fonts on
  some pages, such as [Settings](/settings) and Hatthipada. Your browser loads them, so Google sees
  your IP address.
- **cdnjs.cloudflare.com** — a charting script loaded on the Hatthipada
  page.
- **AI search** — only when an exact search finds nothing, or when you press
  AI mode. The query text is turned into numbers by Cloudflare Workers AI
  (the bge-m3 model) to find passages by meaning in our own index, and it is
  sent to a language model from a pool of free services, which names suttas
  that our index then checks. The pool changes, because we use free tiers:
  now Google Gemini, Zhipu GLM (Z.ai) and Groq, with DeepSeek and
  [tripitaka-mcp.com](https://tripitaka-mcp.com) in reserve. Our server sends
  only the query text: your IP address and your account are not passed on.
  If you want your query to stay on our server, use the exact search: it
  never leaves it.
- **Google Cloud Text-to-Speech** — only when you choose a Google voice:
  it receives the text being read. On the website your browser sends it
  to Google directly (with the site's trial key or your own API key), so
  Google also sees your IP address. In the apps, with the trial key the text
  goes through our server, which forwards it without identifiers; with your
  own key the app sends it to Google directly.

We do not share, sell, or transmit user data to any third parties for
marketing or advertising purposes.

### Data Retention

- **Without synchronization** — your history, favorites and settings are not
  stored on our servers; they remain local to your browser's `localStorage`.
  Search queries appear only in the server logs (see below).
- **With synchronization** — history, favorites, reading progress, subscriptions, and settings are stored
  in the Google Cloud database until deleted by the user.
- **[Offline library](../tech/offline-db.md)** — the texts you choose (the required Mahāsaṅgīti is about
  110 MB to download and 290 MB on the device; everything, about 350 MB and
  1 GB) are downloaded from dhamma.gift and kept on
  your device only. On the website and in the PWA the download starts only
  with your consent. The Android and iOS apps always ask before the
  download, on Wi-Fi too, and name its size; if you say no, the app
  remembers and does not ask again, and you can still download it in
  Settings → Offline library. It contains texts
  only and no data about you. In offline mode, searching and reading texts
  run on the device without requests to our server. Updates are offered
  when a new build is published, at most once a week. You can remove what you
  downloaded in Settings → Offline library → **Change…** (**Remove**, **Remove
  all**).
- **Logs** — server logs (requests with IP addresses, search queries included) are kept for 14 days, then deleted.

### Updates to This Policy

This Privacy Policy may be updated periodically. Your continued use of the
Services after such changes constitutes your acceptance of the revised
policy.

For inquiries regarding your privacy, please contact us at
[agiftofdhamma@gmail.com](mailto:agiftofdhamma@gmail.com).

*Last updated: December 2026.*

## Terms

Three cases, and the difference matters.

### Public domain

All materials from [SuttaCentral](https://suttacentral.net/) (Bilara data) —
the Pali root texts and the translations — are dedicated to the public domain under
[CC0](https://creativecommons.org/public-domain/cc0/). You may use, copy and
adapt them freely, including commercially, with no permission needed. This
includes the Thai translation of the Bhikkhunī Pātimokkha by **Jayasāro
Bhikkhu**. See [SuttaCentral licensing](https://suttacentral.net/licensing).

The English Dhammapada by **Eugene Watson Burlingame** (1921) is in the public domain
because of its age; the text is from the [digital edition](https://ancient-buddhist-texts.net/English-Texts/Sentences-of-the-Law/index.htm)
by Ānandajoti Bhikkhu.

### Other Pali editions: each under its own license

Dhamma.gift uses several
editions of the Pali Canon, cut into the same segments. Search covers the
Mahāsaṅgīti text together with the variant readings collated from the other
editions (Siam Rath, BJT, VRI, PTS); s.dhamma.gift shows the Thai, BJT and
CST editions side by side. Each edition keeps the license of its source:

- **Syāmaraṭṭha Tipiṭaka** (Siam Rath, 1927), from
  [E-Tipitaka](https://github.com/ssutee/e-tipitaka-pc): no license stated by
  the source; attribution E-Tipitaka (Sutee Sudprasert).
- **Buddha Jayanti Tipiṭaka** (Sri Lanka), from
  [tipitaka.lk](https://github.com/pathnirvana/tipitaka.lk):
  [CC BY-ND 4.0](https://github.com/pathnirvana/tipitaka.lk/blob/master/LICENSE.md),
  attribution tipitaka.lk. We do not correct this text: errors are reported to
  tipitaka.lk.
- **Chaṭṭha Saṅgāyana Tipiṭaka**, from the
  [Vipassana Research Institute](https://github.com/VipassanaTech/tipitaka-xml)
  (tipitaka.org): free for non-commercial use, attribution VRI.
- **Mahāsaṅgīti Tipiṭaka as printed** (World Tipiṭaka Edition, Dhamma Society,
  2005), from [tipitaka2500.github.io](https://tipitaka2500.github.io):
  [CC0](https://creativecommons.org/public-domain/cc0/) as published there;
  attribution World Tipiṭaka Project, Dhamma Society.
- **Pali Text Society editions**, as input by the Dhammakaya Foundation, from
  [GRETIL](https://gretil.sub.uni-goettingen.de/):
  [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), © Pali Text
  Society and Dhammakaya Foundation. What is made from them stays CC BY-SA 4.0.

Each variant reading carries the license of the edition it comes from.
Details, file by file:
[LICENSE.md](https://github.com/dhammagift/offline-data/blob/main/dhammagift/LICENSE.md).

### Other English translations: each under its own terms

- **Bhikkhu Bodhi**: only the suttas SuttaCentral publishes by him, under the same terms. MN, SN and AN
  © Wisdom Publications, [CC BY-NC-ND 3.0](https://creativecommons.org/licenses/by-nc-nd/3.0/); DN 1, 2 and 15
  © Buddhist Publication Society, for free distribution. The text is verbatim, only cut onto the lines.
  [BODHI-LICENSE.md](https://github.com/dhammagift/offline-data/blob/main/dhammagift/translation/en_other/BODHI-LICENSE.md).
- **Peter Harvey**: SN 56.11, his amended version of 2017 (first published on Access to Insight), published with the
  author's permission (1 December 2026). The text is verbatim, only cut onto the lines; his introduction, notes and
  abbreviations are on [his page](https://dhamma.gift/assets/texts/harvey.html), each note linked to its line.
  [HARVEY-LICENSE.md](https://github.com/dhammagift/offline-data/blob/main/dhammagift/translation/en_other/HARVEY-LICENSE.md).
- **John Kelly, Sue Sawyer, Victoria Yareham**: DN 31, derived from the document at
  [Access to Insight](http://www.accesstoinsight.org/tipitaka/dn/dn.31.0.ksw0.html), free of charge only, under its terms of
  use, given in full in [KELLY-SAWYER-YAREHAM-LICENSE.md](https://github.com/dhammagift/offline-data/blob/main/dhammagift/translation/en_other/KELLY-SAWYER-YAREHAM-LICENSE.md). The text is only cut onto the lines.
- **Ānandajoti Bhikkhu**: his translations from [Ancient Buddhist Texts](https://ancient-buddhist-texts.net/),
  [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/), attribution Ānandajoti Bhikkhu
  ([his copyright notice](https://ancient-buddhist-texts.net/Miscellaneous/Copyright-Notice.htm)). Here they are cut
  onto the lines. What is made from them stays under the same license.

### Everything else — free, non-commercial use only

Materials created by the Dhamma.gift project are distributed under
[CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/).

A translation signed **ed. o** has been edited by the project according to its [Principles](/principles): the
edits are ours, not the translator's. In English these are the translations by **Bhikkhu Sujato** and **Bhikkhu
Brahmali**; their originals stay in the public domain and can be opened in the reader too.

All other texts are published here with the permission of their authors and
publishers, for **free, non-commercial use only**; the rights remain with
them:

- English translations by **Ṭhānissaro Bhikkhu**, the Mahāvagga of the Vinaya together
  with **Khematto Bhikkhu** — see [dhammatalks.org](https://www.dhammatalks.org/);
- Russian translations by **A. Ya. Syrkin**, **V. N. Toporov** and the other
  translators credited on each text;
- edited versions of those Russian translations, prepared by the project.

Thai translations by **Mahachula** and **Siam Rath** (from
[E-Tipitaka](https://github.com/ssutee/e-tipitaka-pc), which states no
licence) and by **Phra Naratharo** are shown as credited on each text, for free,
non-commercial use; the rights remain with their translators and publishers.

For any use beyond free, personal, non-commercial reading, please contact the
copyright holders. The Dhamma.gift website and applications are offered free
of charge, and Dhamma.gift adds no restrictions of its own beyond those
already carried by the source material.
