# Student Hub (frontend)

React + Vite frontend for the Express backend.

## Run
1. `npm install`
2. Set `VITE_API_URL` in `.env` (default `http://localhost:3000`)
3. `npm run dev` → http://localhost:5173

## Backend endpoints used
- `GET  /students`      list students
- `GET  /students/:id`  one student (404 if missing)
- `POST /upload`        multipart form, field `image`, responds `{ "url": "..." }`
