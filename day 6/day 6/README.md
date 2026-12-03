# pulseworks-frontend

User Management frontend (React + Vite).

## Run

```
cd pulseworks-frontend
npm install
npm run dev
```

Backend must be running at `http://localhost:5000/api/users`
(change `API_URL` at the top of `src/App.jsx` if needed).

## Structure

```
pulseworks-frontend/
  index.html
  package.json
  vite.config.js
  src/
    App.jsx     - create, fetch, delete users (useState + useEffect)
    App.css
    main.jsx
```

## API used

- GET    /api/users        -> fetch all users
- POST   /api/users        -> create user { fullName, email, age, role }
- DELETE /api/users/:id    -> delete user
