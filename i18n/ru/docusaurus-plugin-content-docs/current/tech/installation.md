---
title: "Установка"
description: "Dhamma.Gift на своём компьютере одной командой и как добавить свои переводы."
slug: /installation
sidebar_position: 1
---

# Установка

Dhamma.Gift на своём компьютере: поиск, ридер, все редакции и переводы, календарь Упосатхи.

## 1. Установить

- **Windows:** откройте PowerShell от имени администратора, выполните `wsl --install`, перезагрузите компьютер и откройте
  **Ubuntu** в меню «Пуск».
- **macOS, Linux:** откройте терминал.

Вставьте и нажмите Enter:

```bash
git clone --depth 1 https://github.com/dhammagift/dg-node.git &&
  dg-node/scripts/start.sh
```

Всё установится само: загрузка около 650 МБ, на диске 2 ГБ. Потом откройте
[http://localhost:3000](http://localhost:3000), окно терминала не закрывайте.

Если нет `git` или `curl`, на Ubuntu: `sudo apt update && sudo apt install git curl`.

## 2. Пользоваться

| | |
|---|---|
| Запустить | `~/dg-node/scripts/start.sh` |
| Остановить | `Ctrl+C` |
| Другой порт | `PORT=3005 ~/dg-node/scripts/start.sh` |
| Обновить | `cd ~/dg-node && git pull && scripts/setup.sh` |
| Удалить | удалите папки `dg-node` и `dg-data` |

[Голосу](/tts) и поиску по смыслу нужен интернет. Вход в аккаунт работает только на dhamma.gift.

## 3. Свои переводы

1. Положите файлы в `dg-node/my-translations/`.
2. Запустите сайт снова.

Они появятся в ридере, в списке переводов и в поиске. Уберёте файл и запустите снова — его не станет.

Формат как у SuttaCentral (Bilara), один файл на текст. В имени — текст, язык и переводчик, например
`dn22_translation-ru-anna.json`:

```json
{
  "dn22:1.1": "Так я слышал. ",
  "dn22:1.2": "Однажды Благословенный пребывал в стране Куру… "
}
```

- Номера строк те же, что в палийском тексте. Строки без перевода можно не писать.
- Имя переводчика: только латинские буквы и цифры, и такого у этого текста ещё не должно быть.
- Язык любой.
- Если файл не взят, причина написана при запуске.
- Другая папка: `DG_MY_TRANSLATIONS=/путь/к/папке ~/dg-node/scripts/start.sh`.

## На сервере

```bash
cd ~/dg-node && scripts/setup.sh
pm2 start scripts/start.sh --name dg && pm2 save
```

Памяти хватит 2 ГБ.

## Разработчикам

| Репозиторий | Что это |
|---|---|
| [`dg-node`](https://github.com/dhammagift/dg-node) | Сайт: поиск, ридер, API, [MCP-сервер](./mcp.md) |
| [`dg-apps`](https://github.com/dhammagift/dg-apps) | Приложения для Android и iOS |
| [`dg-docs`](https://github.com/dhammagift/dg-docs) | Эта документация |
| [`offline-data`](https://github.com/dhammagift/offline-data) | Переводы проекта |
| [`dictPlugin`](https://github.com/dhammagift/dictPlugin) | [Браузерное расширение](/browser-extension) |
| [`dgift_bot`](https://github.com/dhammagift/dgift_bot) | [Telegram-бот](/telegram-bot) |
| [`pali-tts`](https://github.com/dhammagift/pali-tts) | Сервис [голоса](/tts) |
| [`dg-php`](https://github.com/dhammagift/dg-php) | Старый сайт, часть его файлов ещё используется |

**База из исходных текстов** вместо готовой (ещё 2 ГБ, 6–7 минут):

```bash
scripts/setup.sh --build
```

**Эта документация:**

```bash
git clone https://github.com/dhammagift/dg-docs.git && cd dg-docs
npm install
npm run build      # английская → build/
npm run build:ru   # русская → build-ru/
```

**Telegram-бот** (Python 3.9+, Node.js и папка `dg-node`). После `setup.sh` впишите `TOKEN` бота в `config.dgift_bot.json`:

```bash
git clone https://github.com/dhammagift/dgift_bot.git && cd dgift_bot
./setup.sh
telegram/bin/python main.py config.dgift_bot.json
```

**Браузерное расширение:** `chrome://extensions` → «Режим разработчика» → «Загрузить распакованное расширение» → папка из
`browser-extention/` в репозитории.

**API сайта:** [Swagger/OpenAPI](https://dhamma.gift/api-docs/).
