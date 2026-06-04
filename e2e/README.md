# Togetha – Playwright E2E Test Suite

## Structure

```
e2e/
├── tests/               # One spec file per product area (14 total)
│   ├── 01-auth.spec.js
│   ├── 02-onboarding.spec.js
│   ├── 03-dashboard.spec.js
│   ├── 04-properties.spec.js
│   ├── 05-leases.spec.js
│   ├── 06-tenants.spec.js
│   ├── 07-finance.spec.js
│   ├── 08-maintenance.spec.js
│   ├── 09-documents.spec.js
│   ├── 10-messaging.spec.js
│   ├── 11-compliance.spec.js
│   ├── 12-ai.spec.js
│   ├── 13-listings.spec.js
│   └── 14-settings.spec.js
├── pages/               # Page Object Model helpers
│   ├── AuthPage.js
│   ├── DashboardPage.js
│   ├── LeasePage.js
│   ├── MaintenancePage.js
│   └── PropertyPage.js
├── fixtures/
│   ├── global.setup.js  # Signs in once; saves auth.json for all other tests
│   ├── sample.pdf       # Minimal PDF for upload tests
│   └── sample-logo.png  # Minimal PNG for branding tests
├── helpers/
│   ├── api.js           # Direct API calls for test seeding/teardown
│   └── wait.js          # Toast / spinner / nav utilities
├── playwright.config.js
├── package.json
└── .env.test.example    # Copy to .env.test and fill in credentials
```

## Quick start

```bash
cd e2e
npm install
npx playwright install --with-deps chromium

cp .env.test.example .env.test
# Edit .env.test with real credentials

npm test                 # Run all tests headless
npm run test:headed      # Headed mode (watch the browser)
npm run test:ui          # Interactive Playwright UI
npm run test:report      # Open last HTML report
```

## Running a single area

```bash
npm run test:auth
npm run test:dashboard
npm run test:ai
# etc.
```

## Environment variables

| Variable | Purpose |
|---|---|
| `BASE_URL` | Frontend URL (default `http://localhost:5173`) |
| `TEST_USER_EMAIL` | Manager account email |
| `TEST_USER_PASSWORD` | Manager account password |
| `TEST_TENANT_EMAIL` | Tenant account email (for portal tests) |
| `TEST_TENANT_PASSWORD` | Tenant account password |
| `API_BASE_URL` | Backend API root (for seeding + KPI accuracy checks) |

## Conventions

- **Page Objects** live in `pages/` — one class per page/section.
- **Test data** is ephemeral: tests create what they need and clean up via API helpers where possible.
- **`data-testid` attributes** are expected on key elements. Where they don't exist yet, tests fall back to ARIA roles/labels — add `data-testid`s incrementally as you build.
- **Auth setup** runs once per test run (`global.setup.js`), then all spec files inherit the saved browser state.
- **Unauthenticated tests** (sign-up, tenant portal) explicitly clear storage state with `test.use({ storageState: { cookies: [], origins: [] } })`.
