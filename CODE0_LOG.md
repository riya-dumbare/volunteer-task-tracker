# Code0 Development Log

**Project:** Volunteer Task Tracker (MERN)

## Activity 1: Understanding the server setup
- What I asked: Explain what server/server.js does, without changing files.
- What Code0 said: It sets up Express with CORS and JSON parsing, has a health route, and uses port 5000 by default. It had no database or auth yet.
- What I checked: Compared the explanation with my code and opened /api/health.
- Outcome: Understood the base server before adding MongoDB.

## Activity 2: Model validation review
- What I asked: Review User.js and Task.js for missing validation, without changing files.
- What Code0 found: A stray "ss" in User.js, and missing email format and length checks.
- What I checked: Code0 called the "ss" a syntax error, but it would be a ReferenceError. I loaded both models after fixing them.
- What I changed: Added email format and length limits. Left password, due date and user checks for the API.
- Outcome: Both models load with stricter validation.

## Activity 3: Authentication security review
- What I asked: Review the auth controller, routes and server.js for security and error handling, without changing files.
- What Code0 found: Missing password field, no JWT_SECRET startup check, no rate limiting, and a point about error messages.
- What I checked: Tested register (201), login (200), wrong password (401) and duplicate email (409). I also noticed role was missing from the response.
- What I changed: Restored password and role, added the JWT_SECRET check and rate limiting. Left error messages as they were.
- Outcome: Register and login work with rate limiting.

### 4. Task API review
- Asked: Review the task controller, routes and auth middleware for authorization and validation bugs.
- Code0 found: A past date written as "Dec 31 2025" was accepted.
- Verified: Reproduced it (201), fixed it, and tested again (400).
- Outcome: Due dates must now be real dates in YYYY-MM-DD format.