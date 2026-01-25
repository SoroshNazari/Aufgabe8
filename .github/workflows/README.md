# GitHub Actions Workflows

Dieses Repository enthält mehrere GitHub Actions Workflows für CI/CD.

## Workflows

### 1. CI Pipeline (`ci.yml`)
Wird bei jedem Push und Pull Request ausgeführt.

**Jobs:**
- **Backend Tests**: Führt alle Backend-Tests aus und generiert Coverage-Reports
- **Frontend Tests**: Lintet und baut das Frontend
- **Build Backend**: Erstellt das Backend JAR
- **Docker Build**: Baut Docker Images (nur bei Push auf main)
- **Security Scan**: Führt Sicherheitsscans mit Trivy durch

**Artifacts:**
- Test-Ergebnisse
- Coverage-Reports
- Build-Artefakte

### 2. CD Pipeline (`cd.yml`)
Wird nur bei Push auf `main`/`master` oder bei Tags ausgeführt.

**Jobs:**
- **Deploy**: Baut und pusht Docker Images zu Docker Hub
- Optional: Deployment zu Server/Cloud (auskommentiert)

### 3. Docker Compose Test (`docker-compose-test.yml`)
Testet die vollständige Docker Compose Setup.

**Jobs:**
- **Docker Compose Test**: Baut Images, startet Services, testet Endpoints

### 4. Release (`release.yml`)
Erstellt automatisch GitHub Releases bei Tags.

**Jobs:**
- **Create Release**: Erstellt Release mit Changelog

### 5. Auto Label (`label.yml`)
Labelt automatisch Pull Requests basierend auf geänderten Dateien.

## Secrets

Folgende Secrets müssen in GitHub konfiguriert werden:

### Für Docker Hub Push:
- `DOCKER_USERNAME`: Dein Docker Hub Benutzername
- `DOCKER_PASSWORD`: Dein Docker Hub Token/Passwort

### Optional (für Deployment):
- `DEPLOY_HOST`: Server-Hostname/IP
- `DEPLOY_USER`: SSH Benutzername
- `DEPLOY_SSH_KEY`: Privater SSH-Schlüssel

### Optional (für Codecov):
- `CODECOV_TOKEN`: Codecov Token für Coverage-Upload

## Secrets konfigurieren

1. Gehe zu deinem GitHub Repository
2. Settings → Secrets and variables → Actions
3. Klicke auf "New repository secret"
4. Füge die Secrets hinzu

## Workflow-Status

Du kannst den Status der Workflows auf der "Actions" Seite deines Repositories sehen.

## Workflow-Badges

Füge diese Badges zu deinem README hinzu:

```markdown
![CI Pipeline](https://github.com/DEIN-USERNAME/DEIN-REPO/actions/workflows/ci.yml/badge.svg)
![CD Pipeline](https://github.com/DEIN-USERNAME/DEIN-REPO/actions/workflows/cd.yml/badge.svg)
```

## Lokales Testen

Um Workflows lokal zu testen, kannst du [act](https://github.com/nektos/act) verwenden:

```bash
# Install act
brew install act  # macOS
# oder
curl https://raw.githubusercontent.com/nektos/act/master/install.sh | sudo bash

# Workflow testen
act -j backend-tests
```
