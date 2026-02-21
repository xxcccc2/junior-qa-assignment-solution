const { chromium, firefox } = require('playwright');

const TARGET_URL = 'https://playwright.dev/';
const EXPECTED_TITLE = /Playwright/;

const browserMatrix = [
  { name: 'chromium', engine: chromium },
  { name: 'firefox', engine: firefox },
];

async function checkTitle(browserName, engine) {
  let browser;
  try {
    browser = await engine.launch({ headless: true });
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto(TARGET_URL, { waitUntil: 'domcontentloaded', timeout: 45_000 });
    const actualTitle = await page.title();
    const passed = EXPECTED_TITLE.test(actualTitle);

    return {
      browser: browserName,
      passed,
      actualTitle,
      error: passed ? null : `Title does not match ${EXPECTED_TITLE}`,
    };
  } catch (error) {
    return {
      browser: browserName,
      passed: false,
      actualTitle: null,
      error: error instanceof Error ? error.message : String(error),
    };
  } finally {
    if (browser) {
      await browser.close();
    }
  }
}

async function main() {
  console.log(`Target URL: ${TARGET_URL}`);
  console.log(`Expected title pattern: ${EXPECTED_TITLE}`);

  const results = [];
  for (const item of browserMatrix) {
    const result = await checkTitle(item.name, item.engine);
    results.push(result);
  }

  console.log('');
  console.log('Execution results:');
  for (const result of results) {
    if (result.passed) {
      console.log(`- [PASS] ${result.browser}: "${result.actualTitle}"`);
    } else {
      console.log(`- [FAIL] ${result.browser}: ${result.error}`);
    }
  }

  const failed = results.filter((x) => !x.passed);
  if (failed.length > 0) {
    process.exitCode = 1;
  }
}

main();
