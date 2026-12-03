import { NavLink, Outlet } from "react-router-dom";
import { LayoutDashboard, ShoppingBag, Shirt } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { to: "/", label: "Overview", icon: LayoutDashboard, end: true },
  { to: "/orders", label: "Orders", icon: ShoppingBag },
  { to: "/products", label: "Products", icon: Shirt },
];

const linkClass = ({ isActive }) =>
  cn(
    "flex items-center gap-3 px-3 py-2 text-sm transition-colors",
    isActive ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-accent hover:text-foreground"
  );

export default function Layout() {
  return (
    // Flexbox shell: sidebar + main column
    <div className="flex min-h-screen flex-col md:flex-row">
      <aside className="flex shrink-0 flex-col gap-8 border-b p-5 md:w-60 md:border-b-0 md:border-r">
        <div>
          <p className="font-display text-3xl font-bold tracking-[0.3em]">ZARA</p>
          <p className="mt-1 text-xs text-muted-foreground">Store admin</p>
        </div>
        <nav className="flex gap-1 md:flex-col">
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} className={linkClass}>
              <Icon size={16} /> {label}
            </NavLink>
          ))}
        </nav>
        <p className="mt-auto hidden text-xs text-muted-foreground md:block">Sample data. Autumn/Winter 2026.</p>
      </aside>
      <main className="min-w-0 flex-1 p-5 md:p-10">
        <Outlet />
      </main>
    </div>
  );
}
