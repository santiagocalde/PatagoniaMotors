import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLanguage } from "@/store/language";
import { toast } from "sonner";

export default function Login() {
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
        isEn ? "Logged in successfully" : "Sesión iniciada", 
        { description: isEn ? "Welcome back." : "Bienvenido de vuelta." }
      );
      navigate("/");
    }, 700);
  };

  return (
    <div className="container py-12 md:py-20 min-h-[80vh] flex items-center justify-center">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="font-display font-bold text-4xl tracking-tight">
            {isEn ? "Welcome" : "Bienvenido"}
          </h1>
          <p className="text-muted-foreground mt-2">
            {isEn ? "Log in to your Patagonia Motors account" : "Ingresá a tu cuenta de Patagonia Motors"}
          </p>
        </div>

        <form onSubmit={onSubmit} className="space-y-5 p-8 rounded-2xl bg-gradient-card border border-border/60">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" required placeholder="vos@ejemplo.com" className="h-11 bg-background" />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between items-baseline">
              <Label htmlFor="password">
                {isEn ? "Password" : "Contraseña"}
              </Label>
              <a href="#" className="text-xs text-primary hover:underline">
                {isEn ? "Forgot?" : "¿Olvidaste?"}
              </a>
            </div>
            <Input id="password" type="password" required placeholder="••••••••" className="h-11 bg-background" />
          </div>
          <Button type="submit" variant="hero" size="lg" className="w-full" disabled={loading}>
            {loading ? (isEn ? "Logging in..." : "Ingresando...") : (isEn ? "Log In" : "Ingresar")}
          </Button>
          <p className="text-center text-sm text-muted-foreground">
            {isEn ? "Don't have an account?" : "¿No tenés cuenta?"}{" "}
            <Link to="/registro" className="text-primary font-medium hover:underline">
              {isEn ? "Register" : "Registrate"}
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
