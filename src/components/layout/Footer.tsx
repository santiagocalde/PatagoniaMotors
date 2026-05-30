import { Link } from "react-router-dom";
import { Instagram, Twitter, Youtube } from "lucide-react";
import { useLanguage } from "@/store/language";
import logo from "@/assets/logo.png";

export function Footer() {
  const { language } = useLanguage();

  return (
    <footer className="border-t border-border/60 bg-card/30 mt-24">
      <div className="container py-16 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <Link to="/" className="flex items-center gap-2 mb-4">
            <img src={logo} alt="Patagonia Motors Logo" className="h-8 w-auto object-contain rounded-md" />
            <span className="font-display font-bold text-lg uppercase">
              PATAGONIA <span className="text-primary">MOTORS</span>
            </span>
          </Link>
          <p className="text-muted-foreground max-w-md text-sm leading-relaxed">
            {language === "es"
              ? "Redefiniendo la experiencia de compra automotriz. Autos premium seleccionados, financiación a medida y entrega llave en mano en menos de 7 días."
              : "Redefining the car buying experience. Hand-picked premium cars, tailored financing, and turn-key delivery in under 7 days."}
          </p>
          <div className="flex gap-2 mt-6">
            {[Instagram, Twitter, Youtube].map((Icon, i) => (
              <a key={i} href="#" className="h-10 w-10 rounded-md border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors" aria-label="Social">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-display font-semibold mb-4 text-sm">
            {language === "es" ? "Catálogo" : "Catalog"}
          </h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/autos" className="hover:text-primary transition-colors">{language === "es" ? "Todos los autos" : "All Cars"}</Link></li>
            <li><Link to="/autos?cat=Deportivo" className="hover:text-primary transition-colors">{language === "es" ? "Deportivos" : "Sports"}</Link></li>
            <li><Link to="/autos?cat=SUV" className="hover:text-primary transition-colors">SUVs</Link></li>
            <li><Link to="/autos?cat=Sedán" className="hover:text-primary transition-colors">{language === "es" ? "Sedanes" : "Sedans"}</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-semibold mb-4 text-sm">
            {language === "es" ? "Empresa" : "Company"}
          </h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/beneficios" className="hover:text-primary transition-colors">{language === "es" ? "Beneficios" : "Benefits"}</Link></li>
            <li><a href="#" className="hover:text-primary transition-colors">{language === "es" ? "Sobre nosotros" : "About us"}</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">{language === "es" ? "Contacto" : "Contact"}</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">{language === "es" ? "Términos" : "Terms"}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border/60">
        <div className="container py-6 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-muted-foreground">
          <p>© 2026 Patagonia Motors. {language === "es" ? "Todos los derechos reservados." : "All rights reserved."}</p>
          <div className="flex items-center gap-4">
            <p>
              {language === "es"
                ? "Hecho con precisión en Argentina 🇦🇷"
                : "Crafted with precision in Argentina 🇦🇷"}
            </p>
            <div className="h-3 w-px bg-border hidden sm:block" />
            <p className="hover:text-primary transition-all font-semibold">
              {language === "es"
                ? "Creado por Upcoded"
                : "Created by Upcoded"}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
