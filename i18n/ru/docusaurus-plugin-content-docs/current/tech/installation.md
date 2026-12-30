---
title: "Установка и запуск"
description: "Свой Dhamma.Gift: открытые репозитории и как установить сайт, поисковый сервер и приложения."
slug: /installation
sidebar_position: 1
---

# Установка и запуск

Экосистема Dhamma.gift — это несколько независимых git-репозиториев,
которые вместе образуют один продукт:

| Репозиторий | Что это |
|---|---|
| [`dg-node`](https://github.com/dhammagift/dg-node) | Основной сайт (Fastify): [поиск](/search-guide), [ридер](/read), API сайта и [MCP-сервер](./mcp.md) |
| [`dg-docs`](https://github.com/dhammagift/dg-docs) | Этот портал документации (Docusaurus, EN и RU) |
| [`dg-apps`](https://github.com/dhammagift/dg-apps) | Приложения: [Dhamma.Gift](/dhamma-gift-app), [Упосатха](/uposatha) и [Словарь](/dictionary) (Capacitor, Android и iOS). Приложение DG собирает свой UI из чекаута `dg-node`, руками ничего не копируется |
| [`pali-tts`](https://github.com/dhammagift/pali-tts) | Сервис [голоса](/tts) за `api.dhamma.gift/api/tts` и правила произношения пали |
| [`dg-php`](https://github.com/dhammagift/dg-php) (прежнее имя `dg`) | Легаси PHP-сайт — источник ассетов (`assets/`), 4nt, TTS-плеера (`read/`) и старых страниц (`config/`, `login/`, `memo/`), на которые `dg-node` ссылается симлинками |
| [`offline-data`](https://github.com/dhammagift/offline-data) | Собственные переводы проекта (лучший ru/en перевод, второе мнение, AI-перевод) |
| [`suttacentral/sc-data`](https://github.com/suttacentral/sc-data) | Внешний репозиторий SuttaCentral — пали-тексты и переводы в формате Bilara (не наш, публичный) |
| [`dgift_bot`](https://github.com/dhammagift/dgift_bot) | Telegram-бот (Python) |
| [`dictPlugin`](https://github.com/dhammagift/dictPlugin) | [Браузерное расширение](/browser-extension) (Chrome/Firefox/Safari) + userscript |

Только сам сайт (`dg-node`) можно поднять полностью автоматически одним
скриптом — остальное (легаси-репо, тексты) он использует как внешние
данные, подключаемые симлинками (см. `CLAUDE.md` → "Прод: пути и
symlinks"), а не как npm-зависимости.

## Сайт (`dg-node`) — с нуля до работающего сервера

Требуется **Node.js 22.5 или новее**, **npm** и
**git**. Ограничение по версии не пожелание: сервер читает поисковую базу
через `node:sqlite`, а он появился только в 22.5. `setup.sh` проверяет это
первым делом и останавливается с внятным сообщением, а не даёт упасть позже.

```bash
git clone https://github.com/dhammagift/dg-node.git
cd dg-node
./scripts/setup.sh     # несколько минут, в основном клонирование текстов
./scripts/start.sh     # → http://localhost:3000
```

Это всё. `setup.sh` за один проход делает:

1. Разреженно клонирует три внешних репозитория рядом с `dg-node` — по
   умолчанию в `../dg-data/`:
   - `suttacentral/sc-data` (`sc_bilara_data/`, `structure/`) — палийские тексты
   - `dhammagift/offline-data` (`dhammagift/`) — переводы проекта
   - `dhammagift/dg` (`assets/`, `4nt/`, `config/`, `login/`, `memo/`,
     `read/`) — легаси-ассеты
2. Пересоздаёт симлинки `siteroot/{assets,4nt,config,login,memo,read}` и
   `siteroot/data/{suttacentral.net,dhammagift}` на свежие клоны (то же
   самое делает CI, только без `sudo` и системных путей — эта версия
   рассчитана на обычную машину разработчика).
3. `npm install` в корне `dg-node`.
4. Клонирует собранный портал документации (ветку `dist`
   [`dg-docs`](https://github.com/dhammagift/dg-docs)) в `dg-docs/`, так что
   `/docs` сразу работает.
5. `npm run build-search-db` — **`dg.db`, корпус SQLite/FTS5, который
   читает продакшен-сервер.** Около 1 ГБ и минута-две; это самый долгий
   шаг.
6. `node test-search-db.js` — проверяет собранную базу на вменяемость ещё
   до первого запуска сервера.

Запускать повторно безопасно: уже склонированные репозитории не трогаются
(если не передан `--force`), симлинки просто пересоздаются, базы
пересобираются с нуля.

`DATA_DIR=/другой/путь ./scripts/setup.sh` — если не хочется клонировать
рядом с `dg-node`.

Проверить, что работает:

```
http://localhost:3000/search?q=kacchapa&scope=dhamma&langs=ru,en
http://localhost:3000/dn22:1.1
```

### Какой сервер запущен

`dg-fastify.js` — прод, крутится под pm2 как `dg-prod`.

| | Движок | Запуск | Порт по умолчанию |
|---|---|---|---|
| `dg-fastify.js` | Fastify, SQLite FTS5 (`dg.db`) | `./scripts/start.sh`, `npm start` или `npm run start:fastify` | 3000 |
| `unused/dg-light.js` | Express, ищет вызовом `grep` — **legacy, в проде не используется** | `npm run start:express` | 3001 |

`scripts/start.sh` поднимает первый — именно он работает в продакшене.
`dg-light.js` оставлен только для истории — его никто не require()'ит и он
больше не синхронизируется с клиентом.

Портал документации (то, что вы сейчас читаете) — отдельный репозиторий,
[`dg-docs`](https://github.com/dhammagift/dg-docs), он собирается в двух локалях:

```bash
git clone https://github.com/dhammagift/dg-docs.git && cd dg-docs
npm install
npm run build      # английская версия → build/
npm run build:ru   # русская версия → build-ru/
```

`dg-node/dg-docs/` — клон ветки `dist` этого репозитория (готовые
страницы, их публикует CI), он в `.gitignore`. `setup.sh` клонирует его сам,
а серверы обновляют его из `dist` (тестовый может следовать `dist-preview`).

## Поисковая база (`dg.db`) и сервер на Fastify

Fastify-сервер появился потому, что медленным местом был не
`grep`: полный `/search?q=dukkha` занимал около 42 секунд, из которых на сам
`grep` уходило полсекунды — остальное съедало перечитывание тысяч JSON-файлов,
чтобы набрать для находок цитаты, переводы и заголовки. Перенос всего корпуса
в SQLite превратил это обогащение из обхода файловой системы в индексную
выборку, и тот же запрос теперь отвечает примерно за две секунды.

### Сборка

```bash
npm run build-search-db     # → dg.db, около 1 ГБ, ~85 секунд
```

Скрипт читает корпус напрямую — те же деревья, которые подключает
`scripts/setup.sh`, — и всё нужное выводит сам.

`dg.db` — генерируемый файл, он в `.gitignore`. Править его руками нельзя:
следующая сборка перезапишет файл целиком. Всё, что пишет человек — подписи
переводчиков, режимы ридера, приоритет переводчиков — живёт в `configs/`.

Проверить свежесобранную базу:

```bash
node test-search-db.js
```

Проверяются инварианты, которые молча сломала бы регрессия сборки: что корпус
на месте, что индекс ищет подстроку, а не префикс, что сворачиваются
диакритика и `ё`/`е`, что скрытые переводы в индекс не попали, что ни один
сегмент не сохранён дважды и что поисковые запросы идут по индексам, а не
сканированием.

### Версия Node

Сервер читает базу через **`node:sqlite` — он встроен в Node начиная с
22.5**, никакого `better-sqlite3` или другого нативного модуля собирать не
нужно. Из-за этого версия Node становится жёстким требованием, а не
пожеланием: на более старой `require('node:sqlite')` бросает
`ERR_UNKNOWN_BUILTIN_MODULE`, и сервер не стартует.

### Запуск

```bash
npm run start:fastify             # порт 3000
PORT=3005 npm run start:fastify   # или любой другой
```

### Под PM2

```bash
pm2 start dg-fastify.js --name dg-prod
pm2 save
```

Хватает одного процесса (fork-режим PM2), так работает и dhamma.gift: `node:sqlite`
синхронный, поэтому поиск идёт в рабочих потоках — два на первую страницу результатов, два на
остальное, — и тяжёлый поиск (`ana`, ~3000 текстов) больше не задерживает чужие запросы. Если
поток упал, поиск выполняется в основном процессе.

## Telegram-бот (`dgift_bot`)

Требуется: Python 3.9+ и Node.js с checkout `dg-node` для дней упосатхи.

```bash
git clone https://github.com/dhammagift/dgift_bot.git
cd dgift_bot
./setup.sh
```

Скрипт создаёт venv (`telegram/`), ставит зависимости
(`python-telegram-bot>=20`, `watchdog`) и заготавливает два конфига —
`config.dgift_bot.json` и `config.dhammagift_bot.json` (это один и тот же
код, две учётные записи бота под разными именами — см.
[страницу Telegram-бота](/telegram-bot)). В каждый нужно вписать настоящий
`TOKEN`. Дальше:

```bash
telegram/bin/python main.py config.dgift_bot.json
```

Для прод-варианта (systemd-сервисы, автозапуск обоих ботов) — готовый
`install_sysctl_bots.sh` в том же репозитории.

Краткие значения в ответах бота берутся из словарных файлов `dg-node`
(`public/overrides/js/standalone-dpd/`). `dpdmini.py` один раз превращает их в
`dpd_mini.sqlite` рядом с ботом (около 30 МБ, в git не лежит, собирается при
первом запросе) и раз в месяц проверяет, не новее ли файлы, пересобирая базу в
фоне. Путь к `dg-node` задан в начале `dpdmini.py`, в `upo.js` и в `main.py` (`UPO_CORE`).

Автодополнение слов и уведомления `watcher.py` рассчитаны на соседний
запущенный `dg-node` (читают `assets/texts/...`) — при их отсутствии бот
не падает, просто эти функции молча отключаются.

## Браузерное расширение (`dictPlugin`)

Сборки для Chrome, Firefox и Safari уже лежат готовыми папками в
репозитории (`browser-extention/dictLookup-extention-*-{chrome,firefox,safari}/`)
— для Chrome/Firefox сборочный шаг не нужен. Для локальной проверки:
`chrome://extensions` → «Режим разработчика» → «Загрузить распакованное
расширение» → выбрать нужную папку. Safari-сборку сначала нужно
сконвертировать в Xcode-проект — см. `.github/workflows/safari-macos.yml`
в этом репозитории.

## См. также

Справочник по всем эндпоинтам сайта: [Swagger/OpenAPI](https://dhamma.gift/api-docs/).
