# E2E Tests - Erklärung

## Was sind E2E-Tests?

**E2E (End-to-End) Tests** sind Tests, die die **gesamte Anwendung** von Anfang bis Ende testen - genau wie ein echter Benutzer sie verwenden würde.

### Unterschied zu anderen Test-Typen:

```
┌─────────────────────────────────────────────────────────┐
│ Unit Tests                                               │
│ - Testen einzelne Funktionen/Komponenten isoliert        │
│ - Beispiel: "Funktion add(2, 3) gibt 5 zurück"         │
│ - Schnell, viele Tests möglich                          │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│ Integration Tests                                        │
│ - Testen Zusammenarbeit mehrerer Komponenten            │
│ - Beispiel: "API-Endpoint gibt korrekte Daten zurück"   │
│ - Testen Backend + Datenbank zusammen                  │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│ E2E Tests (End-to-End)                                  │
│ - Testen die KOMPLETTE Anwendung                        │
│ - Beispiel: "Benutzer kann sich einloggen und Talk     │
│   erstellen"                                            │
│ - Testen Frontend + Backend + Datenbank + Browser       │
│ - Simulieren echte Benutzer-Interaktionen              │
└─────────────────────────────────────────────────────────┘
```

## Wie funktionieren E2E-Tests in diesem Projekt?

### Technologie: Playwright

**Playwright** ist ein Tool, das einen **echten Browser** steuert und automatisch:
- Seiten öffnet
- Buttons klickt
- Formulare ausfüllt
- Navigation testet
- Screenshots macht (bei Fehlern)
- Videos aufnimmt (bei Fehlern)

### Beispiel: Login-Test

```typescript
test('should login successfully as admin', async ({ page }) => {
  // 1. Öffne die Login-Seite
  await page.goto('/');
  
  // 2. Fülle das Login-Formular aus
  await page.getByLabel(/username or email/i).fill('admin');
  await page.getByLabel(/password/i).fill('admin');
  
  // 3. Klicke auf "Sign In" Button
  await page.getByRole('button', { name: /sign in/i }).click();
  
  // 4. Prüfe, ob die Weiterleitung funktioniert
  await expect(page).toHaveURL(/.*dashboard/);
  
  // 5. Prüfe, ob Dashboard-Inhalt angezeigt wird
  await expect(page.getByRole('heading', { name: /dashboard/i })).toBeVisible();
});
```

**Was passiert hier genau?**

1. **Browser öffnet** `http://localhost:5173/`
2. **Findet** das Eingabefeld "Username or Email"
3. **Tippt** "admin" ein
4. **Findet** das Passwort-Feld
5. **Tippt** "admin" ein
6. **Findet** den "Sign In" Button
7. **Klickt** darauf
8. **Wartet** auf Navigation zu `/dashboard`
9. **Prüft**, ob "Dashboard" Überschrift sichtbar ist

**Das ist genau das, was ein echter Benutzer machen würde!**

## Test-Ablauf in der CI-Pipeline

### 1. Setup Phase
```yaml
- Start Backend (Spring Boot auf Port 8080)
- Start Frontend (Vite Dev Server auf Port 5173)
- Warte bis beide bereit sind
```

### 2. Test-Phase
```typescript
// Für jeden Test:
1. Browser öffnen (Chromium)
2. Zur Anwendung navigieren
3. Aktionen ausführen (klicken, tippen, etc.)
4. Ergebnisse prüfen
5. Screenshot/Video bei Fehlern
```

### 3. Cleanup Phase
```yaml
- Backend stoppen
- Frontend stoppen
- Test-Ergebnisse hochladen
```

## Konkrete Beispiele aus dem Projekt

### Beispiel 1: Login-Test

```typescript
test('should login successfully as admin', async ({ page }) => {
  // Navigiere zur Login-Seite
  await page.goto('/');
  
  // Fülle Formular aus
  await page.getByLabel(/username or email/i).fill('admin');
  await page.getByLabel(/password/i).fill('admin');
  await page.getByRole('button', { name: /sign in/i }).click();
  
  // Prüfe Erfolg
  await expect(page).toHaveURL(/.*dashboard/);
  await expect(page.getByRole('heading', { name: /dashboard/i })).toBeVisible();
});
```

**Was wird getestet?**
- ✅ Login-Formular funktioniert
- ✅ Backend-Authentifizierung funktioniert
- ✅ Frontend-Routing funktioniert
- ✅ Dashboard wird angezeigt

### Beispiel 2: Talk-Management-Test

```typescript
test('should view talk list', async ({ page }) => {
  // Login als Speaker
  await page.goto('/');
  await page.getByLabel(/username or email/i).fill('speaker');
  await page.getByLabel(/password/i).fill('password');
  await page.getByRole('button', { name: /sign in/i }).click();
  
  // Navigiere zu Talks
  await page.goto('/talks');
  
  // Prüfe, ob Talks-Seite angezeigt wird
  await expect(page.getByRole('heading', { name: /talks/i })).toBeVisible();
});
```

**Was wird getestet?**
- ✅ Authentifizierung funktioniert
- ✅ Navigation funktioniert
- ✅ API-Aufruf funktioniert (Backend liefert Daten)
- ✅ Frontend zeigt Daten an

## Warum E2E-Tests wichtig sind

### Vorteile:

1. **Testen die komplette Anwendung**
   - Nicht nur einzelne Teile, sondern alles zusammen
   - Finden Fehler, die nur bei Integration auftreten

2. **Simulieren echte Benutzer**
   - Testen genau das, was Benutzer sehen und erleben
   - Finden UI/UX-Probleme

3. **Automatische Regressionstests**
   - Prüfen bei jeder Änderung, ob alles noch funktioniert
   - Verhindern, dass neue Features alte Features kaputt machen

4. **Dokumentation**
   - Zeigen, wie die Anwendung verwendet werden soll
   - Beispiele für korrekte Verwendung

### Nachteile:

1. **Langsamer** als Unit Tests
   - Brauchen echten Browser, Backend, Frontend
   - Dauern länger (Sekunden statt Millisekunden)

2. **Aufwändiger zu schreiben**
   - Müssen auf UI-Änderungen reagieren
   - Können flaky sein (manchmal fehlschlagen ohne Grund)

3. **Schwerer zu debuggen**
   - Fehler können überall sein (Frontend, Backend, Netzwerk)

## Test-Struktur im Projekt

### Test-Dateien:

```
e2e/
├── auth.spec.ts          # Login, Logout, Authentifizierung (8 Tests)
├── dashboard.spec.ts     # Dashboard-Funktionalität (7 Tests)
├── talks.spec.ts         # Talk-Management (8 Tests)
└── feedback.spec.ts      # Feedback-System (4 Tests)
```

**Total: 27 E2E-Tests**

### Test-Kategorien:

1. **Authentication Tests** (`auth.spec.ts`)
   - Login für verschiedene Rollen
   - Fehlerbehandlung
   - Navigation

2. **Dashboard Tests** (`dashboard.spec.ts`)
   - Dashboard-Anzeige
   - Navigation zwischen Seiten
   - Rollenbasierte Inhalte

3. **Talk Management Tests** (`talks.spec.ts`)
   - Talk-Erstellung
   - Talk-Anzeige
   - Admin-Funktionen

4. **Feedback Tests** (`feedback.spec.ts`)
   - Feedback-Abgabe
   - Rating-System
   - Feedback-Anzeige

## Wie werden E2E-Tests ausgeführt?

### Lokal:

```bash
# 1. Backend starten
cd comasys-main
./gradlew bootRun

# 2. Frontend starten (in anderem Terminal)
cd frontend/comasys-frontend
npm run dev

# 3. E2E Tests ausführen
npm run test:e2e
```

### In CI-Pipeline:

```yaml
1. Backend automatisch starten
2. Frontend automatisch starten
3. Warten bis beide bereit sind
4. E2E Tests ausführen
5. Ergebnisse hochladen
6. Services stoppen
```

## Playwright API - Wichtige Befehle

### Navigation:
```typescript
await page.goto('/dashboard');           // Navigiere zu URL
await expect(page).toHaveURL(/.*dashboard/); // Prüfe URL
```

### Elemente finden:
```typescript
page.getByRole('button', { name: /sign in/i })  // Button finden
page.getByLabel(/username/i)                     // Input-Feld finden
page.getByText(/dashboard/i)                     // Text finden
page.locator('a[href*="/talks/"]')               // CSS-Selektor
```

### Interaktionen:
```typescript
await page.click('button');              // Klicken
await page.fill('input', 'text');        // Text eingeben
await page.selectOption('select', 'value'); // Dropdown wählen
```

### Assertions:
```typescript
await expect(element).toBeVisible();     // Element ist sichtbar
await expect(element).toHaveText('text'); // Element hat Text
await expect(page).toHaveURL(/.*dashboard/); // URL prüfen
```

## Best Practices

### 1. Robuste Selektoren verwenden
```typescript
// ❌ Schlecht: Fragil, bricht bei CSS-Änderungen
page.locator('.button-primary')

// ✅ Gut: Semantisch, stabil
page.getByRole('button', { name: /submit/i })
```

### 2. Warten auf Elemente
```typescript
// ✅ Immer warten, bis Element sichtbar ist
await expect(page.getByText('Dashboard')).toBeVisible({ timeout: 10000 });
```

### 3. Test-Isolation
```typescript
test.beforeEach(async ({ page }) => {
  // Jeder Test startet frisch
  await page.goto('/');
  // Login für jeden Test
});
```

### 4. Fehlerbehandlung
```typescript
// ✅ Prüfe verschiedene Szenarien
if (await element.count() > 0) {
  // Element existiert
} else {
  // Element existiert nicht (auch OK)
}
```

## Zusammenfassung

**E2E-Tests:**
- ✅ Testen die **komplette Anwendung** (Frontend + Backend)
- ✅ Simulieren **echte Benutzer-Interaktionen**
- ✅ Verwenden **echten Browser** (Playwright)
- ✅ Finden **Integration-Fehler**
- ✅ Sind **automatisiert** in CI/CD

**In diesem Projekt:**
- 27 E2E-Tests
- 4 Test-Dateien (auth, dashboard, talks, feedback)
- Automatisch in CI-Pipeline
- Verwenden Playwright Framework

**Wichtig:** E2E-Tests sind die letzte Verteidigungslinie - sie stellen sicher, dass die gesamte Anwendung wie erwartet funktioniert, genau wie ein echter Benutzer sie verwenden würde!
