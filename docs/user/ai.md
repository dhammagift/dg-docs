---
title: "Dhamma.Gift in Your AI App"
description: "Connect Claude, ChatGPT, Gemini or Grok to the Pali Canon on Dhamma.Gift: the assistant searches the Suttas and Vinaya itself and answers with the Pali quoted and links to the lines."
slug: /ai
unlisted: true
sidebar_position: 17
sidebar_label: In your AI app
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Dhamma.Gift in your AI app

Add Dhamma.Gift to Claude, ChatGPT, Gemini or Grok, and the assistant searches the Suttas and the Vinaya
itself: it quotes the Pali line by line with translations and links each quote to its line in the [reader](/read).
No account on Dhamma.Gift, no key, free.

<div className="dg-ai-card">

## 1. Copy the address

<div className="dg-ai-address">

```text
https://api.dhamma.gift/mcp
```

</div>

## 2. Add it to your app

Menus as of December 2026; the apps rename them from time to time.

<div className="dg-ai-tabs">

<Tabs groupId="ai-app">
<TabItem value="claude" label="Claude" attributes={{className: 'dg-app-claude'}} default>

1. Open [**Dhamma.Gift in Claude**](https://claude.ai/directory/connectors/dhamma-gift) and sign in if it asks.
2. Press **Connect**. No account or key is needed.
3. Start a **new chat**, click **+** and check that **Dhamma.Gift** is on.

<details>
<summary>If that page does not open: add it by hand</summary>

1. Open [claude.ai](https://claude.ai) in a browser and sign in.
2. In the left sidebar: **Customize → Connectors** (older layout: your name → **Settings → Connectors**).
3. **Add custom connector**. Name: **Dhamma.Gift**, URL: the address above.
4. No sign-in is needed; leave the rest empty. **Add**.

The free plan allows one custom connector.

</details>

Added once on the web, it also works in the Claude apps for phone and desktop. In **Claude Code**: `claude mcp add --transport http dhamma-gift https://api.dhamma.gift/mcp`

</TabItem>
<TabItem value="chatgpt" label="ChatGPT" attributes={{className: 'dg-app-chatgpt'}}>

1. Open [chatgpt.com](https://chatgpt.com) in a browser and sign in.
2. **Settings → Plugins** (or [chatgpt.com/plugins](https://chatgpt.com/plugins)), then **Browse directory**.
3. **Add** (top right) → **Custom MCP server**. Name: **Dhamma.Gift**.
4. Connection: **Server URL**, the address above. Authentication: **No authentication**.
5. Confirm and add it.
6. Start a **new chat** and choose **Dhamma.Gift** in the **+** menu.

</TabItem>
<TabItem value="gemini" label="Gemini" attributes={{className: 'dg-app-gemini'}}>

On the **Gemini website** (gemini.google.com, in the US, 18+, English only, a personal Google account, History on): **Settings → Connected Apps → Custom apps → Add a custom app**, enter the address above, **Next**. Added there, it works in the Gemini phone app too; type `@` and pick it to make Gemini use it. On a computer, also:

- **Gemini CLI:** `gemini mcp add --transport http dhamma-gift https://api.dhamma.gift/mcp`
- **Antigravity:** in `~/.gemini/config/mcp_config.json`, inside `"mcpServers"`, add
  `"dhamma-gift": { "serverUrl": "https://api.dhamma.gift/mcp" }`, then quit Antigravity and open it again.

</TabItem>
<TabItem value="grok" label="Grok" attributes={{className: 'dg-app-grok'}}>

1. Open [grok.com/connectors](https://grok.com/connectors) and sign in.
2. **New Connector → Custom**.
3. The address above, no authentication. Save.
4. Start a **new chat** with the connector on.

Custom connectors may need a paid Grok plan.

</TabItem>
<TabItem value="other" label="Other" attributes={{className: 'dg-app-other'}}>

Any app that takes a remote MCP server (Streamable HTTP): the address above, no authentication.
Cursor, Claude Code and others: see [MCP server](/tech/mcp).

</TabItem>
</Tabs>

</div>

## 3. Ask

In plain words, in any language. For example:

- *Using Dhamma.Gift, how do the Suttas themselves define dukkha? Quote the Pali with links.*
- *Using Dhamma.Gift, find the simile of the turtle and quote the Pali with an English translation.*
- *Using Dhamma.Gift, compare the editions of SN 56.11: where do they differ?*
</div>


The assistant gets the texts from Dhamma.Gift: the Pali (Mahāsaṅgīti and [five other editions](/compare)), translations
in many languages, [search](/search-guide) by words, phrases and regular expressions. What it can do there, tool by tool: [MCP server](/tech/mcp).
An assistant can still misread a text: check what it says against the lines it links.
