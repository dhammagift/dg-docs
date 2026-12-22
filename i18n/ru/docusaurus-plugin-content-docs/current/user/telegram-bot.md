---
title: "Telegram-бот"
description: "@Dhammagift_bot: поиск и чтение сутт в инлайне любого чата или в чате бота, и дни упосатхи для вашего города."
slug: /telegram-bot
sidebar_position: 16
---

import SiteLink from '@site/src/components/SiteLink';

import InlineSutta from '@site/static/img/telegram/inline-sutta.png';
import MessageSutta from '@site/static/img/telegram/message-sutta.png';
import InlineUposatha from '@site/static/img/telegram/inline-uposatha.png';
import MessageUposatha from '@site/static/img/telegram/message-uposatha.png';
import InlineMeaning from '@site/static/img/telegram/inline-meaning.webp';

# Telegram-бот

<div style={{textAlign: 'center', margin: '1em 0'}}>
  <a href="https://t.me/dgift_bot"><img src="/assets/img/buttons/telegram-cta.png" alt="Открыть @dgift_bot в Telegram" style={{maxWidth: '220px'}} /></a>
</div>

Это один и тот же бот под двумя именами — [@Dhammagift_bot](https://t.me/dhammagift_bot)
и его короткая форма [@Dgift_bot](https://t.me/dgift_bot) — функциональность
одинаковая. Работает он двумя способами: **в инлайне**, прямо в поле ввода любого
чата или группы, и **в своём чате**, где работает то же самое, плюс команды и
настройки.

## Инлайн

Наберите `@dgift_bot` в поле ввода любого чата, а дальше слово на пали
(`kacchapa`), номер текста (`mn10`, `sn56.11`) или транслитерацию Вельтхуиса
(`.t .d .n ~n aa ii uu` → `ṭ ḍ ṇ ñ ā ī ū`, поэтому `satipa.t.thaana` работает так
же, как `satipaṭṭhāna`). Telegram отвечает:

- `✏️ Отправить: <текст>` — основной результат: этот текст со ссылками на сайт и
  [словарь](/dictionary);
- слова из словаря, похожие на набранное, — выберите нужное, и в сообщении будет
  правильное написание с диакритикой.

<img src={InlineSutta} alt="@dgift_bot sn56.11 в поле ввода: Отправить: sn56.11, sn56.11 Dhammacakkappavattanasutta, sn56.111-113 Devamanussanirayādisutta" style={{maxWidth: '100%', borderRadius: 10}} />

<p style={{fontSize: '0.85em', opacity: 0.75, marginTop: '0.3em'}}>В рамке — то, что набрано в поле ввода <b>любого чата или группы</b>, а не в чате с ботом.</p>

Если слово есть во встроенном мини-словаре (пали–английском, для русского
интерфейса — с русским переводом), его краткое значение показывается в списке
под словом и в отправленном сообщении — между словом и ссылками:

> **kacchapa** — *муж.* черепаха; досл. болотный житель


<img src={InlineMeaning} alt="@dgift_bot adhiccasamuppann в поле ввода: в списке adhiccasamuppannā с его значением, выше — отправленное сообщение со значением между словом и ссылками" style={{maxWidth: '100%', borderRadius: 10}} />

Форма сводится к словарному слову (`kacchapā` → **kacchapa**), показываются до
четырёх слов, а если есть ещё — `…` (список не исчерпывающий); часть речи
выделена курсивом, а если русского перевода слова нет, показывается английский.
Машинные русские переводы помечены `[пер. ИИ]`.

Над списком есть кнопка — `🔎 Открыть Dhamma.gift Ru: sn56.11` — она открывает
Dhamma.gift мини-приложением с уже выполненным поиском.

## Поиск и чтение

Выбранный результат уходит в чат сообщением бота: текст, ссылки и кнопки под
сообщением.

<img src={MessageSutta} alt="Отправленное сообщение: sn56.11 со ссылками Dhamma.gift и Словарь и кнопками Язык Ru/En, Словарь, Сравнить 6 редакций Пали, Читать на Dhamma.gift Ru" style={{maxWidth: '100%', borderRadius: 10}} />

- `🔎 Dhamma.gift` в сообщении и кнопка `Читать на 🔎 Dhamma.gift Ru` ведут
  в одно место: номер текста (`sn56.11`) открывает сам текст в [ридере](/read),
  слово — [поиск](/search-guide) сайта;
- `📜 Сравнить 6 редакций Пали` — только для номера текста: текст во всех
  шести изданиях пали рядом с переводами ([режим сравнения](/compare) на сайте);
- `📘 Словарь` — слово в словарях (`dict.dhamma.gift`); краткое значение из
  мини-словаря уже есть в сообщении, над ссылками.

Лишнее слово ссылку не ломает: `mn10 metta` всё равно открывает `mn10`.

Те же поиск и чтение — мини-приложения из `/extra`:
[поиск](https://t.me/dhammagift_bot/find),
[чтение](https://t.me/dhammagift_bot/read),
[словарь](https://t.me/dhammagift_bot/dict) и
[Memo](https://t.me/dhammagift_bot/memo).

## Дни Упосатхи

`/uposatha` в чате с ботом или `@dgift_bot упосатха` в любом чате — ближайшие
30 дней так, как их считают сутты: 8-й, 14-й и 15-й лунный день каждой половины
месяца, шесть дней в месяц. Без города это список для Бодхгаи — с настоящими
временами заката, рассвета и полудня в Бодхгае.

`@dgift_bot упосатха Алматы` (или `/uposatha Алматы`) — те же дни, но с
настоящими временами Солнца для города: когда день начинается (закат), рассвет,
полдень и когда заканчивается (следующий закат). Команда `/uposatha <город>` в
чате с ботом ещё и запоминает город, поэтому `/uposatha` без города продолжает
показывать его; `/uposatha reset` — забыть. Инлайн-запрос город не запоминает.

Пустой инлайн-запрос — `@dgift_bot` и пробел — показывает список Упосатхи для
сохранённого города, а если его нет — для Бодхгаи.

<img src={InlineUposatha} alt="@dgift_bot uposatha bodh gaya в поле ввода: Uposatha days, next 30 days — Bodh Gaya, Bihar, India" style={{maxWidth: '100%', borderRadius: 10}} />

<p style={{fontSize: '0.85em', opacity: 0.75, marginTop: '0.3em'}}>В рамке — то, что набрано в поле ввода <b>любого чата или группы</b>, а не в чате с ботом.</p>

Даты одинаковы для всех — луна одна, — а местными остаются только времена
Солнца. Список заканчивается строкой `Время: начало · рассвет · полдень ·
конец`, а под сообщением две кнопки: переключатель Ru/En и ссылка на полный
календарь [dhamma.gift/uposatha-calendar](https://dhamma.gift/uposatha-calendar?lang=ru).

<img src={MessageUposatha} alt="Отправленное сообщение: Uposatha by the suttas for the next 30 days (Bodh Gaya, Bihar, India) с шестью днями и временами, строка Times: begin · dawn · noon · end и кнопки Lang En/Ru и Uposatha calendar" style={{maxWidth: '100%', borderRadius: 10}} />

Как читать эти дни — на странице [Дни упосатхи](/uposatha). Тот же календарь есть приложением с виджетами,
*Uposatha by the Suttas*: [App Store](https://apps.apple.com/app/uposatha-by-the-suttas/id6816601259) · <SiteLink to="/apps?app=uposatha">Google Play</SiteLink> · [Microsoft Store](https://apps.microsoft.com/detail/9NMD1L6H52ZN).

## В своём чате с ботом

Поиск и чтение работают и здесь — только без `@dgift_bot`: пришлите слово
(`saariputta`) или номер текста (`mn10`), и получите то же сообщение с теми же
ссылками и кнопками. Дни Упосатхи — командой `/uposatha`: просто `упосатха`
бот ищет как слово. Сверх этого у бота есть команды и настройки.

| Команда | Что делает |
| --- | --- |
| `/start` | приветствие с кнопкой, которая переключает язык интерфейса |
| `/language` | выбор языка интерфейса (English / Русский) |
| `/extra` | ссылки на мини-приложения: поиск, чтение, словарь и кнопка 🛞 [Memo](/memo) (в чате с ботом) |
| `/docs` | ссылка на эту документацию |
| `/uposatha` | дни Упосатхи на ближайшие 30 дней |

### Настройки

- **Язык** — выбирается командой `/language` (две кнопки, текущий отмечен галочкой); переключить его можно кнопкой
  `English` / `Русский` под приветствием `/start` и кнопкой `Язык Ru/En` / `Lang En/Ru`
  под сообщением с поиском.
  Выбор запоминается и влияет на ссылки: русский интерфейс ведёт на
  `dhamma.gift/<запрос>?lang=ru` и `dict.dhamma.gift/ru/<запрос>`.
- **Город для списка Упосатхи** — `/uposatha <город>` запоминает его,
  `/uposatha reset` забывает, а пустая `/uposatha` продолжает его показывать.
- **Кнопка меню** рядом с полем ввода (`DG ru` / `DG en`) — открывает
  dhamma.gift мини-приложением на выбранном языке.
