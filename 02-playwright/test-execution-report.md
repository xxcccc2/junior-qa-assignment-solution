# Test Execution Report

## Test case

- Open `https://playwright.dev/`
- Validate that page title matches expected value (`/Playwright/`)

## Environment

- Tool: Playwright (Node.js script)
- Browsers: Chromium, Firefox
- Mode: headless

## Steps performed

1. Installed dependencies: `npm install`
2. Installed browsers: `npx playwright install chromium firefox`
3. Executed test: `npm run test:2browsers`

## Expected

- Script finishes with exit code `0`
- Both browsers report `PASS`

## Actual

- Chromium: PASS
- Firefox: PASS
- Actual title in both browsers:
  - `Fast and reliable end-to-end testing for modern web apps | Playwright`

## Result

PASS

## Notes

- Full console output is saved in `test-run.log`.
