# Volunteer Task Tracker

A small app for an NGO coordinator to assign tasks to volunteers and track progress.

## Features
- Login with coordinator and volunteer roles
- Coordinator creates and assigns tasks with due dates
- Volunteers see their own tasks and update status
- Status filter and overdue label
- New users can sign up as volunteers

## Tech and architecture
React (Vite) client → Express REST API → MongoDB Atlas (Mongoose). Login uses JWT, and passwords are hashed with bcrypt.

- `client/`: React screens and API helper
- `server/`: models, controllers, routes, middleware, config

## Run locally
Requires Node.js and a MongoDB Atlas cluster.

`git clone https://github.com/riya-dumbare/volunteer-task-tracker.git`

Run `npm install` in `server` before running the seed script.
Create `server/.env`:

```
MONGO_URI=your_connection_string
JWT_SECRET=a_long_random_value
PORT=5000
```

In one terminal: `cd server`, `npm install`, `npm run dev`
In another: `cd client`, `npm install`, `npm run dev`

Run `node seed.js` inside `server` to create demo accounts (local testing only):
- Coordinator: coord@example.com / testpass123
- Volunteer: vol@example.com / testpass123

New users can sign up in the app as volunteers.

## Testing (manual)
- Register: 201. Duplicate email: 409
- Login: 200. Wrong password: 401
- Tasks without login: 401
- Coordinator creates a task: 201, lists tasks: 200
- Past due date written as "Dec 31 2025": 400
- In the browser: volunteer sees no task form and can change task status

## Known limitations
- No editing or deleting tasks
- Token is stored in localStorage
- No automated tests
- API address is hard-coded for local use

## Code0 usage
I used the Code0 VS Code extension to understand the server code and to review the models, authentication and task APIs. I asked it not to change files, checked its findings myself and made the edits by hand.
### 1. Understanding the server setup
- Asked: Explain what server/server.js does, without changing files.
- Code0 said: It sets up Express with CORS and JSON parsing, a health route and port 5000 by default, with no database or auth yet.
- Verified: Compared it with my code and opened /api/health.
- Outcome: Understood the base server before adding MongoDB.

### 2. Model validation review
- Asked: Review User.js and Task.js for missing validation.
- Code0 found: A stray "ss" in User.js, and missing email format and length checks.
- Verified: It called the "ss" a syntax error, but it would be a ReferenceError. I loaded both models after fixing them.
- Outcome: Added email format and length limits.

### 3. Authentication security review
- Asked: Review the auth controller, routes and server.js for security and error handling.
- Code0 found: A missing password field, no JWT_SECRET startup check, no rate limiting, and a point about error messages.
- Verified: Tested register (201), login (200), wrong password (401) and duplicate email (409).
- Outcome: Restored the password field, added the secret check and rate limiting, and left error messages as they were.

### 4. Task API review
- Asked: Review the task controller, routes and auth middleware for authorization and validation bugs.
- Code0 found: A past date written as "Dec 31 2025" was accepted.
- Verified: Reproduced it (201), fixed it, and tested again (400).
- Outcome: Due dates must now be real dates in YYYY-MM-DD format.

## Screenshots
![Login](docs/login.png)
![Coordinator dashboard](docs/coordinator.png)
![Volunteer dashboard](docs/volunteer.png)