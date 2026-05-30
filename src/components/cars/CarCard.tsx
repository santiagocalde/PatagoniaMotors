import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Car } from "@/data/cars";
import { useLanguage } from "@/store/language";
import { formatPrice } from "@/store/cart";

interface Props { car: Car; index?: number }

export function CarCard({ car, index = 0 }: Props) {
  const { language } = useLanguage();
  const isEn = language === "en";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link
        to={`/autos/${car.id}`}
        className="group relative block overflow-hidden rounded-xl bg-gradient-card border border-border/60 hover-lift"
      >
        <div className="absolute top-3 left-3 z-10 flex gap-2">
          <span className="text-[10px] uppercase tracking-wider font-semibold px-2.5 py-1 rounded-full bg-glass border border-border/60 text-muted-foreground">
            {isEn ? car.categoryEn : car.category}
          </span>
          {car.stock <= 3 && (
            <span className="text-[10px] uppercase tracking-wider font-semibold px-2.5 py-1 rounded-full bg-primary/20 border border-primary/40 text-primary">
              {isEn ? `Only ${car.stock} left` : `Últimas ${car.stock}`}
            </span>
          )}
        </div>

        <div className="aspect-[4/3] overflow-hidden bg-secondary">
          <img
            src={car.image}
            alt={`${car.brand} ${car.name}`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>

        <div className="p-5 space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">{car.brand} · {car.year}</p>
              <h3 className="font-display font-bold text-lg leading-tight mt-0.5 group-hover:text-primary transition-colors">{car.name}</h3>
            </div>
            <div className="flex items-center gap-1 text-xs">
              <Star className="h-3 w-3 fill-primary text-primary" />
              <span className="font-medium">{car.rating}</span>
            </div>
          </div>

          <div className="flex items-end justify-between pt-2 border-t border-border/60">
            <div>
              <p className="text-[10px] uppercase text-muted-foreground tracking-wider">
                {isEn ? "From" : "Desde"}
              </p>
              <p className="font-display font-bold text-xl text-gradient">{formatPrice(car.price)}</p>
            </div>
            <span className="text-xs text-muted-foreground">
              {isEn ? car.specsEn.power : car.specs.power}
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
