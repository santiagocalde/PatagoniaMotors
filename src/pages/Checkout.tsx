import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Check, ChevronLeft, CreditCard, Lock, Truck, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCart, formatPrice } from "@/store/cart";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const steps = ["Datos", "Envío", "Pago"];

export default function Checkout() {
  const navigate = useNavigate();
  const { items, totalPrice, clear } = useCart();
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);

  if (items.length === 0 && !done) {
    return (
      <div className="container py-32 text-center">
        <h1 className="font-display text-3xl mb-4">Tu carrito está vacío</h1>
        <Button variant="hero" onClick={() => navigate("/autos")}>Explorar autos</Button>
      </div>
    );
  }

  const next = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      toast.success("¡Compra confirmada!", { description: "Recibirás un email con los detalles." });
      clear();
      setDone(true);
    }
  };

  if (done) {
    return (
      <div className="container py-20 max-w-md mx-auto text-center">
        <div className="h-20 w-20 rounded-full bg-primary/20 border-2 border-primary mx-auto flex items-center justify-center mb-6">
          <Check className="h-10 w-10 text-primary" />
        </div>
        <h1 className="font-display font-bold text-4xl mb-3">¡Listo!</h1>
        <p className="text-muted-foreground mb-8">Tu pedido fue confirmado. Te enviamos un email con todos los detalles y los próximos pasos.</p>
        <div className="flex gap-3 justify-center">
          <Button variant="hero" onClick={() => navigate("/")}>Ir al inicio</Button>
          <Button variant="outline" onClick={() => navigate("/autos")}>Seguir comprando</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-8 md:py-12">
      <Button variant="ghost" size="sm" className="mb-6 -ml-3" onClick={() => navigate(-1)}>
        <ChevronLeft /> Volver
      </Button>

      <div className="grid lg:grid-cols-12 gap-10">
        {/* Form */}
        <div className="lg:col-span-7">
          <h1 className="font-display font-bold text-3xl md:text-4xl mb-2">Checkout</h1>
          <p className="text-muted-foreground mb-8">Pago 100% seguro, encriptado de extremo a extremo.</p>

          {/* Stepper */}
          <div className="flex items-center gap-2 mb-8">
            {steps.map((s, i) => (
              <div key={s} className="flex items-center gap-2 flex-1">
                <div className={cn(
                  "h-8 w-8 rounded-full flex items-center justify-center text-xs font-semibold border-2 transition-colors",
                  i <= step ? "bg-primary text-primary-foreground border-primary" : "bg-card text-muted-foreground border-border"
                )}>
                  {i < step ? <Check className="h-4 w-4" /> : i + 1}
                </div>
                <span className={cn("text-sm font-medium hidden sm:inline", i <= step ? "text-foreground" : "text-muted-foreground")}>{s}</span>
                {i < steps.length - 1 && <div className={cn("flex-1 h-px", i < step ? "bg-primary" : "bg-border")} />}
              </div>
            ))}
          </div>

          <form onSubmit={next} className="space-y-5 p-6 md:p-8 rounded-xl bg-gradient-card border border-border/60">
            {step === 0 && (
              <>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2"><Label>Nombre</Label><Input required placeholder="Juan" className="h-11 bg-background" /></div>
                  <div className="space-y-2"><Label>Apellido</Label><Input required placeholder="Pérez" className="h-11 bg-background" /></div>
                </div>
                <div className="space-y-2"><Label>Email</Label><Input type="email" required placeholder="vos@ejemplo.com" className="h-11 bg-background" /></div>
                <div className="space-y-2"><Label>Teléfono</Label><Input type="tel" required placeholder="+54 11 1234 5678" className="h-11 bg-background" /></div>
                <div className="space-y-2"><Label>DNI</Label><Input required placeholder="00.000.000" className="h-11 bg-background" /></div>
              </>
            )}
            {step === 1 && (
              <>
                <div className="space-y-2"><Label>Dirección</Label><Input required placeholder="Av. Siempre Viva 742" className="h-11 bg-background" /></div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2"><Label>Ciudad</Label><Input required placeholder="Buenos Aires" className="h-11 bg-background" /></div>
                  <div className="space-y-2"><Label>Código postal</Label><Input required placeholder="C1414" className="h-11 bg-background" /></div>
                </div>
                <div className="p-4 rounded-lg bg-primary/10 border border-primary/20 flex items-start gap-3">
                  <Truck className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                  <div>
                    <p className="font-medium text-sm">Entrega gratis en 7 días</p>
                    <p className="text-xs text-muted-foreground">Te contactamos para coordinar día y hora de entrega.</p>
                  </div>
                </div>
              </>
            )}
            {step === 2 && (
              <>
                <div className="space-y-2">
                  <Label>Número de tarjeta</Label>
                  <div className="relative">
                    <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input required placeholder="1234 5678 9012 3456" maxLength={19} className="h-11 bg-background pl-10" />
                  </div>
                </div>
                <div className="grid sm:grid-cols-3 gap-4">
                  <div className="space-y-2 sm:col-span-2"><Label>Vencimiento</Label><Input required placeholder="MM/AA" className="h-11 bg-background" /></div>
                  <div className="space-y-2"><Label>CVV</Label><Input required placeholder="123" maxLength={4} className="h-11 bg-background" /></div>
                </div>
                <div className="space-y-2"><Label>Titular</Label><Input required placeholder="Como figura en la tarjeta" className="h-11 bg-background" /></div>
                <div className="p-4 rounded-lg bg-card border border-border flex items-start gap-3">
                  <ShieldCheck className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                  <div>
                    <p className="font-medium text-sm">Pago seguro</p>
                    <p className="text-xs text-muted-foreground">Encriptación SSL 256-bit. Tus datos no se almacenan.</p>
                  </div>
                </div>
              </>
            )}

            <div className="flex gap-3 pt-2">
              {step > 0 && <Button type="button" variant="outline" onClick={() => setStep(step - 1)}>Atrás</Button>}
              <Button type="submit" variant="hero" size="lg" className="flex-1">
                {step === steps.length - 1 ? <><Lock /> Confirmar pago</> : "Continuar"}
              </Button>
            </div>
          </form>
        </div>

        {/* Summary */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24 p-6 rounded-xl bg-gradient-card border border-border/60">
            <h2 className="font-display font-semibold text-lg mb-4">Resumen</h2>
            <div className="space-y-3 mb-4 max-h-80 overflow-y-auto">
              {items.map((item) => (
                <div key={item.car.id} className="flex gap-3">
                  <div className="h-16 w-20 rounded-md overflow-hidden bg-secondary shrink-0">
                    <img src={item.car.image} alt={item.car.name} className="h-full w-full object-cover" loading="lazy" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm truncate">{item.car.name}</p>
                    <p className="text-xs text-muted-foreground">Cant: {item.quantity}</p>
                    <p className="text-sm font-semibold mt-1">{formatPrice(item.car.price * item.quantity)}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="space-y-2 py-4 border-t border-border/60">
              <div className="flex justify-between text-sm"><span className="text-muted-foreground">Subtotal</span><span>{formatPrice(totalPrice())}</span></div>
              <div className="flex justify-between text-sm"><span className="text-muted-foreground">Envío</span><span className="text-primary">Gratis</span></div>
            </div>
            <div className="flex justify-between items-baseline pt-4 border-t border-border/60">
              <span className="font-display font-semibold">Total</span>
              <span className="font-display font-bold text-2xl text-gradient">{formatPrice(totalPrice())}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
