---
title: "MCP Server for AI Agents"
description: "Connect Claude, Cursor or another AI to the Pali Canon: the assistant searches the suttas, compares translations and answers with quotes and links."

---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# MCP server for AI agents

Dhamma.gift has an [MCP](https://modelcontextprotocol.io) server: an AI assistant (Claude, ChatGPT-style
clients, Cursor and others) can search the Pali Canon here, read suttas and compare translations on its
own, and answer with quotes and links to the reader. It uses the same search engine and the same texts
as the site.

## 1. Copy the address

<div className="dg-ai-address">

```text
https://api.dhamma.gift/mcp
```

</div>

Streamable HTTP, no login, read-only. Listed in the [official MCP registry](https://registry.modelcontextprotocol.io/v0/servers?search=gift.dhamma) as `gift.dhamma/pali-canon`; also described in the [API docs](https://dhamma.gift/api-docs/).

## 2. Add it to your app

Menus as of December 2026; the apps rename them from time to time.

<div className="dg-ai-tabs">

<Tabs groupId="ai-app">
<TabItem value="claude" label="Claude" default>

1. Open [claude.ai](https://claude.ai) in a browser and sign in.
2. In the left sidebar: **Customize → Connectors** (older layout: your name → **Settings → Connectors**).
3. **Add custom connector**. Name: **Dhamma.Gift**, URL: the address above.
4. No sign-in is needed; leave the rest empty. **Add**.
5. Start a **new chat**, click **+** and check that **Dhamma.Gift** is on.

Added once on the web, it also works in the Claude apps for phone and desktop. The free plan allows one
custom connector. In **Claude Code**: `claude mcp add --transport http dhamma-gift https://api.dhamma.gift/mcp`

</TabItem>
<TabItem value="chatgpt" label="ChatGPT">

1. Open [chatgpt.com](https://chatgpt.com) in a browser and sign in.
2. **Settings → Plugins** (or [chatgpt.com/plugins](https://chatgpt.com/plugins)), then **Browse directory**.
3. **Add** (top right) → **Custom MCP server**. Name: **Dhamma.Gift**.
4. Connection: **Server URL**, the address above. Authentication: **No authentication**.
5. Confirm and add it.
6. Start a **new chat** and choose **Dhamma.Gift** in the **+** menu.

</TabItem>
<TabItem value="gemini" label="Gemini">

The Gemini website and phone app cannot use outside tools yet. On a computer:

- **Gemini CLI:** `gemini mcp add --transport http dhamma-gift https://api.dhamma.gift/mcp`
- **Antigravity:** in `~/.gemini/config/mcp_config.json`, inside `"mcpServers"`, add
  `"dhamma-gift": { "serverUrl": "https://api.dhamma.gift/mcp" }`, then quit Antigravity and open it again.

</TabItem>
<TabItem value="grok" label="Grok">

1. Open [grok.com/connectors](https://grok.com/connectors) and sign in.
2. **New Connector → Custom**.
3. The address above, no authentication. Save.
4. Start a **new chat** with the connector on.

Custom connectors may need a paid Grok plan.

</TabItem>
<TabItem value="other" label="Other">

Any app that takes a remote MCP server (Streamable HTTP): the address above, no authentication.
Cursor and others: add a remote (HTTP) MCP server with this address.

</TabItem>
</Tabs>

</div>

## 3. Ask

In plain words, in any language. For example:

- *Using Dhamma.Gift, how do the Suttas themselves define dukkha? Quote the Pali with links.*
- *Using Dhamma.Gift, find the simile of the turtle and quote the Pali with an English translation.*
- *Using Dhamma.Gift, compare the editions of SN 56.11: where do they differ?*

The assistant gets the texts from Dhamma.Gift: the Pali (Mahāsaṅgīti and five other editions), translations
in many languages, search by words, phrases and regular expressions. What it can do there, tool by tool: [below](#tools).
An assistant can still misread a text: check what it says against the lines it links.

## Tools

| Tool | What it does |
|---|---|
| `search` | Keyword, substring or regular-expression search. Returns a list of the matching suttas (id, title, number of matches, reader link): suttas that define the term first, then those named after it, then by how often it occurs. `include_segments` adds the matched Pali lines, `include_translations` with `langs` adds translations. |
| `get_text` | A sutta by id (`mn1`, `dn22`, `sn56.11`): the Pali, and translations when `langs` is given; `editions` adds the whole text in the other editions, line by line. |
| `compare_editions` | The canon's editions compared line by line: the Mahāsaṅgīti beside Siam Rath (Thailand), Buddha Jayanti (Sri Lanka), Chaṭṭha Saṅgāyana (Myanmar), the printed Mahāsaṅgīti of 2005 and the PTS editions (DN, MN, SN, AN). A sutta, a line or a range: first a summary per edition, then the lines that differ, word by word. |
| `compare_translations` | One segment (e.g. `mn129:21.3`) in the Pali, every edition and every available translation side by side. |
| `list_structure` | What exists: collections, books with sutta counts, translation languages and translators; with a prefix (`mn`, `sn56`) the list of suttas under it. |

`get_text`, `compare_editions` and `compare_translations` also return `compare_link`: the text in the reader's
Compare view, every edition beside the translation (e.g. `https://dhamma.gift/sn56.11?mode=multi`).


## How it behaves

- The search is literal: it matches letters, not meaning. For a topic the assistant tries the Pali and
  translation words itself (`kacchapa`, `kummo`, turtle, черепаха) and merges the results. At least
  3 letters per query; diacritics are ignored (`kacchap` finds `mahākacchapa`).
- Every answer carries reader links: `https://dhamma.gift/mn129` for the sutta, `https://dhamma.gift/mn129:21.3`
  for the exact segment.
- Answers are Pali only unless the assistant asks for translations (`include_translations`, `langs`).
  Sujato's English is left out unless asked for by name; machine (AI) translations are hidden, as in the
  search on the site.
- One query lists up to 40 suttas by default; `limit` takes a number or `"all"`. The answer always gives the
  true number of matching suttas and says when the list was cut.
- Regular expressions work as in the site search. Patterns such as `kata.*dukkha` ("Katamañca … dukkhaṁ?")
  and `vucc.*dukkha` ("idaṁ vuccati … dukkhaṁ") find where the canon defines a term.

## Under the hood

**Our server.** `core/mcp-server.js` in the dg-node repository, mounted as `POST /mcp` in `dg-fastify.js`
(`GET` and `DELETE` answer 405: it is stateless, every request gets its own server object, no sessions).
`search` and `get_text` are thin wrappers over the functions behind `/search` and `/api/text`; `compare_translations`
and `list_structure` read `dg.db` directly (read-only). The tool descriptions and a short instruction for the agent
(search is literal, try Pali and translation words, quote with the translator and a link) are sent with the server.

The plan and open questions (ranking, a stdio mode for the offline app, a separate `mcp.` subdomain) are in
`docs/MCP_PLAN.md` of the repository.
