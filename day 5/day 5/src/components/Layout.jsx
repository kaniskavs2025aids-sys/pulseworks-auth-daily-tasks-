import { NavLink, Outlet } from "react-router-dom";

// NavLink gives us an `isActive` flag. We use it to switch Tailwind classes,
// so the link for the page currently on screen is highlighted.
const linkClass = ({ isActive }) =>
  `block rounded-lg px-4 py-2 text-sm font-medium transition ${
    isActive
      ? "bg-indigo-600 text-white shadow"
      : "text-slate-300 hover:bg-slate-800 hover:text-white"
  }`;

export default function Layout() {
  return (
    <div className="flex min-h-screen bg-slate-100">
      {/* Sidebar - stays on screen for every page */}
      <aside className="w-60 shrink-0 bg-slate-900 p-5">
        <h1 className="mb-8 text-xl font-bold text-white">TaskSpace</h1>
        <nav className="space-y-2">
          {/* `end` makes "/" active ONLY on the exact home URL.
              Without it, "/" would match every route and Home
              would stay highlighted on the Tasks page too. */}
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>
          <NavLink to="/tasks" className={linkClass}>
            Tasks
          </NavLink>
        </nav>
      </aside>

      {/* Main area - the matched child route renders here */}
      <main className="flex-1 p-8">
        <Outlet />
      </main>
    </div>
  );
}
