---
title: "PWA: Install Straight from the Browser"
description: "Install Dhamma.Gift as an app with its own icon from the browser, on a phone or a computer, without an app store."
slug: /pwa
sidebar_position: 17
---

import AppFrame from '@site/src/components/AppFrame';
import SiteLink from '@site/src/components/SiteLink';

# PWA: install straight from the browser

<div style={{margin: '1rem 0'}}>
  <SiteLink to="/"><img src="/assets/img/buttons/pwa-cta.png" alt="Install as a PWA" style={{maxWidth: '220px'}} /></SiteLink>
</div>

In short, it's the same site as a standalone app with its own icon,
without installing anything through an app store: one button right in
your browser, and an icon appears on your phone or computer, just like a
regular app.

On the home page, open **Apps** at the bottom and tap **Web App**: where
the browser can install sites (Chrome, Edge), it asks right away.
Elsewhere use the browser's own menu: in Safari on iPhone and iPad,
Share → Add to Home Screen; in other browsers, Install app or Add to Home
screen.

A few conveniences are added on top of the site:

## Shortcuts

A long-press on the app icon on your home screen (or a right-click on
the icon in the taskbar on a computer) opens a menu of quick links —
straight to where you need, skipping the home page: [favorites & history](/quickmodal),
[table of contents](/toc), [Memo](/memo), [dictionary](/dictionary), the Patimokkhas, and so on.

## "Share to Search"

You're reading anything — an article, a book in another app, a
message — you come across a word or phrase in Pali, select it and send
it to Dhamma.Gift through the regular system "Share" menu. The app opens
right away with [search results](/search-guide) for that phrase.

<AppFrame src="/?q=kacchapa&source=pwa" title="Example: search results after 'Share'" height={420} />

Shortcuts work on Android and on computers; "Share to Search" on Android
and Windows. On iPhone and iPad (Safari) neither works: there the
[Dhamma.Gift app](/dhamma-gift-app) gives both.

In the installed Dhamma.Gift a link to the [Uposatha calendar](/uposatha) opens in a new
window: the installed Uposatha app takes it, or else a browser tab.

## Offline library

The installed site can hold the whole library on the device, so search and
reading work without internet: [Settings](/settings) → [Offline library](../tech/offline-db.md) → **Choose…**
(the Mahāsaṅgīti, plus the other Pali editions and translation languages
you want). This doesn't
work in a private (incognito) window, and the site says so. Even without
the library, a text you have already opened once opens again without a
connection.
