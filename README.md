# PlaywrightTS2026
Playwright Refresher project

```markdown
# Playwright TypeScript Automation Suite (POM)

End-to-end UI and data-table test automation suite built with **Playwright** and **TypeScript** using the **Page Object Model (POM)** pattern, reusable locator helpers, UI element assertions, and environment-based configuration.

## Key Highlights

* **Page Object Model (POM):** Separates page locators, actions, and assertions into clean, reusable page classes.
* **Locator & Interaction Patterns:** Covers text inputs, dropdowns, date fields, buttons/links, and scoped HTML tables.
* **UI & Data Assertions:** Validates visibility, values, selected options, date values, enabled/disabled states, table rows/cells, sorting, and row actions (`edit`, `delete`).
* **Environment Configuration (`.env`):** Uses `.env` and `.env.example` so base URLs and test settings stay outside source code.
* **Strict TypeScript Setup:** Configured with `strict`, `NodeNext`, `verbatimModuleSyntax`, and `@types/node`.

---
## Prerequisites

* **Node.js** 
* **npm**

---

## Getting Started

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Install Playwright browsers:**

   ```bash
   npx playwright install
   ```


## Running Tests

```bash
# Run all tests
npx playwright test

# Run tests in headed mode (can change the )
npx playwright test --headed

# Run a specific test file
npx playwright test tests/staticTables.spec.ts

# Open the HTML test report
npx playwright show-report
```

---

## Covered Locators, Assertions,iframes, hooks, alerts,upload/download & Table Scenarios

### Locators & UI Element Assertions
* **Locators & Scoped Elements:** Using role, label, test-ID, text, and CSS locators scoped to containers or page objects so tests stay stable and readable.
* **Text Fields:** Filling inputs (`fill()`), clearing values, and asserting values (`toHaveValue()`) or visible text (`toHaveText()` / `toContainText()`).
* **Dropdowns:** Selecting options (`selectOption()`) and asserting selected values, labels, or visible options.
* **Date Fields:** Setting date inputs or date-picker controls and asserting expected date values or formats.
* **Buttons & Links:** Clicking actions (`click()`), asserting enabled, disabled, or visible states (`toBeEnabled()`, `toBeDisabled()`, `toBeVisible()`), and verifying resulting UI or navigation changes.

### iframes, Hooks & Browser Alerts
* **iframes:** Switching into frame contexts (`frameLocator()`) to locate elements, interact with forms/controls inside embedded frames, and assert frame content.
* **Hooks:** Managing test setup and teardown with `test.beforeEach()`, `test.afterEach()`, `test.beforeAll()`, and `test.afterAll()` for clean page initialization, `.env` or test data setup, and cleanup.
* **Alerts & Dialogs:** Handling browser `dialog` events (`page.on('dialog', ...)`) to read alert/confirm/prompt messages and accept (`accept()`) or dismiss (`dismiss()`) them cleanly.

### File Upload & Download
* **File Uploads:** Attaching single or multiple files via `setInputFiles()` or file-chooser events (`waitForEvent('filechooser')`) and verifying uploaded filenames or UI confirmation.
* **File Downloads:** Triggering downloads, waiting on `waitForEvent('download')`, saving or inspecting downloaded files, and verifying expected filenames or contents.

### Table Properties & Actions
* **Scoped Table Locators:** Targeting specific tables (such as `#table1`), column headers (`thead`), and body rows (`tbody tr`).
* **Row Filtering & Lookup:** Filtering rows (`filter()`) by text or cell index to locate a target record and read matching column values.
* **Data Extraction:** Reading cell or column data via `allTextContents()` or `evaluateAll()` for structured assertions.
* **Sorting & Row Actions:** Clicking column headers to sort columns and triggering row-specific actions such as `edit` or `delete`.

---

## Branching & Workflow

* Active commits and test updates are pushed to `dev` (default branch).
* Changes are reviewed before merging into `main`.

```
