# Task App (React + Node/Express)

## Run it
    npm install
    npm run dev

Open http://localhost:5173 (React). The API runs on http://localhost:3001.

## Production
    npm run build
    npm start

Open http://localhost:3001 (Express serves the built React app).

## Notes
- Tasks are stored in memory, so they reset when the server restarts.
- API: GET/POST /api/tasks, PATCH/DELETE /api/tasks/:id
