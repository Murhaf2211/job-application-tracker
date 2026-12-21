**English** · [Deutsch](README.de.md) · [العربية](README.ar.md)

# Job Application Tracker

A full-stack web application for managing job applications: record companies with a contact person, job title, contact details, status, application date and interview date, edit them, and view them clearly in tables grouped by status (Pending / Waiting / Negative / Positive). A calendar highlights the interview dates of applications that are progressing positively.

Created in 2024 as part of my further training as a Java developer.

The user interface is available in English (default), German and Arabic, switchable in the navigation bar.

## Technologies

**Backend**
- Java 21, Spring Boot 3.3.4 (Spring Web, Spring Security, Spring Data MongoDB)
- JWT authentication, BCrypt password hashing
- MongoDB
- Maven, JUnit 5, Mockito, JaCoCo
- GitHub Actions (build & SonarCloud analysis)

**Frontend**
- React 18 with TypeScript, Vite
- React Router, Axios, Bootstrap / React-Bootstrap, React Calendar

## Features

- Registration and login with JWT; the companies API is only reachable with a valid token
- Create, edit and delete companies (CRUD via a REST API)
- Clear tables, separated by application status
- Calendar view with highlighted interview dates
- Link to look up the company's address in Google Maps
- Unit tests for the backend service layer

## REST API

| Method | Path | Description |
|---|---|---|
| GET | `/api/companies` | Get all companies |
| POST | `/api/companies` | Create a new company |
| PUT | `/api/companies/{id}` | Update a company |
| DELETE | `/api/companies/{id}` | Delete a company |
| GET | `/api/companies/status/{status}` | Filter companies by status |
| POST | `/api/register` | Register a new user (public, returns a JWT) |
| POST | `/api/login` | Log in (public, returns a JWT) |

## Running locally

Prerequisites: Java 21, Maven, Node.js/npm and a reachable MongoDB.

Backend (port 8080):

```bash
export MONGO_URI="<MongoDB connection string>"
export JWT_SECRET="<random secret, at least 32 characters>"
cd backend
mvn spring-boot:run
```

`JWT_SECRET` is required: without a key of at least 32 characters the backend will not start. Optionally, `JWT_EXPIRATION_MS` sets the token lifetime in milliseconds (default: 24 hours).

Frontend (Vite dev server, forwards `/api` requests to `localhost:8080`):

```bash
cd frontend
npm install
npm run dev
```

Backend tests:

```bash
cd backend
mvn test
```

## Live demo / deployment

**Live demo:** https://job-application-tracker-ql55.onrender.com (free Render plan – the first visit after inactivity can take up to a minute, cold start)

The application runs as a single Docker service: the Spring Boot backend serves the built React UI as static files and provides the REST API under `/api/**` at the same time. No separate frontend host and no CORS setup are needed. The database is a free MongoDB Atlas cluster, hosting is the free Render plan.

### Deployment steps

1. **MongoDB Atlas:** Create a free cluster (M0), create a database user and allow access under *Network Access* (for the demo `0.0.0.0/0`, since Render has no fixed IPs). Copy the connection string (`mongodb+srv://...`).
2. **Render:** Register at [render.com](https://render.com), connect GitHub and choose *New → Blueprint*. Select this repository; Render reads `render.yaml` and creates a free Docker web service.
3. **Environment variables** set during deployment (prompted, not stored in the repository):
   - `MONGO_URI` – connection string from Atlas
   - `JWT_SECRET` – a random key of at least 32 characters
4. Wait for the deploy and enter the URL assigned by Render above as the live demo.

Note: On the free Render plan the service shuts down when inactive. The first visit after a pause can therefore take up to a minute (cold start).

## Project status note

Registration and login are fully implemented: passwords are hashed with BCrypt and the API is protected by JWT. This project is a learning and graduation project, not a production-operated application. Companies are currently shared across users (no per-user scoping yet).
