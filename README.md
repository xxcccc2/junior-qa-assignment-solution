# Junior QA Test Assignment - Solution

## Структура

- `01-test-cases/` - тест-дизайн по оплате (кейсы, допущения, матрица покрытия, таблица решений, модель состояний).
- `02-playwright/` - автотест Playwright для проверки заголовка `https://playwright.dev/` в 2 браузерах(Chrome,Firefox).
- `03-probability/` - решение задачи по теории вероятности.

## Что покрыл

1. Тест-кейсы в формате: ID, Название, Предусловия, Шаги, Ожидаемый результат.
2. Позитивные, негативные, граничные, валидационные и интеграционные сценарии.
3. Playwright тест с запуском в `chromium` и `firefox`.
4. Математическое решение с объяснением и финальным ответом.
5. Отчет о фактическом запуске браузерного теста: `02-playwright/test-execution-report.md`.

### Playwright

```bash
cd 02-playwright
npm install
npx playwright install chromium firefox
npm run test:2browsers
```
