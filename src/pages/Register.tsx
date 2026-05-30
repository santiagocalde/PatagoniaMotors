import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLanguage } from "@/store/language";
import { toast } from "sonner";

export default function Register() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const { language } = useLanguage();
  const isEn = language === "en";

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success(
        isEn ? "Account created" : "Cuenta creada", 
        { description: isEn ? "Welcome to Patagonia Motors." : "Te damos la bienvenida a Patagonia Motors." }
      );
      navigate("/");
    }, 800);
  };

  const benefits = isEn
    ? [
        "Instant financing pre-approval",
        "Stock alerts and new models",
        "No-commitment test drive",
        "Exclusive member-only offers",
      ]
    : [
        "Pre-aprobación de financiación instantánea",
        "Alertas de stock y nuevos modelos",
        "Test drive sin compromiso",
        "Ofertas exclusivas para miembros",
      ];

  return (
    <div className="container py-12 md:py-20">
      <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto items-center">
        <div className="space-y-6">
          <h1 className="font-display font-bold text-4xl md:text-5xl tracking-tight leading-tight">
            {isEn ? (
              <>
                Create your account. <br />
                <span className="text-gradient">Start driving.</span>
              </>
            ) : (
              <>
                Creá tu cuenta. <br />
                <span className="text-gradient">Empezá a manejar.</span>
              </>
            )}
          </h1>
          <p className="text-lg text-muted-foreground">
            {isEn
              ? "Register in 30 seconds and unlock the full Patagonia Motors experience."
              : "Registrate en 30 segundos y desbloqueá toda la experiencia Patagonia Motors."}
          </p>
          <ul className="space-y-3">
            {benefits.map((b) => (
              <li key={b} className="flex items-center gap-3 text-sm">
                <span className="h-5 w-5 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center shrink-0">
                  <Check className="h-3 w-3 text-primary" />
                </span>
                {b}
              </li>
            ))}
          </ul>
        </div>

        <form onSubmit={onSubmit} className="space-y-5 p-8 rounded-2xl bg-gradient-card border border-border/60">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label htmlFor="firstName">{isEn ? "First Name" : "Nombre"}</Label>
              <Input id="firstName" required placeholder="Juan" className="h-11 bg-background" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName">{isEn ? "Last Name" : "Apellido"}</Label>
              <Input id="lastName" required placeholder="Pérez" className="h-11 bg-background" />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" required placeholder="vos@ejemplo.com" className="h-11 bg-background" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">{isEn ? "Password" : "Contraseña"}</Label>
            <Input id="password" type="password" required placeholder={isEn ? "Min. 8 characters" : "Mínimo 8 caracteres"} minLength={8} className="h-11 bg-background" />
          </div>
          <Button type="submit" variant="hero" size="lg" className="w-full" disabled={loading}>
            {loading ? (isEn ? "Creating..." : "Creando...") : (isEn ? "Create Account" : "Crear cuenta")}
          </Button>
          <p className="text-center text-sm text-muted-foreground">
            {isEn ? "Already have an account?" : "¿Ya tenés cuenta?"}{" "}
            <Link to="/login" className="text-primary font-medium hover:underline">
              {isEn ? "Log In" : "Ingresá"}
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
