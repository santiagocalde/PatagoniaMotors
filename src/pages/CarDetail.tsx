import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronLeft, Star, ShoppingCart, Check, Zap, Gauge, Cog, Fuel } from "lucide-react";
import { cars } from "@/data/cars";
import { useLanguage } from "@/store/language";
import { useCart, formatPrice } from "@/store/cart";
import { Button } from "@/components/ui/button";
import { TradeInEstimator } from "@/components/ai/TradeInEstimator";
import { toast } from "sonner";

export default function CarDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const car = cars.find((c) => c.id === id);
  const add = useCart((s) => s.add);
  const { language } = useLanguage();
  const isEn = language === "en";

  if (!car) {
    return (
      <div className="container py-32 text-center">
        <h1 className="font-display text-3xl mb-4">
          {isEn ? "Car not found" : "Auto no encontrado"}
        </h1>
        <Button asChild variant="hero">
          <Link to="/autos">
            {isEn ? "Back to catalog" : "Volver al catálogo"}
          </Link>
        </Button>
      </div>
    );
  }

  const handleAdd = () => {
    add(car);
    toast.success(
      isEn ? "Added to cart" : "Agregado al carrito", 
      { description: `${car.brand} ${car.name}` }
    );
  };

  const specIcons = [
    { 
      icon: Zap, 
      label: isEn ? "Power" : "Potencia", 
      value: isEn ? car.specsEn.power : car.specs.power 
    },
    { 
      icon: Gauge, 
      label: "0-100 km/h", 
      value: car.specs.acceleration 
    },
    { 
      icon: Cog, 
      label: isEn ? "Transmission" : "Transmisión", 
      value: isEn ? car.specsEn.transmission : car.specs.transmission 
    },
    { 
      icon: Fuel, 
      label: isEn ? "Fuel" : "Combustible", 
      value: isEn ? car.specsEn.fuel : car.specs.fuel 
    },
  ];

  return (
    <div className="container py-8 md:py-12">
      <Button asChild variant="ghost" size="sm" className="mb-6 -ml-3">
        <Link to="/autos">
          <ChevronLeft /> {isEn ? "Back" : "Volver"}
        </Link>
      </Button>

      <div className="grid lg:grid-cols-12 gap-10">
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-7"
        >
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-border/60 bg-gradient-card">
            <div className="absolute inset-0 bg-gradient-glow opacity-30 blur-3xl" />
            <img src={car.image} alt={`${car.brand} ${car.name}`} className="relative h-full w-full object-cover" />
          </div>
        </motion.div>

        {/* Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="lg:col-span-5 space-y-6"
        >
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs uppercase tracking-[0.2em] text-primary">
                {isEn ? car.categoryEn : car.category}
              </span>
              <span className="text-xs text-muted-foreground">· {car.year}</span>
            </div>
            <h1 className="font-display font-bold text-4xl md:text-5xl tracking-tight">{car.name}</h1>
            <p className="text-muted-foreground mt-1">{car.brand}</p>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className={`h-4 w-4 ${i < Math.floor(car.rating) ? "fill-primary text-primary" : "text-muted-foreground"}`} />
              ))}
            </div>
            <span className="text-sm font-medium">{car.rating}</span>
            <span className="text-sm text-muted-foreground">
              ({car.reviewsCount} {isEn ? "reviews" : "reseñas"})
            </span>
          </div>

          <p className="text-base text-muted-foreground leading-relaxed">
            {isEn ? car.descriptionEn : car.description}
          </p>

          <div className="p-5 rounded-xl bg-gradient-card border border-border/60">
            <div className="flex items-end justify-between mb-4">
              <div>
                <p className="text-xs uppercase tracking-wider text-muted-foreground">
                  {isEn ? "Final price" : "Precio final"}
                </p>
                <p className="font-display font-bold text-4xl text-gradient">{formatPrice(car.price)}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-primary">
                  {car.stock > 0 
                    ? (isEn ? `${car.stock} in stock` : `${car.stock} en stock`) 
                    : (isEn ? "Out of stock" : "Sin stock")}
                </p>
                <p className="text-xs text-muted-foreground">
                  {isEn ? "7-day delivery" : "Entrega 7 días"}
                </p>
              </div>
            </div>
            <Button variant="hero" size="lg" className="w-full" onClick={handleAdd} disabled={car.stock === 0}>
              <ShoppingCart /> {isEn ? "Add to cart" : "Agregar al carrito"}
            </Button>
          </div>

          {/* Spec quick stats */}
          <div className="grid grid-cols-2 gap-3">
            {specIcons.map((s) => (
              <div key={s.label} className="p-4 rounded-lg bg-card border border-border/60">
                <s.icon className="h-4 w-4 text-primary mb-2" />
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground">{s.label}</p>
                <p className="font-display font-semibold text-sm mt-0.5">{s.value}</p>
              </div>
            ))}
          </div>

          {/* Trade-in IA */}
          <TradeInEstimator carPrice={car.price} />
        </motion.div>
      </div>

      {/* Features */}
      <section className="mt-16 md:mt-24">
        <h2 className="font-display font-bold text-2xl md:text-3xl mb-6">
          {isEn ? "Standard Equipment" : "Equipamiento"}
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {(isEn ? car.featuresEn : car.features).map((f) => (
            <div key={f} className="flex items-center gap-3 p-4 rounded-lg bg-card border border-border/60">
              <Check className="h-4 w-4 text-primary shrink-0" />
              <span className="text-sm">{f}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Reviews */}
      <section className="mt-16 md:mt-24">
        <div className="flex items-end justify-between mb-6">
          <h2 className="font-display font-bold text-2xl md:text-3xl">
            {isEn ? "Reviews" : "Reseñas"}
          </h2>
          <div className="text-right">
            <p className="font-display font-bold text-3xl text-gradient">{car.rating}</p>
            <p className="text-xs text-muted-foreground">
              {car.reviewsCount} {isEn ? "reviews" : "reseñas"}
            </p>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {car.reviews.map((r, i) => (
            <div key={i} className="p-5 rounded-xl bg-card border border-border/60">
              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: r.rating }).map((_, j) => (
                  <Star key={j} className="h-3.5 w-3.5 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-sm leading-relaxed mb-4">"{r.comment}"</p>
              <div className="pt-3 border-t border-border/60 flex justify-between items-center">
                <p className="text-sm font-medium">{r.author}</p>
                <p className="text-xs text-muted-foreground">{r.date}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
