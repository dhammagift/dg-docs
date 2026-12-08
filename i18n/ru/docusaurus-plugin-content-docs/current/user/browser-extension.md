---
title: "Браузерное расширение: словарь пали на любом сайте"
description: "Выделите или кликните слово на любом сайте, чтобы увидеть его в словаре пали по Суттам и Винае: определение из самих Сутт и Винаи, затем DPD, PTS и санскритские словари. И поиск по суттам."
slug: /browser-extension
sidebar_position: 15
---

import ExtensionMock from '@site/src/components/ExtensionMock';

# Браузерное расширение

Поиск по суттам и всплывающий словарь Dict.Dhamma.Gift — словарь по Суттам и
Винае, а рядом DPD, PTS, Gandhari, санскритские словари и другие — на любом
сайте: выделите слово
или фразу (или просто кликните по слову), и расширение покажет словарную
статью на месте, без перехода на другой сайт.

<div style={{display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center', margin: '1rem 0'}}>
  <a href="https://chromewebstore.google.com/detail/dhammagift-search-and-wor/dnnogjdcmhbiobpnkhdbfnfjnjlikabd"><img src="/assets/img/buttons/chrome-cta.png" alt="Chrome Web Store" style={{maxWidth: '170px'}} /></a>
  <a href="https://addons.mozilla.org/en-US/firefox/addon/dhamma-gift/"><img src="/assets/img/buttons/firefox-cta.png" alt="Firefox Add-ons" style={{maxWidth: '170px'}} /></a>
  <a href="https://microsoftedge.microsoft.com/addons/detail/dhammagift-search-and-wo/aokegkhdaijkikbdocanadeghllhfmhj"><img src="/assets/img/buttons/edge-cta.png" alt="Microsoft Edge Add-ons" style={{maxWidth: '170px'}} /></a>
  <a href="https://chromewebstore.google.com/detail/dhammagift-search-and-wor/dnnogjdcmhbiobpnkhdbfnfjnjlikabd"><img src="/assets/img/buttons/opera-cta.png" alt="Opera: установка из Chrome Web Store" style={{maxWidth: '170px'}} /></a>
  <a href="https://apps.apple.com/app/dict-dhamma-gift-extension/id6814202865"><img src="/assets/img/buttons/appstore-cta.png" alt="Safari на macOS: Mac App Store" style={{maxWidth: '170px'}} /></a>
</div>

Отдельной страницы в каталоге Opera нет: в Opera расширение ставится из
Chrome Web Store (кнопка Opera выше ведёт туда).

Safari на macOS: **Dict.Dhamma.Gift Extension** в Mac App Store (кнопка App Store выше); там статья открывается
во всплывающем окне или в новом окне.

Скрипт для Tampermonkey, для других браузеров: [инструкция по установке](https://github.com/dhammagift/dictPlugin/blob/main/ExtentionMethod.md).
Плагин всплывающего словаря можно встроить на любой сайт — [описание здесь](https://github.com/dhammagift/dictPlugin?tab=readme-ov-file#dictplugin).

В настройках расширения выбирается, где открывать результат: Side Panel
(боковая панель, по умолчанию; в Firefox по умолчанию Popup, а Side Panel,
пока боковая панель закрыта, открывается окном), New Window, Popup, Dharmamitra
(New Window), GoldenDict-NG, MDict (macOS) или свой адрес (Custom URL,
только https). Там
же задаётся язык по умолчанию: English или Русский.

Правый клик по выделенной фразе — поиск по текстам Dhamma.gift или полный
грамматический разбор через DharmaMitra. Правый клик по значку расширения на
панели браузера открывает быстрые ссылки на Dhamma.gift, Dict.Dhamma.Gift,
Aksharamukha и DharmaMitra. Включается и выключается кликом по значку или
сочетанием `Alt+Shift+X` (на Mac — `Option+Shift+X`). Чтобы найти
выделенное слово, нажмите `Alt+Shift+Z` или быстро скопируйте его дважды:
`Ctrl+C+C` (на Mac — `⌘C C`); двойное копирование отключается галочкой в
настройках. В Firefox `Ctrl+Shift+Y` (`Cmd+Shift+Y` на Mac) открывает
боковую панель. Сочетания можно поменять в настройках браузера (туда ведёт
**Change shortcuts** в настройках расширения).

В Firefox Add-ons пока прежняя версия 0.6.1. Там по умолчанию Side Panel,
включение — `Ctrl+Shift+X`, в списке есть ещё Compact и DictTango App, а
`Alt+Shift+Z` и `Ctrl+C+C` нет.

<ExtensionMock />

:::note[Мокап вместо скриншота]
Попап выше — не настоящий скриншот расширения (расширение нельзя встроить
как `<iframe>`, как остальные примеры в этом разделе документации), а
мокап, собранный из реальных цветов и вида интерфейса самого расширения
(`dictPlugin/.../content.js`: фон `#E1EBED`/`#07021D`, `border-radius:
8px`, красная кнопка закрытия `rgba(206,5,32,...)`). Настоящий скриншот
можно добавить взамен в любой момент.
:::
