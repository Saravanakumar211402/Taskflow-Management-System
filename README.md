# TaskFlow — Task Management System

A full-stack Mini Trello built with **Spring Boot** (Java 17) + **React** + **PostgreSQL**.

---

## Project Structure

```
taskflow/
├── backend/     ← Spring Boot REST API
└── frontend/    ← React UI
```

---

## Prerequisites

| Tool | Version |
|------|---------|
| Java | 17+ |
| Maven | 3.8+ |
| Node.js | 18+ |
| PostgreSQL | 14+ |

---

## Database Setup

```sql
-- Connect to PostgreSQL and run:
CREATE DATABASE taskflow_db;
```

Then update `backend/src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/taskflow_db
spring.datasource.username=postgres
spring.datasource.password=your_password_here
```

---

## Running the Backend

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

The API starts at **http://localhost:8080**

Swagger UI: **http://localhost:8080/swagger-ui.html**

---

## Running the Frontend

```bash
cd frontend
npm install
npm start
```

The app opens at **http://localhost:3000**

---

## API Reference

### Users
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/users` | Create user |
| GET | `/api/users` | Get all users |
| GET | `/api/users/{id}` | Get user by ID |
| PUT | `/api/users/{id}` | Update user |
| DELETE | `/api/users/{id}` | Delete user |

### Projects
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/projects` | Create project |
| GET | `/api/projects` | Get all projects |
| GET | `/api/projects/{id}` | Get project by ID |
| PUT | `/api/projects/{id}` | Update project |
| DELETE | `/api/projects/{id}` | Delete project |

### Tasks
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/tasks` | Create task |
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/{id}` | Get task by ID |
| PUT | `/api/tasks/{id}` | Update task |
| DELETE | `/api/tasks/{id}` | Delete task |
| PATCH | `/api/tasks/{id}/status` | Update status |
| PATCH | `/api/tasks/{id}/assign/{userId}` | Assign user |
| GET | `/api/tasks/project/{projectId}` | Tasks by project |
| GET | `/api/tasks/user/{userId}` | Tasks by user |
| GET | `/api/tasks/status/{status}` | Tasks by status |

**Status values:** `TODO`, `IN_PROGRESS`, `DONE`  
**Priority values:** `LOW`, `MEDIUM`, `HIGH`

---

## Features

- **Dashboard** — summary stats (total projects, tasks, done, pending)
- **Projects** — create/edit/delete projects with dialog forms
- **Task Board** — Kanban board with drag & drop between columns
- **Task CRUD** — full form with status, priority, due date, project, assigned user
- **Users** — manage team members in a table view

---

## Tech Stack

**Backend:** Java 17 · Spring Boot 3 · Spring Data JPA · Hibernate · PostgreSQL · Lombok · SpringDoc (Swagger)

**Frontend:** React 18 · Material UI v5 · Axios · React Router v6 · @hello-pangea/dnd

---

## Future Enhancements

- JWT Authentication / Login-Logout
- Comments on tasks
- File attachments
- Email notifications
- Admin dashboard
