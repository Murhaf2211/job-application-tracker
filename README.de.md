[English](README.md) · **Deutsch** · [العربية](README.ar.md)

# Job Application Tracker

Eine Full-Stack-Webanwendung zur Verwaltung von Bewerbungen: Unternehmen mit Ansprechpartner, Stellenbezeichnung, Kontaktdaten, Status, Bewerbungsdatum und Gesprächstermin erfassen, bearbeiten und nach Status (Pending / Waiting / Negative / Positive) übersichtlich in Tabellen darstellen. Ein Kalender hebt die Gesprächstermine positiv verlaufender Bewerbungen hervor.

Entstanden 2024 im Rahmen meiner Weiterbildung zum Java-Entwickler.

## Technologien

**Backend**
- Java 21, Spring Boot 3.3.4 (Spring Web, Spring Security, Spring Data MongoDB)
- JWT-Authentifizierung, BCrypt-Passwort-Hashing
- MongoDB
- Maven, JUnit 5, Mockito, JaCoCo
- GitHub Actions (Build & SonarCloud-Analyse)

**Frontend**
- React 18 mit TypeScript, Vite
- React Router, Axios, Bootstrap / React-Bootstrap, React Calendar

## Funktionen

- Registrierung und Login mit JWT; die Firmen-API ist nur mit gültigem Token erreichbar
- Unternehmen anlegen, bearbeiten und löschen (CRUD über eine REST-API)
- Übersichtliche Tabellen, getrennt nach Bewerbungsstatus
- Kalenderansicht mit markierten Gesprächsterminen
- Link zur Adresssuche des Unternehmens in Google Maps
- Unit-Tests für die Service-Schicht des Backends

## REST-API

| Methode | Pfad | Beschreibung |
|---|---|---|
| GET | `/api/companies` | Alle Unternehmen abrufen |
| POST | `/api/companies` | Neues Unternehmen anlegen |
| PUT | `/api/companies/{id}` | Unternehmen aktualisieren |
| DELETE | `/api/companies/{id}` | Unternehmen löschen |
| GET | `/api/companies/status/{status}` | Unternehmen nach Status filtern |
| POST | `/api/register` | Neuen Benutzer registrieren (öffentlich, gibt JWT zurück) |
| POST | `/api/login` | Anmelden (öffentlich, gibt JWT zurück) |

## Lokal ausführen

Voraussetzungen: Java 21, Maven, Node.js/npm und eine erreichbare MongoDB.

Backend (Port 8080):

```bash
export MONGO_URI="<MongoDB-Verbindungszeichenfolge>"
export JWT_SECRET="<mindestens 32 Zeichen langer, geheimer Schlüssel>"
cd backend
mvn spring-boot:run
```

`JWT_SECRET` ist Pflicht: ohne einen mindestens 32 Zeichen langen Schlüssel startet das Backend nicht. Optional kann `JWT_EXPIRATION_MS` die Token-Gültigkeit in Millisekunden setzen (Standard: 24 Stunden).

Frontend (Vite-Dev-Server, leitet `/api`-Anfragen an `localhost:8080` weiter):

```bash
cd frontend
npm install
npm run dev
```

Backend-Tests:

```bash
cd backend
mvn test
```

## Live-Demo / Deployment

**Live-Demo:** https://job-application-tracker-ql55.onrender.com (kostenloser Render-Tarif – der erste Aufruf nach Inaktivität kann bis zu einer Minute dauern, Cold Start)

Die Anwendung läuft als ein einziger Docker-Service: Das Spring-Boot-Backend
liefert die gebaute React-Oberfläche als statische Dateien aus und stellt
gleichzeitig die REST-API unter `/api/**` bereit. Es ist kein separater
Frontend-Host und kein CORS-Setup nötig. Als Datenbank dient ein kostenloser
MongoDB-Atlas-Cluster, als Hosting der kostenlose Render-Tarif.

### Deployment-Schritte

1. **MongoDB Atlas:** Kostenlosen Cluster (M0) anlegen, einen
   Datenbank-Benutzer erstellen und unter *Network Access* den Zugriff
   erlauben (für die Demo `0.0.0.0/0`, da Render keine festen IPs hat).
   Die Verbindungszeichenfolge (`mongodb+srv://...`) kopieren.
2. **Render:** Auf [render.com](https://render.com) registrieren, GitHub
   verbinden und *New → Blueprint* wählen. Dieses Repository auswählen;
   Render liest die `render.yaml` und legt einen kostenlosen Docker-Web-Service an.
3. **Umgebungsvariablen** beim Deployment setzen (werden abgefragt, stehen
   nicht im Repository):
   - `MONGO_URI` – Verbindungszeichenfolge aus Atlas
   - `JWT_SECRET` – ein zufälliger Schlüssel mit mindestens 32 Zeichen
4. Deploy abwarten und die von Render vergebene URL oben als Live-Demo eintragen.

Hinweis: Im kostenlosen Render-Tarif fährt der Service bei Inaktivität
herunter. Der erste Aufruf nach einer Pause kann daher bis zu einer Minute
dauern (Cold Start).

## Hinweis zum Projektstand

Registrierung und Login sind vollständig umgesetzt: Passwörter werden mit BCrypt gehasht, die API ist per JWT geschützt. Das Projekt ist ein Lern- und Abschlussprojekt und keine produktiv betriebene Anwendung.
