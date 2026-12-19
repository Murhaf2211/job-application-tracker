# Job Application Tracker

Eine Full-Stack-Webanwendung zur Verwaltung von Bewerbungen: Unternehmen mit Ansprechpartner, Stellenbezeichnung, Kontaktdaten, Status, Bewerbungsdatum und Gesprächstermin erfassen, bearbeiten und nach Status (Pending / Waiting / Negative / Positive) übersichtlich in Tabellen darstellen. Ein Kalender hebt die Gesprächstermine positiv verlaufender Bewerbungen hervor.

Entstanden 2024 im Rahmen meiner Weiterbildung zum Java-Entwickler.

## Technologien

**Backend**
- Java 21, Spring Boot 3.3.4 (Spring Web, Spring Data MongoDB)
- MongoDB
- Maven, JUnit 5, Mockito, JaCoCo
- GitHub Actions (Build & SonarCloud-Analyse)

**Frontend**
- React 18 mit TypeScript, Vite
- React Router, Axios, Bootstrap / React-Bootstrap, React Calendar

## Funktionen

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
| GET | `/api/companies/{status}` | Unternehmen nach Status filtern |

## Lokal ausführen

Voraussetzungen: Java 21, Maven, Node.js/npm und eine erreichbare MongoDB.

Backend (Port 8080):

```bash
export MONGO_URI="<MongoDB-Verbindungszeichenfolge>"
cd backend
mvn spring-boot:run
```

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

## Hinweis zum Projektstand

Die Login- und Registrierungsseiten im Frontend sind als Oberfläche vorhanden; eine echte Authentifizierung ist noch nicht umgesetzt. Das Projekt ist ein Lern- und Abschlussprojekt und keine produktiv betriebene Anwendung.
