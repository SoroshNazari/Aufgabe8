# CoMaSys - Conference Management System

Ein modernes Konferenz-Management-System zur Verwaltung von Konferenzen, Talks, Sprechern und Teilnehmern.

## 📋 Inhaltsverzeichnis

- [Überblick](#überblick)
- [Technologie-Stack](#technologie-stack)
- [Projektstruktur](#projektstruktur)
- [Voraussetzungen](#voraussetzungen)
- [Installation](#installation)
- [Verwendung](#verwendung)
- [Tests](#tests)
- [CI/CD Pipeline](#cicd-pipeline)
- [Docker](#docker)
- [API Dokumentation](#api-dokumentation)
- [Entwicklung](#entwicklung)
- [Lizenz](#lizenz)

## 🎯 Überblick

CoMaSys ist ein vollständiges Konferenz-Management-System, das es Administratoren, Organisatoren, Sprechern und Teilnehmern ermöglicht, Konferenzen effizient zu verwalten.

### Hauptfunktionen

- **Konferenz-Verwaltung**: Erstellen, Bearbeiten und Verwalten von Konferenzen
- **Talk-Management**: Einreichen, Planen und Verwalten von Vorträgen
- **Raum-Management**: Verwaltung von Räumen und Kapazitäten
- **Feedback-System**: Bewertungen und Feedback für Talks
- **Rollenbasierte Zugriffskontrolle**: Admin, Speaker, Attendee Rollen
- **Präsentations-Upload**: Sprecher können Slides hochladen

### Rollen

- **ADMIN**: Volle Kontrolle über Konferenzen, Talks und Räume
- **SPEAKER**: Erstellen und Verwalten eigener Talks, Upload von Präsentationen
- **ATTENDEE**: Teilnahme an Konferenzen, Bewertung von Talks, Feedback geben

## 🛠 Technologie-Stack

### Backend
- **Java 21**
- **Spring Boot 3.4.1**
- **Spring Security** (Basic Auth)
- **Spring Data JPA** (Hibernate)
- **H2 Database** (In-Memory für Entwicklung)
- **Gradle** (Build Tool)
- **MapStruct** (DTO Mapping)
- **OpenAPI/Swagger** (API Dokumentation)
- **Hexagonale Architektur**

### Frontend
- **React 19**
- **TypeScript**
- **Vite** (Build Tool)
- **Mantine UI** (Component Library)
- **React Query** (Data Fetching)
- **React Router** (Routing)
- **Axios** (HTTP Client)
- **Vitest** (Unit Tests)
- **Playwright** (E2E Tests)

### DevOps
- **Docker & Docker Compose**
- **GitHub Actions** (CI/CD)
- **Trivy** (Security Scanning)

## 📁 Projektstruktur

```
.
├── comasys-main/              # Backend (Spring Boot)
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/
│   │   │   │   └── de/hawhamburg/tim/comasys/
│   │   │   │       ├── adapter/          # Adapter Layer (Hexagonale Architektur)
│   │   │   │       │   ├── in/web/       # Web Adapter (REST Controllers)
│   │   │   │       │   └── out/persistence/  # Persistence Adapter
│   │   │   │       ├── application/       # Application Layer
│   │   │   │       │   ├── domain/       # Domain Models
│   │   │   │       │   ├── port/         # Ports (Interfaces)
│   │   │   │       │   └── service/      # Use Cases
│   │   │   │       └── infrastructure/   # Infrastructure (Security, Config)
│   │   │   └── resources/
│   │   │       ├── openapi.yaml         # OpenAPI Spezifikation
│   │   │       └── application.properties
│   │   └── test/                         # Tests
│   └── build.gradle
│
├── frontend/comasys-frontend/  # Frontend (React)
│   ├── src/
│   │   ├── api/               # Generierte API Clients
│   │   ├── components/        # React Components
│   │   ├── pages/              # Page Components
│   │   ├── layouts/           # Layout Components
│   │   ├── test/               # Test Setup
│   │   └── e2e/               # E2E Tests (Playwright)
│   ├── package.json
│   └── vite.config.ts
│
├── .github/workflows/         # CI/CD Pipelines
├── anforderungen/             # Projektanforderungen
├── docker-compose.yml         # Docker Compose Konfiguration
└── README.md                  # Diese Datei
```

## 📦 Voraussetzungen

- **Java 21** oder höher
- **Node.js 20** oder höher
- **npm** oder **yarn**
- **Docker** und **Docker Compose** (optional, für Container-Deployment)
- **Git**

## 🚀 Installation

### 1. Repository klonen

```bash
git clone https://github.com/SoroshNazari/Aufgabe8.git
cd Aufgabe8
```

### 2. Backend Setup

```bash
cd comasys-main
./gradlew build
```

### 3. Frontend Setup

```bash
cd frontend/comasys-frontend
npm install
```

### 4. Playwright Browser installieren (für E2E Tests)

```bash
npx playwright install --with-deps chromium
```

## 💻 Verwendung

### Lokale Entwicklung

#### Backend starten

```bash
cd comasys-main
./gradlew bootRun
```

Backend läuft auf: `http://localhost:8080`
- API: `http://localhost:8080/api/v1`
- Swagger UI: `http://localhost:8080/swagger-ui.html`
- H2 Console: `http://localhost:8080/h2-console`

#### Frontend starten

```bash
cd frontend/comasys-frontend
npm run dev
```

Frontend läuft auf: `http://localhost:5173`

### Docker Compose

```bash
# Alle Services starten
docker-compose up --build

# Im Hintergrund starten
docker-compose up -d --build

# Services stoppen
docker-compose down
```

- Backend: `http://localhost:8080`
- Frontend: `http://localhost:3000`

### Test-Accounts

- **Admin**: `admin` / `admin`
- **Speaker**: `speaker` / `password`
- **Attendee**: `attendee` / `password`

## 🧪 Tests

### Backend Tests

```bash
cd comasys-main

# Alle Tests ausführen
./gradlew test

# Mit Coverage Report
./gradlew test jacocoTestReport

# Coverage Report anzeigen
open build/reports/jacoco/test/html/index.html
```

### Frontend Unit Tests

```bash
cd frontend/comasys-frontend

# Tests ausführen
npm run test

# Tests im Watch-Modus
npm run test:watch

# Tests mit Coverage
npm run test:coverage

# Tests im UI-Modus
npm run test:ui
```

### E2E Tests (Playwright)

```bash
cd frontend/comasys-frontend

# Alle E2E Tests ausführen
npm run test:e2e

# E2E Tests im UI-Modus
npm run test:e2e:ui

# E2E Tests mit sichtbarem Browser
npm run test:e2e:headed

# E2E Tests im Debug-Modus
npm run test:e2e:debug
```

**Hinweis**: Für E2E Tests müssen Backend und Frontend laufen.

## 🔄 CI/CD Pipeline

Die CI/CD Pipeline läuft automatisch bei jedem Push und Pull Request auf **allen Branches**.

### Trigger

- **Push** auf jeden Branch
- **Pull Request** zu jedem Branch
- **Manuell** über GitHub Actions UI (`workflow_dispatch`)

### Pipeline Jobs

Die Pipeline besteht aus 5 Jobs, die sequenziell oder parallel ausgeführt werden:

#### 1. Backend Tests
- **Name**: `backend-tests`
- **Führt aus**: 
  - `./gradlew clean test jacocoTestReport`
  - **Unit Tests**: Service-Layer Tests, Domain Model Tests, Mapper Tests
  - **Integration Tests**: 
    - `ConferenceControllerIntegrationTest` - Vollständiger HTTP-Request/Response-Zyklus
    - `AuthControllerTest` - Authentifizierungs-Integration Tests (6 Tests)
    - `ComasysBackendApplicationTests` - Context Loading Test
  - Coverage Report (Jacoco)
- **Status**: `continue-on-error: false` → Pipeline schlägt fehl bei Fehlern
- **Artifacts**: Test-Ergebnisse, Coverage Report

#### 2. Frontend Tests
- **Name**: `frontend-tests`
- **Führt aus**:
  - `npm run lint` (optional, kann fehlschlagen)
  - `npx tsc --noEmit` (Type Check)
  - `npm run test:run` (Vitest Unit Tests)
  - `npm run build` (Build)
- **Status**: `continue-on-error: false` → Pipeline schlägt fehl bei Fehlern
- **Artifacts**: Test-Ergebnisse, Build-Artefakte

#### 3. Build Backend
- **Name**: `build-backend`
- **Führt aus**: `./gradlew build -x test`
- **Abhängigkeit**: Läuft nur wenn `backend-tests` erfolgreich
- **Status**: `continue-on-error: false`
- **Artifacts**: JAR-Datei

#### 4. Security Scan
- **Name**: `security-scan`
- **Führt aus**: Trivy Vulnerability Scanner
  - Backend Scan: `./comasys-main`
  - Frontend Scan: `./frontend/comasys-frontend`
- **Severity Filter**: Nur `CRITICAL` und `HIGH`
- **Status**: `continue-on-error: false` → Pipeline schlägt fehl bei CRITICAL/HIGH
- **Upload**: SARIF-Dateien zu GitHub Security Tab
- **Hinweis**: MEDIUM/LOW Vulnerabilities werden nur gemeldet, stoppen die Pipeline nicht

#### 5. E2E Tests
- **Name**: `e2e-tests`
- **Führt aus**: 
  - Startet Backend (`./gradlew bootRun`)
  - Startet Frontend (`npm run dev`)
  - `npm run test:e2e` (27 Playwright Tests)
- **Abhängigkeit**: Läuft nur wenn `build-backend` und `frontend-tests` erfolgreich
- **Status**: `continue-on-error: false` → Pipeline schlägt fehl bei Fehlern
- **Artifacts**: Test-Ergebnisse, HTML Report

### Pipeline Ablauf

```
┌─────────────────┐
│  Backend Tests  │ ──┐
└─────────────────┘   │
                      ├──> ┌─────────────────┐
┌─────────────────┐   │    │  Build Backend   │
│ Frontend Tests  │ ──┼───>└─────────────────┘
└─────────────────┘   │         │
                      │         │
                      │         ▼
                      │    ┌─────────────────┐
                      └───>│  Security Scan  │
                           └─────────────────┘
                                  │
                                  ▼
                           ┌─────────────────┐
                           │   E2E Tests      │
                           └─────────────────┘
```

### Pipeline Status

Die Pipeline schlägt fehl, wenn:
- ❌ Backend Tests fehlschlagen
- ❌ Frontend Tests fehlschlagen
- ❌ Type Check fehlschlägt
- ❌ Build fehlschlägt
- ❌ CRITICAL oder HIGH Security Vulnerabilities gefunden werden
- ❌ E2E Tests fehlschlagen

Die Pipeline läuft weiter bei:
- ⚠️ Linter-Warnungen (nur gemeldet)
- ⚠️ MEDIUM/LOW Security Vulnerabilities (nur gemeldet)

### Pipeline ansehen

- **GitHub Actions**: https://github.com/SoroshNazari/Aufgabe8/actions
- **Status Badge**: Wird automatisch in GitHub angezeigt
- **Artifacts**: Verfügbar für 7-30 Tage nach Pipeline-Lauf

### Lokale Pipeline-Tests

Um die Pipeline lokal zu testen, kannst du die einzelnen Schritte manuell ausführen:

```bash
# Backend Tests
cd comasys-main
./gradlew clean test jacocoTestReport

# Frontend Tests
cd frontend/comasys-frontend
npm run lint
npx tsc --noEmit
npm run test:run
npm run build

# Security Scan (benötigt Trivy)
trivy fs ./comasys-main --severity CRITICAL,HIGH
trivy fs ./frontend/comasys-frontend --severity CRITICAL,HIGH

# E2E Tests (Backend + Frontend müssen laufen)
npm run test:e2e
```

## 🐳 Docker

### Docker Compose

Siehe [README-DOCKER.md](./README-DOCKER.md) für detaillierte Docker-Anleitung.

### Docker Images bauen

```bash
# Backend Image
cd comasys-main
docker build -t comasys-backend .

# Frontend Image
cd frontend/comasys-frontend
docker build -t comasys-frontend .
```

## 📚 API Dokumentation

### Swagger UI

Nach dem Start des Backends:
- **URL**: `http://localhost:8080/swagger-ui.html`

### OpenAPI Spezifikation

- **Spezifikation**: `comasys-main/src/main/resources/openapi.yaml`
- **JSON**: `http://localhost:8080/v3/api-docs`

### API Endpoints

#### Konferenzen
- `GET /api/v1/conferences` - Alle Konferenzen
- `GET /api/v1/conferences/{id}` - Konferenz Details
- `POST /api/v1/conferences` - Konferenz erstellen
- `PUT /api/v1/conferences/{id}` - Konferenz aktualisieren
- `DELETE /api/v1/conferences/{id}` - Konferenz löschen

#### Talks
- `GET /api/v1/talks` - Alle Talks
- `GET /api/v1/talks/{id}` - Talk Details
- `POST /api/v1/talks` - Talk erstellen
- `PUT /api/v1/talks/{id}` - Talk aktualisieren
- `DELETE /api/v1/talks/{id}` - Talk löschen
- `POST /api/v1/talks/{id}/schedule` - Talk planen
- `POST /api/v1/talks/{id}/feedback` - Feedback geben

#### Räume
- `GET /api/v1/rooms` - Alle Räume
- `POST /api/v1/rooms` - Raum erstellen
- `PUT /api/v1/rooms/{id}` - Raum aktualisieren
- `DELETE /api/v1/rooms/{id}` - Raum löschen

#### Authentifizierung
- `GET /api/v1/auth/me` - Aktueller Benutzer

## 🛠 Entwicklung

### Backend Entwicklung

#### Architektur

Das Backend verwendet **Hexagonale Architektur** (Ports & Adapters):

- **Domain Layer**: Geschäftslogik und Domain Models
- **Application Layer**: Use Cases und Services
- **Adapter Layer**: 
  - **Inbound**: Web Adapter (REST Controllers)
  - **Outbound**: Persistence Adapter (JPA Repositories)

#### API-First Ansatz

Die API wird aus der OpenAPI-Spezifikation generiert:
- OpenAPI Spec: `src/main/resources/openapi.yaml`
- Generierte Interfaces: `adapter/in/web/api/`
- Generierte Models: `adapter/in/web/model/`

#### Code generieren

```bash
cd comasys-main
./gradlew openApiGenerate
```

### Frontend Entwicklung

#### API Client generieren

```bash
cd frontend/comasys-frontend
npm run generate:api
```

#### Projektstruktur

- `src/api/` - Generierte API Clients (von OpenAPI)
- `src/pages/` - Page Components
- `src/components/` - Reusable Components
- `src/layouts/` - Layout Components

### Code Style

- **Backend**: Java Code Conventions
- **Frontend**: ESLint + TypeScript
- **Commits**: Konventionelle Commit Messages

## 📊 Test Coverage

### Backend Coverage

- **Ziel**: > 70% Line Coverage
- **Report**: `comasys-main/build/reports/jacoco/test/html/index.html`

### Frontend Coverage

- **Ziel**: > 70% Line Coverage
- **Report**: `frontend/comasys-frontend/coverage/index.html`

### E2E Tests

- **27 Tests** in 4 Test-Dateien:
  - Authentication (8 Tests)
  - Dashboard (7 Tests)
  - Talks (8 Tests)
  - Feedback (4 Tests)

## 🔒 Sicherheit

- **Basic Authentication** für API-Zugriff
- **Rollenbasierte Zugriffskontrolle** (Spring Security)
- **Security Scanning** mit Trivy in CI/CD
- **Input Validation** (Spring Validation)

## 📝 Weitere Dokumentation

- [Anforderungen](./anforderungen/Anforderungen.txt)
- [Docker Setup](./README-DOCKER.md)
- [CI/CD Workflows](./.github/workflows/README.md)
- [E2E Tests](./frontend/comasys-frontend/e2e/README.md)

## 🤝 Beitragen

1. Fork das Repository
2. Erstelle einen Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Committe deine Änderungen (`git commit -m 'Add some AmazingFeature'`)
4. Push zum Branch (`git push origin feature/AmazingFeature`)
5. Öffne einen Pull Request

## 📄 Lizenz

Dieses Projekt ist Teil einer Universitätsaufgabe.

## 👤 Autor

**Team Alt-F4**

- GitHub: [@SoroshNazari](https://github.com/SoroshNazari)
- Repository: [Aufgabe8](https://github.com/SoroshNazari/Aufgabe8)

## 🙏 Danksagungen

- Spring Boot Team
- React Team
- Mantine UI
- Playwright Team

---

**Letzte Aktualisierung**: Januar 2026
