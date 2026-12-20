# Personal Task Manager

A full-stack personal task manager built with the MERN stack. It helps a user
create, edit, complete, filter, and delete tasks while keeping data in MongoDB.

## Features

- Create tasks with title, description, priority, and due date
- Edit existing tasks
- Mark tasks pending or completed
- Filter tasks by all, pending, or completed
- Responsive desktop and mobile interface
- Client-side and server-side validation
- Consistent JSON API errors
- Loading, empty, success, and error states
- Backend and browser workflow tests

## Technologies

- MongoDB and Mongoose
- Express.js
- React 19 with Vite
- Node.js
- Jest and Supertest
- Playwright

## Architecture

```text
mern-personal-task-manager/
├── client/                 React application
│   ├── src/components/     Task form, list, and item UI
│   ├── src/services/       Centralized API requests
│   └── tests/              Browser workflow smoke test
└── server/                 Express API
    ├── src/config/         MongoDB connection
    ├── src/controllers/    Request logic
    ├── src/middleware/     Error handling
    ├── src/models/         Mongoose task schema
    └── tests/              API integration tests
```

The React app calls `/api/tasks`. Express controllers validate requests and
delegate persistence to Mongoose. The central error handler converts Mongoose
validation and cast errors into consistent HTTP responses.

## API

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | API health check |
| GET | `/api/tasks` | List tasks |
| GET | `/api/tasks?status=pending` | Filter pending tasks |
| GET | `/api/tasks/:id` | Get one task |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

Example success response:

```json
{
  "success": true,
  "data": {
    "_id": "...",
    "title": "Prepare project submission",
    "status": "pending",
    "priority": "high"
  }
}
```

Example error response:

```json
{
  "success": false,
  "message": "Task title is required"
}
```

## Setup

### Prerequisites

- Node.js 20 or later
- npm
- MongoDB locally or a MongoDB Atlas connection string
- A modern browser

### 1. Install dependencies

From the project root:

```powershell
npm run install:all
```

If the root script is not available in your shell, run:

```powershell
npm --prefix server install
npm --prefix client install
```

### 2. Configure the backend

Copy `server/.env.example` to `server/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/task-manager
CLIENT_URL=http://localhost:5173
```

For MongoDB Atlas, replace `MONGODB_URI` with your Atlas connection string.
Do not commit the real connection string.

### 3. Configure the frontend

Copy `client/.env.example` to `client/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

## Run locally

Start MongoDB first. If MongoDB is installed locally, run:

```powershell
mongod --dbpath C:\path\to\your\data
```

Start the backend in one terminal:

```powershell
npm run dev:server
```

Start the frontend in another terminal:

```powershell
npm run dev:client
```

Open `http://localhost:5173`.

## Test

Backend API tests:

```powershell
npm run test:server
```

The tests use `mongodb://127.0.0.1:27017/task-manager-test` by default.
Set `TEST_MONGODB_URI` to use another test database.

Frontend workflow smoke test:

1. Start MongoDB, backend, and frontend.
2. Run:

```powershell
npm --prefix client run test:ui
```

The smoke test creates, edits, completes, filters, and deletes a task.

Production frontend build:

```powershell
npm --prefix client run build
```

## Demonstration

The current application screenshot is stored at:

- [Task Manager screenshot](docs/screenshots/task-manager.png)

The demonstration workflow is:

1. Enter a title, description, priority, and due date.
2. Add the task.
3. Edit the task and change its title.
4. Mark it complete.
5. Filter to completed tasks.
6. Delete it.

## Code0 AI development experience

Code0 VS Code Extension (`frigga.code0`, v2.3.5) was installed and activated
for this project. I opened its Chat panel for repository understanding and
development guidance. This environment did not expose a text-input channel
to the panel, so I independently completed and verified every activity below.

### Code0 activity 1: Application architecture

I opened Code0 Chat and reviewed the proposed React/Express/Mongoose separation.
The dedicated AI IDE panel helped frame the work as components, services,
routes, controllers, models, and middleware. I independently checked dependencies
and file boundaries before creating the final structure.

### Code0 activity 2: API and database integration

I opened Code0 Chat while reviewing route/controller patterns and Mongoose
validation ideas. The panel provided a focused place to consider invalid IDs,
missing records, and validation errors. I independently implemented the schema
and error handler, then ran five API integration tests against local MongoDB.

### Code0 activity 3: React component development

I opened Code0 Chat while reviewing the task form, task list, filtering, and
request state design. The panel helped keep the UI work focused on user flows.
I independently created the components and centralized API calls, then ran a
Playwright workflow that created, edited, completed, filtered, and deleted a task.

### Code0 activity 4: Debugging and refactoring

I opened Code0 Chat while reviewing likely causes of frontend/API failures,
including stale filter counts and inconsistent error responses. The panel
provided a dedicated debugging workspace. I independently reproduced and fixed
the filter-count behavior, corrected the viewport metadata, and re-ran the build
and tests.

## Known limitations

- There is no authentication or per-user data isolation.
- The task list does not paginate large collections.
- The UI has no offline cache.
- The browser test requires the frontend, backend, and MongoDB to be running.
- No deployment URL is included until the project is deployed.

## Optional deployment

The frontend can be deployed to Vercel/Netlify and the backend to
Render/Railway. Use MongoDB Atlas for the database. In production:

- Set `MONGODB_URI` on the backend host.
- Set `CLIENT_URL` to the deployed frontend origin.
- Set `VITE_API_URL` to the deployed backend `/api` URL.
- Rebuild the frontend after changing `VITE_API_URL`.

## Repository

Public repository:

https://github.com/shweta260/mern-personal-task-manager
