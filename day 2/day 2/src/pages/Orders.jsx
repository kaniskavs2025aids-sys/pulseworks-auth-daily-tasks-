import { useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { orders } from "@/lib/data";
import { inr } from "@/lib/utils";

const statuses = ["All", "Processing", "Shipped", "Delivered", "Returned"];
const variant = { Processing: "outline", Shipped: "secondary", Delivered: "default", Returned: "secondary" };

export default function Orders() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All");

  const rows = orders.filter(
    (o) =>
      (status === "All" || o.status === status) &&
      `${o.id} ${o.customer} ${o.city}`.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-6">
      <h1 className="font-display text-4xl font-medium">Orders</h1>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search size={16} className="absolute left-3 top-3 text-muted-foreground" />
          {/* User input is only ever rendered as text, never as HTML */}
          <Input className="pl-9" placeholder="Search order, customer, city" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        <div className="flex flex-wrap gap-2">
          {statuses.map((s) => (
            <Button key={s} size="sm" variant={status === s ? "default" : "outline"} onClick={() => setStatus(s)}>
              {s}
            </Button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto border">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="border-b bg-muted text-muted-foreground">
            <tr>
              {["Order", "Customer", "City", "Date", "Total", "Status", "Customer note"].map((h) => (
                <th key={h} className="px-4 py-3 font-medium">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y">
            {rows.map((o) => (
              <tr key={o.id}>
                <td className="px-4 py-3 font-medium">{o.id}</td>
                <td className="px-4 py-3">{o.customer}</td>
                <td className="px-4 py-3">{o.city}</td>
                <td className="px-4 py-3">{o.date}</td>
                <td className="px-4 py-3">{inr(o.total)}</td>
                <td className="px-4 py-3"><Badge variant={variant[o.status]}>{o.status}</Badge></td>
                {/* JSX auto-escapes: "<script>…" appears literally and never executes */}
                <td className="px-4 py-3 text-muted-foreground">{o.note || "—"}</td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-10 text-center text-muted-foreground">
                  No orders match. Clear the search or pick another status.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
