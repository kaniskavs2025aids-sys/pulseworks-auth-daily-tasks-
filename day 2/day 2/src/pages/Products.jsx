import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { products } from "@/lib/data";
import { inr } from "@/lib/utils";

export default function Products() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="font-display text-4xl font-medium">Products</h1>
      <div className="grid gap-px sm:grid-cols-2 xl:grid-cols-3">
        {products.map((p) => (
          <Card key={p.sku} className="flex flex-col">
            <div className="h-48" style={{ backgroundColor: p.color }} aria-hidden="true" />
            <CardContent className="flex flex-col gap-2 pt-4">
              <div className="flex items-start justify-between gap-2">
                <p className="font-medium">{p.name}</p>
                {p.stock < 10 && <Badge variant="outline">Low stock</Badge>}
              </div>
              <p className="text-sm text-muted-foreground">{p.category} · {p.sku}</p>
              <div className="flex items-center justify-between text-sm">
                <span>{inr(p.price)}</span>
                <span className="text-muted-foreground">{p.stock} in stock</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
