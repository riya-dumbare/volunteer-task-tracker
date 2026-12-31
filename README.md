# Volunteer Task Tracker

A small app for an NGO coordinator to assign tasks to volunteers and track progress.

## Features
- Login with coordinator and volunteer roles
- Coordinator creates and assigns tasks with due dates
- Volunteers see their own tasks and update status
- Status filter and overdue label

## Tech and architecture
React (Vite) client → Express REST API → MongoDB Atlas (Mongoose). Login uses JWT, and passwords are hashed with bcrypt.

- `client/`: React screens and API helper
- `server/`: models, controllers, routes, middleware, config

## Run locally
Create `server/.env`:

```
MONGO_URI=your_connection_string
JWT_SECRET=a_long_random_value
PORT=5000
```

In one terminal: `cd server`, `npm install`, `npm run dev`
In another: `cd client`, `npm install`, `npm run dev`

Accounts are created with `POST /api/auth/register` (name, email, password). All start as volunteers. To make a coordinator, change `role` in the database.

## Testing (manual)
- Register: 201. Duplicate email: 409
- Login: 200. Wrong password: 401
- Tasks without login: 401
- Coordinator creates a task: 201, lists tasks: 200

## Known limitations
- No sign-up screen
- No editing or deleting tasks
- Token is stored in localStorage
- No automated tests
- API address is hard-coded for local use

## Code0 usage
See [CODE0_LOG.md](CODE0_LOG.md).

## Screenshots