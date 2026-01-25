# Docker Compose Setup

Diese Anleitung erklärt, wie du die Anwendung mit Docker Compose startest.

## Voraussetzungen

- Docker Desktop installiert (oder Docker + Docker Compose)
- Mindestens 4GB freier RAM

## Schnellstart

1. **Alle Services starten:**
   ```bash
   docker-compose up --build
   ```

2. **Im Hintergrund starten:**
   ```bash
   docker-compose up -d --build
   ```

3. **Services stoppen:**
   ```bash
   docker-compose down
   ```

## Services

### Backend
- **Port:** 8080
- **URL:** http://localhost:8080
- **API:** http://localhost:8080/api/v1
- **Swagger UI:** http://localhost:8080/swagger-ui.html
- **H2 Console:** http://localhost:8080/h2-console

### Frontend
- **Port:** 3000
- **URL:** http://localhost:3000

## Build-Optionen

### Nur Backend bauen:
```bash
docker-compose build backend
```

### Nur Frontend bauen:
```bash
docker-compose build frontend
```

### Logs anzeigen:
```bash
docker-compose logs -f
```

### Logs eines bestimmten Services:
```bash
docker-compose logs -f backend
docker-compose logs -f frontend
```

## Troubleshooting

### Port bereits belegt
Falls Port 8080 oder 3000 bereits belegt sind, kannst du die Ports in der `docker-compose.yml` ändern:
```yaml
ports:
  - "8081:8080"  # Statt 8080:8080
```

### Container neu bauen
```bash
docker-compose up --build --force-recreate
```

### Container und Volumes löschen
```bash
docker-compose down -v
```

## Entwicklung

Für die Entwicklung ist es empfehlenswert, die Services lokal ohne Docker zu starten, da Hot-Reload dann besser funktioniert.

### Lokal starten:
- Backend: `cd comasys-main && ./gradlew bootRun`
- Frontend: `cd frontend/comasys-frontend && npm run dev`
