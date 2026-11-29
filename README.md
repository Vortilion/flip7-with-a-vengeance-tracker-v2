# Flip 7 With a Vengeance — Angular Tracker

A standalone Angular version of the Flip 7 With a Vengeance deck tracker. It uses Angular signals for reactive state and keeps card catalog, probability calculations, and tracker state in separate services.

## Run locally

```bash
npm ci
npm start
```

Open [http://localhost:4200](http://localhost:4200).

## Commands

```bash
npm test
npm run build
```

## Structure

- `CardCatalogService` owns card definitions, deck defaults, saved-deck migration, and hand ordering.
- `ProbabilityService` calculates draw chances, duplicate-number risk, and the draw recommendation.
- `TrackerStateService` owns signal state, tracker actions, undo, and browser persistence.

Saved state uses a separate local-storage key from the React tracker, so both versions can be used side by side without overwriting each other's progress.

## GitHub Pages

The included GitHub Actions workflow tests and builds the app on pushes to `main`, then deploys `dist/browser` to `gh-pages`. The build automatically sets the base path from the repository name.
