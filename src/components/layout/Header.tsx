import { Link, NavLink, useNavigate } from "react-router-dom";
import { ShoppingCart, Search, Menu, X, User, Sparkles } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/store/cart";
import { useLanguage } from "@/store/language";
import logo from "@/assets/logo.png";
import { cn } from "@/lib/utils";

interface Props {
  onOpenMatch: () => void;
}

export function Header({ onOpenMatch }: Props) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const totalItems = useCart((s) => s.totalItems());
  const setCartOpen = useCart((s) => s.setOpen);
  const { language, toggleLanguage } = useLanguage();

  const navItems = [
    { to: "/", label: language === "es" ? "Inicio" : "Home" },
    { to: "/autos", label: language === "es" ? "Autos" : "Cars" },
    { to: "/comparador", label: language === "es" ? "Comparador" : "Compare" },
    { to: "/beneficios", label: language === "es" ? "Beneficios" : "Benefits" },
  ];

  return (
    <header className="sticky top-0 z-40 bg-glass border-b border-border/60">
      <div className="container flex h-16 items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-2 group">
          <img src={logo} alt="Patagonia Motors Logo" className="h-8 w-auto object-contain rounded-md" />
          <span className="font-display font-bold text-lg tracking-tight uppercase">
            PATAGONIA <span className="text-primary">MOTORS</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                cn(
                  "px-3 py-2 text-sm font-medium rounded-md transition-colors",
                  isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          {/* Language Selector Switcher Button */}
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={toggleLanguage} 
            className="h-9 px-2.5 font-bold text-xs border border-border/60 hover:bg-glass rounded-md mr-1"
            title={language === "es" ? "Switch to English" : "Cambiar a Español"}
          >
            {language === "es" ? "ES" : "EN"}
          </Button>

          <Button
            variant="glass"
            size="sm"
            onClick={onOpenMatch}
            className="hidden md:inline-flex h-9 mr-1"
          >
            <Sparkles className="h-3.5 w-3.5" /> Match AI
          </Button>
          <Button variant="ghost" size="icon" onClick={() => navigate("/autos")} aria-label="Buscar">
            <Search />
          </Button>
          <Button variant="ghost" size="icon" onClick={() => navigate("/login")} aria-label="Cuenta" className="hidden sm:inline-flex">
            <User />
          </Button>
          <Button variant="ghost" size="icon" onClick={() => setCartOpen(true)} aria-label="Carrito" className="relative">
            <ShoppingCart />
            {totalItems > 0 && (
              <span className="absolute -top-0.5 -right-0.5 h-5 w-5 text-[10px] font-semibold bg-primary text-primary-foreground rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Button>
          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menú">
            {mobileOpen ? <X /> : <Menu />}
          </Button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-border/60 bg-background">
          <nav className="container py-4 flex flex-col gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  cn(
                    "px-4 py-3 text-base font-medium rounded-md",
                    isActive ? "bg-secondary text-primary" : "text-muted-foreground"
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Button
              variant="glass"
              size="sm"
              className="mt-2"
              onClick={() => { setMobileOpen(false); onOpenMatch(); }}
            >
              <Sparkles className="h-3.5 w-3.5" /> Probar Match AI
            </Button>
            <div className="pt-2 mt-2 border-t border-border/60 flex gap-2">
              <Button variant="outline" size="sm" className="flex-1" onClick={() => { setMobileOpen(false); navigate("/login"); }}>
                {language === "es" ? "Ingresar" : "Login"}
              </Button>
              <Button variant="hero" size="sm" className="flex-1" onClick={() => { setMobileOpen(false); navigate("/registro"); }}>
                {language === "es" ? "Crear cuenta" : "Register"}
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
