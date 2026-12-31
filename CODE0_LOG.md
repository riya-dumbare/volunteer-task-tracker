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