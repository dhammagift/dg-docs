---
title: "Dhamma.Gift в вашем ИИ"
description: "Подключите Claude, ChatGPT, Gemini или Grok к Палийскому канону на Dhamma.Gift: ассистент сам ищет по суттам и Винае и отвечает цитатами на пали со ссылками на строки."
slug: /ai
unlisted: true
sidebar_position: 17
sidebar_label: В вашем ИИ
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Dhamma.Gift в вашем ИИ

Добавьте Dhamma.Gift в Claude, ChatGPT, Gemini или Grok, и ассистент сам ищет по суттам и Винае: цитирует пали
строка в строку с переводами и ставит к каждой цитате ссылку на её строку в [ридере](/read). Без регистрации на
Dhamma.Gift, без ключа, бесплатно.

<div className="dg-ai-card">

## 1. Скопируйте адрес

<div className="dg-ai-address">

```text
https://api.dhamma.gift/mcp
```

</div>

## 2. Добавьте его в своё приложение

Меню — по состоянию на декабрь 2026 года; приложения время от времени их переименовывают.

<div className="dg-ai-tabs">

<Tabs groupId="ai-app">
<TabItem value="claude" label="Claude" attributes={{className: 'dg-app-claude'}} default>

1. Откройте [**Dhamma.Gift в Claude**](https://claude.ai/directory/connectors/dhamma-gift) и войдите, если попросит.
2. Нажмите **Connect**. Ни аккаунт, ни ключ не нужны.
3. Начните **новый чат**, нажмите **+** и проверьте, что **Dhamma.Gift** включён.

<details>
<summary>Если страница не открылась: добавить вручную</summary>

1. Откройте [claude.ai](https://claude.ai) в браузере и войдите.
2. В левой панели: **Customize → Connectors** (в старом виде: ваше имя → **Settings → Connectors**).
3. **Add custom connector**. Name: **Dhamma.Gift**, URL: адрес выше.
4. Вход не нужен, остальное оставьте пустым. **Add**.

На бесплатном тарифе можно добавить один такой коннектор.

</details>

Добавленный один раз на сайте, он работает и в приложениях Claude для телефона и компьютера. В **Claude Code**: `claude mcp add --transport http dhamma-gift https://api.dhamma.gift/mcp`

</TabItem>
<TabItem value="chatgpt" label="ChatGPT" attributes={{className: 'dg-app-chatgpt'}}>

1. Откройте [chatgpt.com](https://chatgpt.com) в браузере и войдите.
2. **Settings → Plugins** (или сразу [chatgpt.com/plugins](https://chatgpt.com/plugins)), затем **Browse directory**.
3. **Add** (вверху справа) → **Custom MCP server**. Name: **Dhamma.Gift**.
4. Connection: **Server URL**, адрес выше. Authentication: **No authentication**.
5. Подтвердите и добавьте.
6. Начните **новый чат** и выберите **Dhamma.Gift** в меню **+**.

</TabItem>
<TabItem value="gemini" label="Gemini" attributes={{className: 'dg-app-gemini'}}>

На **сайте Gemini** (gemini.google.com; в США, 18+, только на английском, личный аккаунт Google, включена история): **Settings → Connected Apps → Custom apps → Add a custom app**, введите адрес выше, **Next**. Подключённое там работает и в приложении Gemini на телефоне; чтобы Gemini точно его использовал, наберите `@` и выберите его. На компьютере также:

- **Gemini CLI:** `gemini mcp add --transport http dhamma-gift https://api.dhamma.gift/mcp`
- **Antigravity:** в файле `~/.gemini/config/mcp_config.json` внутри `"mcpServers"` добавьте
  `"dhamma-gift": { "serverUrl": "https://api.dhamma.gift/mcp" }`, затем закройте Antigravity и откройте снова.

</TabItem>
<TabItem value="grok" label="Grok" attributes={{className: 'dg-app-grok'}}>

1. Откройте [grok.com/connectors](https://grok.com/connectors) и войдите.
2. **New Connector → Custom**.
3. Адрес выше, без аутентификации. Сохраните.
4. Начните **новый чат** с включённым коннектором.

Для своих коннекторов может понадобиться платный тариф Grok.

</TabItem>
<TabItem value="other" label="Другие" attributes={{className: 'dg-app-other'}}>

Любое приложение, которое подключает удалённый MCP-сервер (Streamable HTTP): адрес выше, без аутентификации.
Cursor, Claude Code и другие: см. [MCP-сервер](/tech/mcp).

</TabItem>
</Tabs>

</div>

## 3. Спросите

Обычными словами, на любом языке. Например:

- *С помощью Dhamma.Gift: как сами сутты определяют dukkha? Процитируй пали со ссылками.*
- *С помощью Dhamma.Gift найди сравнение с черепахой и процитируй пали с русским переводом.*
- *С помощью Dhamma.Gift сравни издания SN 56.11: где они расходятся?*
</div>


Тексты ассистент берёт с Dhamma.Gift: пали (Махасангити и [ещё пять изданий](/compare)), переводы на многие языки, [поиск](/search-guide)
по словам, фразам и регулярным выражениям. Что он там умеет, по инструментам: [MCP-сервер](/tech/mcp).
Ассистент всё равно может прочитать текст неверно: сверяйте его слова со строками по ссылкам.
