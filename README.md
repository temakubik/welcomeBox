# Welcome Box

Лендинг для регистрации Welcome Box + внутренняя CRM для заявок.

## Быстрый старт

```bash
npm install
npm run dev
```

Открыть: `http://localhost:3000`

## База данных (SQLite)

По умолчанию база хранится в `data/welcome-box.db`.
Можно переопределить путь через `.env.local`:

```bash
DATABASE_PATH="/absolute/path/to/welcome-box.db"
```

Таблица `leads` создается автоматически при первом обращении.

## Страницы

- Лендинг: `/`
- CRM: `/admin`

## Примечания

- Отправка формы идет через API route `POST /api/leads`.
- CRM читает данные напрямую из SQLite (server-side).
