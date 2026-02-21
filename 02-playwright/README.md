# Playwright Task (Title Check)

## Цель

Проверить, что `https://playwright.dev/` открывается и заголовок страницы соответствует ожидаемому значению.

## Ожидаемое значение

- Используется проверка: заголовок содержит `Playwright`.

## Браузеры запуска

- `chromium`
- `firefox`

## Запуск

```bash
npm install
npx playwright install chromium firefox
npm run test:2browsers
```

## Артефакты

- Тестовый скрипт: `scripts/title-check.js`
- Лог запуска (опционально): `test-run.log`

## Пример ожидаемого вывода

```text
Target URL: https://playwright.dev/
Expected title pattern: /Playwright/

Execution results:
- [PASS] chromium: "...Playwright..."
- [PASS] firefox: "...Playwright..."
```
