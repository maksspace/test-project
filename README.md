# Test TypeScript Project

Small TypeScript project intended for testing code review bots.

## Quick start

```bash
npm install
npm test
npm run build
npm run dev
```

## Project structure

- `src/orderService.ts`: Business logic with order summarization helpers.
- `src/reviewFixture.ts`: Intentionally imperfect code for review-bot findings.
- `tests/orderService.test.ts`: Basic unit tests with Vitest.

## Scripts

- `npm run dev`: Run the project directly from TypeScript sources.
- `npm run test`: Run tests once.
- `npm run test:watch`: Run tests in watch mode.
- `npm run build`: Compile TypeScript into `dist/`.
- `npm start`: Run compiled output from `dist/`.
