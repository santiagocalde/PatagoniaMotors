import { Shield, Zap, Truck, Award, CreditCard, HeartHandshake, Wrench, Clock } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const items = [
  { icon: Shield, title: "Garantía 5 años", desc: "Cobertura mecánica y eléctrica completa, kilometraje ilimitado, sin cláusulas ocultas." },
  { icon: Zap, title: "Pre-aprobación 90s", desc: "Sistema de scoring instantáneo. Conocé tu cupo antes de elegir el modelo." },
  { icon: Truck, title: "Entrega 7 días", desc: "Logística propia en todo el país. Recibilo donde quieras, sin costos extra." },
  { icon: Award, title: "Test drive 48hs", desc: "Llevátelo el fin de semana. Si no te enamora, lo devolvés sin preguntas." },
  { icon: CreditCard, title: "Tasa 0% UVA", desc: "Planes desde 12 a 84 cuotas con tasas preferenciales para clientes registrados." },
  { icon: HeartHandshake, title: "Take it back", desc: "30 días para arrepentirte. Si no es lo tuyo, te devolvemos el 100%." },
  { icon: Wrench, title: "Service incluido", desc: "Los primeros 3 services gratis en nuestra red oficial de talleres." },
  { icon: Clock, title: "Soporte 24/7", desc: "Asistencia mecánica y legal las 24 horas, los 365 días del año." },
];

export default function Benefits() {
  return (
    <div className="container py-12 md:py-20">
      <div className="max-w-3xl mb-16">
        <p className="text-xs uppercase tracking-[0.2em] text-primary mb-3">Beneficios</p>
        <h1 className="font-display font-bold text-4xl md:text-6xl tracking-tight leading-[1.05]">
          Todo lo que esperás de la compra perfecta. <span className="text-gradient">Y más.</span>
        </h1>
        <p className="text-lg text-muted-foreground mt-6">
          Diseñamos cada paso del proceso pensando en una sola cosa: que tu próximo auto sea una decisión sin fricciones.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((b, i) => (
          <motion.div
            key={b.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
            className="p-6 rounded-xl bg-gradient-card border border-border/60 hover:border-primary/40 transition-colors"
          >
            <div className="h-12 w-12 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center mb-4">
              <b.icon className="h-5 w-5 text-primary" />
            </div>
            <h3 className="font-display font-semibold text-lg mb-2">{b.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{b.desc}</p>
          </motion.div>
        ))}
      </div>

      <div className="mt-20 text-center">
        <Button asChild variant="hero" size="xl">
          <Link to="/autos">Empezar a explorar</Link>
        </Button>
      </div>
    </div>
  );
}
