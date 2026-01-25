# E2E Tests mit Playwright

Dieses Verzeichnis enthält End-to-End (E2E) Tests für die CoMaSys-Anwendung, die mit Playwright geschrieben wurden.

## Voraussetzungen

1. **Node.js** (Version 20 oder höher)
2. **Playwright** (wird automatisch installiert)
3. **Backend** muss laufen auf `http://localhost:8080`
4. **Frontend** muss laufen auf `http://localhost:5173` (Vite Dev Server)

## Installation

Playwright wird automatisch mit `npm install` installiert. Falls die Browser fehlen:

```bash
npx playwright install --with-deps chromium
```

## Test-Accounts

Die Tests verwenden folgende Test-Accounts:

- **Admin**: `admin` / `admin`
- **Speaker**: `speaker` / `password`
- **Attendee**: `attendee` / `password`

## Tests ausführen

### Alle Tests ausführen

```bash
npm run test:e2e
```

### Tests im UI-Modus ausführen

```bash
npm run test:e2e:ui
```

### Tests im Headed-Modus (Browser sichtbar)

```bash
npm run test:e2e:headed
```

### Tests im Debug-Modus

```bash
npm run test:e2e:debug
```

### Einzelne Test-Datei ausführen

```bash
npx playwright test e2e/auth.spec.ts
```

### Tests für einen bestimmten Browser

```bash
npx playwright test --project=chromium
```

## Test-Struktur

- **`auth.spec.ts`**: Tests für Login, Logout und Authentifizierung
- **`dashboard.spec.ts`**: Tests für Dashboard-Funktionalität
- **`talks.spec.ts`**: Tests für Talk-Management (Erstellen, Anzeigen, Bearbeiten)
- **`feedback.spec.ts`**: Tests für Feedback-Funktionalität

## Konfiguration

Die Playwright-Konfiguration befindet sich in `playwright.config.ts` im Root-Verzeichnis des Frontend-Projekts.

### Umgebungsvariablen

- `PLAYWRIGHT_BASE_URL`: Basis-URL für die Tests (Standard: `http://localhost:5173`)

## CI/CD Integration

Die E2E-Tests werden automatisch in der GitHub Actions CI-Pipeline ausgeführt. Sie starten Backend und Frontend automatisch und führen dann die Tests aus.

## Troubleshooting

### Backend nicht erreichbar

Stelle sicher, dass das Backend auf `http://localhost:8080` läuft:

```bash
cd comasys-main
./gradlew bootRun
```

### Frontend nicht erreichbar

Stelle sicher, dass das Frontend auf `http://localhost:5173` läuft:

```bash
cd frontend/comasys-frontend
npm run dev
```

### Tests schlagen fehl wegen Timeouts

Erhöhe die Timeout-Werte in `playwright.config.ts` oder in den einzelnen Tests.

### Browser-Installation fehlt

```bash
npx playwright install --with-deps chromium
```

## Weitere Informationen

- [Playwright Dokumentation](https://playwright.dev/)
- [Playwright Best Practices](https://playwright.dev/docs/best-practices)
