# Task Management Workspace

React + Vite + Tailwind CSS v4 + react-router-dom.

## Run
```bash
npm install
npm run dev
```
Open http://localhost:5173

## Push to GitHub
Create an empty repo on github.com first, then:
```bash
git init
git add .
git commit -m "Task Management Workspace"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

## How it works
- `main.jsx` wraps the app in `BrowserRouter`.
- `App.jsx` defines `Routes`: `Layout` is the parent route, `Home` (index) and `Tasks` are children.
- `Layout.jsx` has the sidebar (`NavLink`) and `<Outlet />`, where the matched child page renders.
- `NavLink` with `end` on "/" keeps Home highlighted only on the home page.
- `Tasks.jsx` fetches in `useEffect` with `async/await`, stores data in `useState`, renders rows with `.map()`, and shows Completed/Pending with a conditional.
