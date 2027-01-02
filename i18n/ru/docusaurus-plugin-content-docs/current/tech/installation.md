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

## Свой сайт одной командой

- **Windows:** откройте PowerShell от имени администратора, выполните `wsl --install`, перезагрузите компьютер и откройте
  **Ubuntu** в меню «Пуск».
- **macOS, Linux:** откройте терминал.

Вставьте и нажмите Enter (нужны **git** и **curl**; на Ubuntu: `sudo apt update && sudo apt install git curl`):

```bash
git clone --depth 1 https://github.com/dhammagift/dg-node.git &&
  dg-node/scripts/start.sh
```

Затем откройте [http://localhost:3000](http://localhost:3000). При первом запуске всё ставится само: минута-две на быстром
интернете, загрузка около 650 МБ, на диске 2 ГБ. Поиск, ридер, все редакции и переводы, календарь Упосатхи и эта
документация работают на вашем компьютере.

| | |
|---|---|
| Запустить снова | `dg-node/scripts/start.sh` |
| Остановить | `Ctrl+C` |
| Другой порт | `PORT=3005 dg-node/scripts/start.sh` |
| Обновить | `cd dg-node && git pull && scripts/setup.sh` |
| Удалить | удалите папки `dg-node` и `dg-data` |

Что остаётся за dhamma.gift: [голос](/tts) и поиск по смыслу приходят с `api.dhamma.gift`, им нужен интернет, а для входа в
аккаунт нужны собственные ключи сайта.

## Свои переводы

Положите файлы в `dg-node/my-translations/` и запустите сайт снова. Они появятся в ридере, в списке переводов и в поиске
рядом с остальными; новый язык тоже подойдёт. Уберёте файл — при следующем запуске его не будет и на сайте.

Формат как у SuttaCentral (Bilara): один файл JSON на текст, имя — *текст*`_translation-`*язык*`-`*переводчик*`.json`,
например `dn22_translation-ru-anna.json`:

```json
{
  "dn22:1.1": "Так я слышал. ",
  "dn22:1.2": "Однажды Благословенный пребывал в стране Куру… "
}
```

- Номера строк те же, что у палийского текста на сайте. Непереведённую строку можно просто не писать.
- Имя переводчика: латинские буквы и цифры; такого имени у этого текста на сайте ещё не должно быть.
- Внутри могут быть папки. Другое место: `DG_MY_TRANSLATIONS=/путь/к/папке dg-node/scripts/start.sh`.
- Что не удалось взять и почему, написано при запуске.

## Что делает установка

`scripts/start.sh` в первый раз сам вызывает `scripts/setup.sh`. Вне двух папок ничего не меняется, `sudo` не нужен:

1. **Node.js.** Серверу нужен 22.5 или новее (`node:sqlite`). Если его на машине нет, официальная сборка кладётся в
   `dg-node/.node/`.
2. **Пакеты npm.**
3. **Старые файлы**, которые сайту ещё нужны (иконки, стили, скрипты), из
   [`dg-php`](https://github.com/dhammagift/dg-php) в `dg-data/` рядом с `dg-node`. `DATA_DIR=/другой/путь` положит их в другое место.
4. **`dg.db`**: тексты, переводы и поисковый индекс. Это та же сборка, на которой работает dhamma.gift, с проверкой
   контрольной суммы. Оборванная загрузка продолжается с того же места.
5. **Эта документация**: готовые страницы из ветки `dist` репозитория `dg-docs`, для `/docs`.

`scripts/setup.sh` можно запускать сколько угодно раз: что уже есть, остаётся, а база заменяется, если вышла новее.

На Debian и Ubuntu для редких видов письма (кроме деванагари, тайского и других распространённых) нужно
`sudo apt install python3-venv`.

### На сервере

```bash
cd dg-node && scripts/setup.sh
pm2 start scripts/start.sh --name dg && pm2 save
```

Одного процесса достаточно: поиск идёт в рабочих потоках, и тяжёлый запрос не задерживает остальные. Памяти хватит 2 ГБ.

## Поисковая база (`dg.db`)

Все тексты лежат в одном файле SQLite с полнотекстовым индексом, и сервер (`dg-fastify.js`) читает только его. Файл делает
программа: руками его не правят, следующая сборка его заменит. То, что пишут люди (имена переводчиков, режимы ридера),
лежит в `configs/`.

Собрать базу самостоятельно из исходных текстов, а не скачивать:

```bash
scripts/setup.sh --build
```

Скрипт дополнительно возьмёт `sc-data` SuttaCentral и `offline-data` проекта (ещё около 2 ГБ), работает шесть-семь минут и
проверяет результат через `node test-search-db.js`.

## Эта документация

Отдельный репозиторий, [`dg-docs`](https://github.com/dhammagift/dg-docs), собирается на двух языках:

```bash
git clone https://github.com/dhammagift/dg-docs.git && cd dg-docs
npm install
npm run build      # английская → build/
npm run build:ru   # русская → build-ru/
```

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
