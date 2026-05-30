import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { useCart, formatPrice } from "@/store/cart";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useNavigate } from "react-router-dom";

export function CartDrawer() {
  const { items, isOpen, setOpen, updateQty, remove, totalPrice } = useCart();
  const navigate = useNavigate();

  return (
    <Sheet open={isOpen} onOpenChange={setOpen}>
      <SheetContent className="w-full sm:max-w-md flex flex-col bg-background border-border">
        <SheetHeader>
          <SheetTitle className="font-display text-xl">Tu carrito</SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center gap-4">
            <div className="h-16 w-16 rounded-full bg-secondary flex items-center justify-center">
              <ShoppingBag className="h-7 w-7 text-muted-foreground" />
            </div>
            <div>
              <p className="font-medium">Tu carrito está vacío</p>
              <p className="text-sm text-muted-foreground mt-1">Explorá nuestro catálogo</p>
            </div>
            <Button variant="hero" onClick={() => { setOpen(false); navigate("/autos"); }}>
              Ver autos
            </Button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto -mx-6 px-6 py-4 space-y-4">
              {items.map((item) => (
                <div key={item.car.id} className="flex gap-3 p-3 rounded-lg bg-card border border-border/60">
                  <div className="h-20 w-24 rounded-md overflow-hidden bg-secondary shrink-0">
                    <img src={item.car.image} alt={item.car.name} className="h-full w-full object-cover" loading="lazy" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-display font-semibold text-sm truncate">{item.car.name}</p>
                    <p className="text-xs text-muted-foreground mb-2">{item.car.brand} · {item.car.category}</p>
                    <p className="font-semibold text-sm">{formatPrice(item.car.price)}</p>
                  </div>
                  <div className="flex flex-col items-end justify-between">
                    <button onClick={() => remove(item.car.id)} className="text-muted-foreground hover:text-destructive transition-colors" aria-label="Eliminar">
                      <Trash2 className="h-4 w-4" />
                    </button>
                    <div className="flex items-center gap-1 bg-secondary rounded-md">
                      <button onClick={() => updateQty(item.car.id, item.quantity - 1)} className="h-7 w-7 flex items-center justify-center hover:text-primary" aria-label="Restar">
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="text-sm font-medium w-6 text-center">{item.quantity}</span>
                      <button onClick={() => updateQty(item.car.id, item.quantity + 1)} disabled={item.quantity >= item.car.stock} className="h-7 w-7 flex items-center justify-center hover:text-primary disabled:opacity-30" aria-label="Sumar">
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-border pt-4 space-y-4">
              <div className="flex justify-between items-baseline">
                <span className="text-muted-foreground">Total</span>
                <span className="font-display text-2xl font-bold text-gradient">{formatPrice(totalPrice())}</span>
              </div>
              <Button variant="hero" size="lg" className="w-full" onClick={() => { setOpen(false); navigate("/checkout"); }}>
                Finalizar compra
              </Button>
              <p className="text-xs text-center text-muted-foreground">Pago 100% seguro · Envío gratis</p>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
