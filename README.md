# Vitest Code Coverage Report

Modern self-hosted coverage viewer for Vitest/Istanbul JSON output
(`coverage/coverage-final.json`).

It provides:

- summary donuts for statements/branches/functions/lines
- collapsible folder tree with aggregated metrics
- sortable file list
- source drill-down with per-line hit/miss counts
- dark/light theme and keyboard shortcuts

## Screenshots

<p align="center">
  <img src="./assets/main-page.png" alt="Main page" width="49%" />
  <img src="./assets/file-list.png" alt="File list" width="49%" />
</p>

<p align="center">
  <img src="./assets/file-preview.png" alt="File preview" width="98%" />
</p>

## Install

```bash
npm i -D vitest-code-coverage-report
```

## Quick start (any Vitest project)

1. Make sure Vitest emits JSON coverage:

```ts
// vitest.config.ts
import { defineConfig } from 'vitest/config'

export default defineConfig({
    test: {
        coverage: {
            reporter: ['json', 'html'],
        },
    },
})
```

2. Start the viewer (reads existing `coverage/coverage-final.json`; it does **not** run tests):

```bash
npx code-coverage-report
```

3. Optional: run tests with coverage, then open the viewer:

```bash
npx code-coverage-report --run-vitest
```

4. Optional: only some test files:

```bash
npx code-coverage-report --run-vitest -- App.spec.ts
```

The viewer defaults to `http://127.0.0.1:5179` (if that port is busy, the next free port is used).

## CLI options

```bash
code-coverage-report --root ./my-app --port 5180 --no-open
```

- `--root, -r <path>`: target project root (default: current directory)
- `--coverage-file, -c <path>`: explicit coverage JSON path
- `--port, -p <number>`: first port to try (default: `5179`; uses the next free port if busy)
- `--export, -e <dir>`: write a static report to `<dir>` instead of starting the viewer (see [Static export](#static-export-host-the-report-on-a-server))
- `--watch, -w`: run `vitest run --watch --coverage --coverage.reporter=json`, then keep the viewer open
- `--run-vitest`: run `vitest run --coverage --coverage.reporter=json` once, then start the viewer
- `--no-vitest`: do not run Vitest (this is the default)
- `--open` / `--no-open`: control browser auto-open
- `-- <args...>`: pass files/filters/options through to Vitest
- `--help, -h`: print usage help

### Command examples

Open the viewer only (use after `vitest --coverage` or your own `test:coverage` script):

```bash
npx code-coverage-report
```

Run tests once with coverage, then open viewer:

```bash
npx code-coverage-report --run-vitest
```

Run viewer + Vitest watch together:

```bash
npx code-coverage-report --watch
```

Filter to one spec while watching:

```bash
npx code-coverage-report --watch -- App.spec.ts
```

Explicit “viewer only” (same as default; useful in scripts for clarity):

```bash
npx code-coverage-report --no-vitest
```

## Static export (host the report on a server)

`--export <dir>` writes a self-contained report instead of starting the viewer:

```bash
npx vitest run --coverage --coverage.reporter=json
npx code-coverage-report --export dist/coverage
```

The folder contains `index.html`, the viewer assets, `meta.json`, `data.json` and a copy of every covered
source file under `sources/`. All URLs are relative, so any static web server can serve it from any
sub-path (for example `https://example.com/coverage/`). Paths inside the project root are stored relative
to it, so the export does not contain the build machine's folder layout.

The export folder is emptied before writing, and it may not be the project root or a folder that
contains it. The export includes your source code, so restrict access to it on the web server if the
code is not public.

## NPM script example

```json
{
    "scripts": {
        "coverage:report": "code-coverage-report",
        "coverage:run-and-report": "code-coverage-report --run-vitest",
        "coverage:watch-report": "code-coverage-report --watch"
    }
}
```

Then run:

```bash
npm run coverage:run-and-report -- App.spec.ts
```

## How coverage file discovery works

By default, the CLI uses the current working directory as project root and reads:

`<root>/coverage/coverage-final.json`

Use overrides when needed:

```bash
code-coverage-report --root ./apps/web
code-coverage-report --coverage-file ./artifacts/coverage/coverage-final.json
```

## Development

```bash
npm install
npm run dev
```

Use env vars to point the dev server at another project's coverage/source while keeping HMR enabled:

```bash
// .env.local
COVERAGE_ROOT="D:/projects/my-vite-app"
COVERAGE_FILE="D:/projects/my-vite-app/coverage/coverage-final.json"
VITE_APP_ROOT_FOLDER="src"
```

`VITE_APP_ROOT_FOLDER` controls the initial folder opened by the viewer when no `?folder=...` is present in the URL.
