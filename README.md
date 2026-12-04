# DC Heroes Chronicles: A Guide

Сайт-гид по хронологии персонажей DC Comics. Пользователь может искать героев, смотреть их хронологию по вселенным (New 52, Rebirth и т.д.) и отмечать прочитанные выпуски.

## 🚀 Демо

- **Видео-обзор сайта:** [![Демонстрация проекта](https://github.com/marbat16/dc-heroes-chronicles/blob/main/screenshots/video-preview.png)](https://rutube.ru/video/private/63691c75af6adb5524135b077ae659bd/?p=fJCkMOl4nU_4D8al5giK_A)
  
- **Репозиторий:** [github.com/marbat16/dc-heroes-chronicles](https://github.com/marbat16/dc-heroes-chronicles)

## ✨ Возможности

- **Поиск персонажей** — через API Comic Vine
- **Хронология выпусков** — с сортировкой по дате
- **Группировка по вселенным** — New 52, Rebirth, Classic и другие
- **Отметка "Прочитано"** — сохраняется в localStorage
- **Модальное окно** — с картинкой, именем и описанием персонажа
- **Пагинация** — подгрузка выпусков по 30 штук
- **Адаптивный дизайн** — тёмная тема в стиле DC

## 🛠 Технологии

- **React** — UI-библиотека
- **TypeScript** — типизация компонентов и данных API
- **React Router** — маршрутизация
- **Vite** — сборка
- **CSS Modules** — стилизация
- **Comic Vine API** — источник данных
- **Node.js + Express** — прокси-сервер для обхода CORS
- **Amvera** — хостинг (работает в России без VPN)

## 📦 Запуск локально

```bash
# Клонировать репозиторий
git clone https://github.com/marbat16/dc-heroes-chronicles.git

# Перейти в папку
cd dc-heroes-chronicles

# Установить зависимости
npm install

# Запустить dev-сервер
npm run dev
```

## 🔧 Сборка

```bash
npm run build
```

## 📝 Лицензия

Проект создан в учебных целях.

## 📸 Скриншоты

### Главная страница

![Главная страница](./screenshots/home.png)

### Страница персонажа с хронологией

![Страница персонажа](./screenshots/character.png)

### Модальное окно с описанием

![Модальное окно](./screenshots/modal.png)
