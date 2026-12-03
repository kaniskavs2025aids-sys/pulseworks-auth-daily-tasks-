import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import Tasks from "./pages/Tasks.jsx";

// Routes picks the ONE Route whose path matches the current URL.
// Layout is a parent route: it always renders, and the matching child
// page (Home or Tasks) is injected where <Outlet /> sits inside Layout.
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        {/* index = the child shown when the URL is exactly "/" */}
        <Route index element={<Home />} />
        <Route path="tasks" element={<Tasks />} />
      </Route>
    </Routes>
  );
}
