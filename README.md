# EnrichMinion QA Assignment - Formal Submission Package

## Summary
This package contains formal QA deliverables for the EnrichMinion web application (https://enrichminion.vercel.app). It is prepared for submission to hiring/recruitment evaluation.

## Contents
- ui_test_cases.xlsx
- api_test_cases.xlsx
- bug_report.md
- automation/playwright (Playwright ESM JavaScript tests)
- automation/postman (Postman collection with placeholder endpoints)

## Notes
- Replace placeholder endpoints in Postman collection and API sheet with actual endpoints captured via browser DevTools Network tab.
- Use dedicated test accounts for automation runs; do not run destructive tests against production without permission.

## How to run Playwright
1. Install Node.js (>=16) and npm.
2. `npm init -y`
3. `npm i -D @playwright/test`
4. `npx playwright install --with-deps`
5. From repo root: `npx playwright test automation/playwright/tests`

## How to run Postman
1. Import automation/postman/EnrichMinion_API_Tests.postman_collection.json
2. Create environment variables: base_url, token
3. Run collection in Collection Runner or Newman

Prepared for submission.
