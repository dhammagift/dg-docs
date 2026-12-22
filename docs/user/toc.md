---
title: "Contents of the Canon (TOC)"
description: "The whole Sutta Pitaka and Vinaya as one tree: a Nikaya, a book or a chapter in a couple of clicks, with a filter by language and translator."
slug: /toc
sidebar_position: 4
---

import AppFrame from '@site/src/components/AppFrame';
import TocKhuddakaTooltip from '@site/static/img/help/toc-khuddaka-tooltip-en.png';
import TocPatimokkhaInline from '@site/static/img/help/toc-patimokkha-inline-en.png';

# TOC Navigator

A canon-wide table of contents (Sutta Piṭaka + Vinaya), separate from the
reader's own per-sutta TOC (see [Reader](/read)) — this one lets you
browse the whole collection and jump straight into a chapter. You can
also open it from anywhere on the site — **Alt+2**.

<AppFrame src="/toc" title="Live TOC navigator" height={700} />

## Features

- **Lazy tree** — books and chapters expand on demand instead of loading
  the whole canon up front.
- **Translator filter** — a side panel with a "Find a translator…" search
  box, a separate group of checkboxes per language (with a text count
  next to each translator), and a select-all checkbox per group.
  Less-common translators are tucked behind a "More" link. Filtering
  hides entire books/chapters that have nothing matching, rather than
  just greying out individual rows.
- **Collapsible side panel** — open/closed state is remembered
  (`localStorage`), open by default on wide screens and closed by
  default on phones.
- **Inline Pātimokkha preview** — the bhikkhu/bhikkhunī Pātimokkha
  sections expand right on the page, with Pali text and a built-in audio
  player for each sub-section, no need to jump into the full reader:

  <img src={TocPatimokkhaInline} alt="Inline Pātimokkha preview right inside the TOC navigator" style={{maxWidth: 'min(700px, 100%)', display: 'block', margin: '0 auto 1.5rem'}} />

  In the Pātimokkha list, a rule's title opens the rule; the **Story**
  link next to it opens the rule's analysis in the Vibhaṅga. The **Show
  the Pātimokkha** switch in the filter panel shows or hides both
  Pātimokkhas.

- **Short URLs** — `/toc/<id>` opens the TOC scrolled straight to a given
  section (e.g. `/toc/mn`, `/toc/sn25`). A text's id (`/toc/mn10`, the contents icon in the reader's
  search box) opens its book with the chapters folded and the text's chapter or vagga highlighted.

:::tip[The translator filter is a saved setting]
Once you uncheck something, it stays unchecked on your next visit — easy
to forget, and then wonder why some translations seem to have
"disappeared". While the filter is active, a **"Filter active — reset"**
link appears at the top of the filter panel.
:::

## The Khuddaka Nikāya isn't shown in full

The **\*** next to "Khuddaka Nikāya" means not every book in the
collection is shown — by default just Itivuttaka, Udāna, Suttanipāta,
Dhammapada, Theragāthā and Therīgāthā. Hover the asterisk to see the
list:

<img src={TocKhuddakaTooltip} alt="Tooltip listing which Khuddaka Nikāya books show by default" style={{maxWidth: 'min(420px, 100%)', display: 'block', margin: '0 auto 1.5rem'}} />

The remaining books (Jātaka and others) turn on from the **[Quick
Settings](/settings)** panel → "Where to search" — see [Search](/search-guide) — the
same toggle also controls what's visible here, in the TOC.
