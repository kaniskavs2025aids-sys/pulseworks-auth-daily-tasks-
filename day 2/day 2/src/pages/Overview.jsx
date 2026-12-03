import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { orders, products, weekly } from "@/lib/data";
import { inr } from "@/lib/utils";

export default function Overview() {
  const total = weekly.reduce((s, d) => s + d.revenue, 0);
  const max = Math.max(...weekly.map((d) => d.revenue));
  const lowStock = products.filter((p) => p.stock < 10);

  return (
    <div className="flex flex-col gap-10">
      <header className="flex flex-col gap-2">
        <p className="text-sm text-muted-foreground">Revenue, last 7 days</p>
        <h1 className="font-display text-5xl font-medium md:text-7xl">{inr(total)}</h1>
      </header>

      {/* Weekly revenue: flexbox bars */}
      <Card>
        <CardHeader>
          <CardTitle>Daily revenue</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex h-48 items-end gap-3">
            {weekly.map((d) => (
              <div key={d.day} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                <span className="text-xs text-muted-foreground">{Math.round(d.revenue / 1000)}k</span>
                <div className="w-full bg-primary" style={{ height: `${(d.revenue / max) * 80}%` }} />
                <span className="text-xs">{d.day}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="flex flex-col gap-6 lg:flex-row">
        <Card className="flex-1">
          <CardHeader>
            <CardTitle>Latest orders</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col divide-y">
            {orders.slice(0, 4).map((o) => (
              <div key={o.id} className="flex items-center justify-between py-3 text-sm">
                <div>
                  <p className="font-medium">{o.customer}</p>
                  <p className="text-muted-foreground">{o.id} · {o.city}</p>
                </div>
                <p>{inr(o.total)}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="flex-1">
          <CardHeader>
            <CardTitle>Restock needed</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col divide-y">
            {lowStock.map((p) => (
              <div key={p.sku} className="flex items-center justify-between py-3 text-sm">
                <p className="font-medium">{p.name}</p>
                <p>{p.stock} left</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
