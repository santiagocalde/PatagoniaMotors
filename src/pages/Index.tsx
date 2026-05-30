import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useOutletContext } from "react-router-dom";
import { 
  ArrowRight, Shield, Zap, Truck, Award, ChevronRight, Star, 
  Sparkles, Scale, MessageSquare, MapPin, Clock, Code, Cpu, Database, Layers, CreditCard 
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { CarCard } from "@/components/cars/CarCard";
import { cars } from "@/data/cars";
import { useLanguage } from "@/store/language";
import heroCar from "@/assets/hero-car.jpg";
import camaroDeportivo from "@/assets/camaro-deportivo.png";
import { spring } from "@/hooks/useSpringPreset";
import type { OutletContext } from "@/components/layout/Layout";

const Index = () => {
  const { language } = useLanguage();
  const isEn = language === "en";
  const featured = cars.slice(0, 3);
  const ctx = useOutletContext<OutletContext | undefined>();
  const openMatch = ctx?.openMatch ?? (() => {});

  const [activeShowroom, setActiveShowroom] = useState<number>(0);
  const [activeCarIdx, setActiveCarIdx] = useState<number>(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveCarIdx((prev) => (prev + 1) % cars.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const glowColors: Record<string, string> = {
    "1": "#dc2626", // Hilux
    "2": "#2563eb", // Cronos
    "3": "#10b981", // Peugeot 208
    "4": "#e2a857", // Taos
    "5": "#4b5563", // Ranger
    "6": "#f59e0b", // Mustang
    "7": "#dc2626", // Camaro
  };

  const handleAIClick = (accent: string) => {
    if (accent === "match") openMatch();
    if (accent === "concierge") {
      document.querySelector<HTMLButtonElement>('[aria-label="Abrir concierge IA"]')?.click();
    }
  };

  const benefits = [
    {
      icon: Shield,
      title: isEn ? "5-Year Warranty" : "Garantía 5 años",
      desc: isEn ? "Full mechanical and electrical coverage with no fine print." : "Cobertura total mecánica y eléctrica sin letra chica."
    },
    {
      icon: Zap,
      title: isEn ? "Instant Financing" : "Financiación instantánea",
      desc: isEn ? "Pre-approval in 90 seconds, interest rates starting from 0% UVA." : "Pre-aprobación en 90 segundos, tasas desde 0% UVA."
    },
    {
      icon: Truck,
      title: isEn ? "7-Day Delivery" : "Entrega en 7 días",
      desc: isEn ? "Receive it at your home or pick it up at the nearest showroom." : "Recibilo en casa o retiralo en el showroom más cercano."
    },
    {
      icon: Award,
      title: isEn ? "Free Test Drive" : "Test drive sin cargo",
      desc: isEn ? "Try it for 48 hours before you decide. No commitments." : "Probalo 48hs antes de decidir. Sin compromisos."
    },
  ];

  const aiFeatures = [
    {
      icon: Sparkles,
      title: isEn ? "Car Matcher" : "Match de Auto",
      desc: isEn ? "Answer 4 quick questions and our assistant will recommend the 3 perfect cars for your lifestyle." : "Respondé 4 preguntas y nuestro asistente te recomienda los 3 autos perfectos para tu perfil.",
      cta: isEn ? "Try Matcher" : "Probar Match",
      accent: "match",
    },
    {
      icon: Scale,
      title: isEn ? "Smart Comparison" : "Comparador inteligente",
      desc: isEn ? "Choose up to 3 models side-by-side and get a clear verdict with pros, cons, and key specs." : "Elegí hasta 3 modelos y obtené un veredicto claro con pros, contras y especificaciones.",
      cta: isEn ? "Go to Compare" : "Ir al comparador",
      accent: "comparator",
    },
    {
      icon: MessageSquare,
      title: isEn ? "24/7 Virtual Advisor" : "Asesor Virtual 24/7",
      desc: isEn ? "Chat with our virtual assistant about financing, models, delivery, or schedule a test drive instantly." : "Chateá con nuestro asistente sobre financiación, modelos, entrega o agendá un test drive al instante.",
      cta: isEn ? "Talk to an Advisor" : "Hablar con un Asesor",
      accent: "concierge",
    },
  ];

  const showrooms = [
    {
      city: "Puerto Madero, CABA",
      address: "Av. Alicia Moreau de Justo 1540",
      type: isEn ? "Boutique & Hypercars" : "Boutique y Superdeportivos",
      hours: isEn ? "Mon - Sat: 9:00 AM - 8:00 PM" : "Lun a Sáb: 09:00 a 20:00 hs",
      phone: "+54 11 4893-9000",
    },
    {
      city: "Nordelta, Tigre",
      address: "Centro Comercial Nordelta, Local 45",
      type: isEn ? "Family SUVs & Premium Pickups" : "SUVs Familiares y Pickups Premium",
      hours: isEn ? "Mon - Sun: 10:00 AM - 9:00 PM" : "Lun a Dom: 10:00 a 21:00 hs",
      phone: "+54 11 4871-3100",
    },
    {
      city: "San Martín de los Andes, Neuquén",
      address: "Av. San Martín 820",
      type: isEn ? "Off-Road & Adventure Experience" : "Experiencia Off-Road y Aventura",
      hours: isEn ? "Mon - Sat: 9:00 AM - 7:00 PM" : "Lun a Sáb: 09:00 a 19:00 hs",
      phone: "+54 2972 42-5500",
    },
  ];

  const exclusiveServices = [
    {
      icon: Shield,
      title: isEn ? "Authorized Official Service" : "Taller Oficial Especializado",
      desc: isEn 
        ? "Keep your vehicle in pristine condition with certified technicians, high-tech diagnostics, and 100% original OEM parts."
        : "Mantené tu vehículo en estado impecable con técnicos certificados por fábrica, diagnóstico computarizado y repuestos 100% genuinos.",
    },
    {
      icon: CreditCard,
      title: isEn ? "Bespoke Premium Financing" : "Financiación Premium a Medida",
      desc: isEn 
        ? "Tailored credit lines, premium leasing solutions, and exclusive bank partnerships to facilitate a seamless purchase."
        : "Créditos prendarios exclusivos, planes de leasing corporativo y convenios bancarios preferenciales adaptados a tu estructura financiera.",
    },
    {
      icon: Award,
      title: isEn ? "Patagonia VIP Experience" : "Experiencia Patagonia VIP",
      desc: isEn 
        ? "Unlock members-only access to private track days, professional driving academies, and scenic off-road cordillera tours."
        : "Accedé a eventos de pista privados, clínicas de conducción deportiva avanzada y travesías off-road exclusivas por la cordillera.",
    },
    {
      icon: Truck,
      title: isEn ? "Secure Nationwide Delivery" : "Entrega de Seguridad Nacional",
      desc: isEn 
        ? "We ship your new car in specialized enclosed flatbeds directly to your doorstep anywhere in Argentina, fully insured."
        : "Despachamos tu auto en camiones cerrados de alta seguridad directamente a tu domicilio en cualquier punto del país, 100% asegurado.",
    },
  ];

  const testimonials = [
    {
      name: "Sofía Martínez",
      role: isEn ? "Bought a Taos SUV" : "Compró un Taos SUV",
      rating: 5,
      text: isEn 
        ? "The process was flawless. From the website to delivery, everything was clear and fast. The car is spectacular."
        : "El proceso fue impecable. Desde la web hasta la entrega, todo claro y rápido. El auto es espectacular."
    },
    {
      name: "Diego Torres",
      role: isEn ? "Bought a Camaro SS" : "Compró un Camaro SS",
      rating: 5,
      text: isEn
        ? "I tried the test drive over the weekend and didn't return it. The after-sales service is on another level."
        : "Probé el test drive un fin de semana y no lo devolví. La atención post-venta es de otro nivel."
    },
    {
      name: "Lucía Fernández",
      role: isEn ? "Bought a Peugeot 208" : "Compró un Peugeot 208",
      rating: 5,
      text: isEn
        ? "My first car. They advised me without pressure, and the financing process was much simpler than at any bank."
        : "Mi primer auto. Me asesoraron sin presión y la financiación fue mucho más simple que en cualquier banco."
    },
  ];

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero pointer-events-none" />
        <div className="container relative pt-[clamp(2.5rem,6vw,5rem)] pb-[clamp(3rem,8vw,8rem)]">
          <div className="grid lg:grid-cols-12 gap-[clamp(2rem,5vw,4rem)] items-center">
            <div className="lg:col-span-6 space-y-[clamp(1.25rem,2.5vw,2rem)]">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={spring.cinematic}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-glass border border-primary/30 text-xs"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse-glow" />
                <span className="text-muted-foreground">
                  {isEn ? "2026 Models" : "Modelos 2026"}
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...spring.cinematic, delay: 0.08 }}
                className="font-display font-bold text-[clamp(2.75rem,7vw,5.5rem)] leading-[0.95] tracking-[-0.025em]"
              >
                {isEn ? (
                  <>
                    The next car<br />
                    is not bought.<br />
                    <span className="text-gradient">It's chosen.</span>
                  </>
                ) : (
                  <>
                    El próximo auto<br />
                    no se compra.<br />
                    <span className="text-gradient">Se elige.</span>
                  </>
                )}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...spring.cinematic, delay: 0.16 }}
                className="text-[clamp(1rem,1.2vw,1.125rem)] text-muted-foreground max-w-lg leading-relaxed"
              >
                {isEn 
                  ? "Curated catalog, transparent financing, and personalized assistance guiding you from vehicle selection to delivery in 7 days."
                  : "Catálogo curado, financiación transparente y asistencia personalizada que te guía desde la elección hasta la entrega en 7 días."}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...spring.cinematic, delay: 0.24 }}
                className="flex flex-wrap gap-3"
              >
                <Button asChild variant="hero" size="xl">
                  <Link to="/autos">
                    {isEn ? "Explore catalog" : "Explorar catálogo"} <ArrowRight />
                  </Link>
                </Button>
                <Button variant="glass" size="xl" onClick={openMatch}>
                  <Sparkles /> {isEn ? "Virtual Advisor" : "Asistente Virtual"}
                </Button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.5 }}
                className="flex items-center gap-6 pt-4"
              >
                <div>
                  <p className="font-display font-bold text-2xl">12K+</p>
                  <p className="text-xs text-muted-foreground">
                    {isEn ? "Happy clients" : "Clientes felices"}
                  </p>
                </div>
                <div className="h-10 w-px bg-border" />
                <div>
                  <p className="font-display font-bold text-2xl">4.9★</p>
                  <p className="text-xs text-muted-foreground">
                    {isEn ? "Average rating" : "Rating promedio"}
                  </p>
                </div>
                <div className="h-10 w-px bg-border" />
                <div>
                  <p className="font-display font-bold text-2xl">7 {isEn ? "days" : "días"}</p>
                  <p className="text-xs text-muted-foreground">
                    {isEn ? "Max delivery time" : "Entrega máxima"}
                  </p>
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ ...spring.cinematic, delay: 0.2 }}
              className="lg:col-span-6 relative"
            >
              <div className="absolute inset-0 bg-gradient-glow blur-3xl opacity-60" />
              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-border/60 shadow-elevated">
                <img src={heroCar} alt="RAM 1500 Rebel 2026" width={1920} height={1080} className="h-full w-full object-cover" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* AI FEATURES */}
      <section className="container py-[clamp(3rem,7vw,6rem)]">
        <div className="max-w-2xl mb-[clamp(2rem,4vw,3rem)]">
          <p className="text-xs uppercase tracking-[0.2em] text-primary mb-3 inline-flex items-center gap-2">
            <Sparkles className="h-3 w-3" /> {isEn ? "Smart Assistance" : "Asistencia Inteligente"}
          </p>
          <h2 className="font-display font-bold text-[clamp(2rem,5vw,4rem)] leading-[1.02] tracking-tight">
            {isEn ? (
              <>
                Three tools that<br />no other dealership has.
              </>
            ) : (
              <>
                Tres herramientas que<br />ningún concesionario tiene.
              </>
            )}
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {aiFeatures.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ ...spring.cinematic, delay: i * 0.08 }}
              className="group relative p-[clamp(1.25rem,2vw,1.75rem)] rounded-2xl bg-gradient-card border border-border/60 hover:border-primary/40 transition-colors overflow-hidden"
            >
              <div className="absolute -top-12 -right-12 h-40 w-40 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/20 transition-colors" />
              <div className="relative">
                <div className="h-12 w-12 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center mb-5">
                  <f.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-display font-bold text-xl mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5">{f.desc}</p>
                {f.accent === "comparator" ? (
                  <Button asChild variant="ghost" size="sm" className="-ml-3">
                    <Link to="/comparador">{f.cta} <ArrowRight /></Link>
                  </Button>
                ) : (
                  <Button variant="ghost" size="sm" className="-ml-3" onClick={() => handleAIClick(f.accent)}>
                    {f.cta} <ArrowRight />
                  </Button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FEATURED */}
      <section className="container py-[clamp(3rem,7vw,6rem)]">
        <div className="flex items-end justify-between mb-[clamp(1.5rem,3vw,2.5rem)] gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-primary mb-2">
              {isEn ? "Featured" : "Destacados"}
            </p>
            <h2 className="font-display font-bold text-[clamp(2rem,5vw,4rem)] leading-[1.02] tracking-tight">
              {isEn ? "Top Picks" : "Los más elegidos"}
            </h2>
          </div>
          <Button asChild variant="ghost" className="hidden sm:inline-flex">
            <Link to="/autos">
              {isEn ? "View all" : "Ver todos"} <ChevronRight />
            </Link>
          </Button>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((c, i) => <CarCard key={c.id} car={c} index={i} />)}
        </div>
      </section>

      {/* CINEMATIC SHOWROOM EXPERIENCE */}
      <section className="container py-[clamp(3rem,7vw,6rem)] border-t border-border/40">
        <div className="text-center mb-10">
          <p className="text-xs uppercase tracking-[0.2em] text-primary mb-2">
            {isEn ? "Virtual Showroom" : "Exhibición Virtual"}
          </p>
          <h2 className="font-display font-bold text-[clamp(2rem,3.5vw,3rem)] leading-[1.02] tracking-tight">
            {isEn ? "Exclusive Cinematic Fleet." : "Nuestra Flota Cinematográfica."}
          </h2>
        </div>

        <div className="relative overflow-hidden bg-gradient-card border border-border/60 rounded-3xl p-6 md:p-10 flex flex-col items-center justify-center min-h-[480px]">
          {/* Radial ambient glow behind active car */}
          <div 
            className="absolute inset-0 transition-all duration-1000 opacity-25 blur-3xl pointer-events-none"
            style={{ 
              background: `radial-gradient(circle, ${glowColors[cars[activeCarIdx].id] || "#e2a857"} 0%, transparent 60%)` 
            }} 
          />

          {/* Active Car Title & Brand Overlay at the top center */}
          <div className="text-center space-y-1 relative z-10 mb-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCarIdx}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.3 }}
              >
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">{cars[activeCarIdx].brand}</p>
                <h3 className="font-display font-bold text-3xl md:text-4xl tracking-tight text-foreground">{cars[activeCarIdx].name}</h3>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Large Image Container */}
          <div className="relative aspect-[16/9] w-full max-w-[800px] flex items-center justify-center p-2 group z-10">
            {/* Sleek metallic reflection effect */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-3xl z-10">
              <div className="w-1/2 h-full bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-12 translate-x-[-150%] group-hover:translate-x-[250%] transition-transform duration-1000 ease-out" />
            </div>

            <AnimatePresence mode="wait">
              <motion.img
                key={activeCarIdx}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                src={cars[activeCarIdx].image}
                alt={cars[activeCarIdx].name}
                className="h-full w-full object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.85)] transition-all duration-700 ease-in-out"
              />
            </AnimatePresence>
          </div>

          {/* Centered navigation and details action at the bottom */}
          <div className="flex items-center justify-center gap-6 mt-8 relative z-10 w-full max-w-md">
            <button
              onClick={() => setActiveCarIdx((prev) => (prev - 1 + cars.length) % cars.length)}
              className="h-12 w-12 rounded-full border border-border/60 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-border transition-colors bg-card/40 backdrop-blur-sm shadow hover:scale-105"
              aria-label="Previous Car"
            >
              <ChevronRight className="rotate-180 h-5 w-5" />
            </button>

            <Button asChild size="lg" className="px-8 shadow hover:scale-105 transition-all">
              <Link to={`/autos?id=${cars[activeCarIdx].id}`}>
                {isEn ? "View Details" : "Ver Detalles"} <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>

            <button
              onClick={() => setActiveCarIdx((prev) => (prev + 1) % cars.length)}
              className="h-12 w-12 rounded-full border border-border/60 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-border transition-colors bg-card/40 backdrop-blur-sm shadow hover:scale-105"
              aria-label="Next Car"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </section>

      {/* REALISTIC SHOWROOMS DIRECTORY */}
      <section className="container py-[clamp(3rem,7vw,6rem)] border-t border-border/40">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-5">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-primary mb-2">
                {isEn ? "Physical Locations" : "Sucursales Físicas"}
              </p>
              <h2 className="font-display font-bold text-[clamp(2rem,4vw,3.5rem)] leading-[1.02] tracking-tight">
                {isEn ? "Visit our Showrooms." : "Conocé nuestros Showrooms."}
              </h2>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {isEn
                ? "Experience our premium fleet in person. Take a test drive, secure expert guidance, and custom financing details at any of our exclusive locations in Argentina."
                : "Vení a sentir la potencia en persona. Realizá pruebas de manejo, recibí asesoría personalizada y definí tu financiación a medida en nuestros showrooms exclusivos."}
            </p>

            <div className="space-y-2">
              {showrooms.map((sh, idx) => (
                <button
                  key={sh.city}
                  onClick={() => setActiveShowroom(idx)}
                  className={cn(
                    "w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between",
                    activeShowroom === idx 
                      ? "border-primary bg-primary/5 text-foreground shadow-sm"
                      : "border-border/60 bg-card/50 text-muted-foreground hover:text-foreground hover:border-border"
                  )}
                >
                  <div>
                    <p className="font-display font-semibold text-sm text-foreground">{sh.city}</p>
                    <p className="text-xs mt-0.5">{sh.type}</p>
                  </div>
                  <ChevronRight className={cn("h-4 w-4 shrink-0 transition-transform", activeShowroom === idx && "text-primary translate-x-0.5")} />
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <motion.div
              key={activeShowroom}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={spring.gentle}
              className="p-6 rounded-2xl bg-gradient-card border border-border/60 relative overflow-hidden space-y-6"
            >
              <div className="absolute inset-0 bg-gradient-glow opacity-25 blur-3xl pointer-events-none" />
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border/40">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-full bg-primary/20 border border-primary/30 text-primary">
                    {showrooms[activeShowroom].type}
                  </span>
                  <h3 className="font-display font-bold text-2xl mt-3">{showrooms[activeShowroom].city}</h3>
                </div>
                <div className="flex items-center gap-2 text-xs text-emerald-400 font-semibold bg-emerald-400/10 border border-emerald-400/20 px-3 py-1 rounded-full w-fit">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  {isEn ? "Open Now" : "Abierto Ahora"}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs uppercase tracking-wider text-muted-foreground">{isEn ? "Address" : "Dirección"}</p>
                      <p className="text-sm font-medium mt-0.5">{showrooms[activeShowroom].address}</p>
                      <p className="text-xs text-muted-foreground">Buenos Aires, Argentina</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs uppercase tracking-wider text-muted-foreground">{isEn ? "Hours" : "Horario"}</p>
                      <p className="text-sm font-medium mt-0.5">{showrooms[activeShowroom].hours}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">{isEn ? "Phone Contact" : "Contacto Telefónico"}</p>
                    <p className="text-lg font-display font-semibold mt-1 text-gradient">{showrooms[activeShowroom].phone}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">{isEn ? "Services Available" : "Servicios Disponibles"}</p>
                    <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                      {isEn 
                        ? "✓ Personalized test drives, instant credit approval, physical vehicle appraisal, VIP refreshments."
                        : "✓ Test drives, aprobación de créditos UVA instantánea, tasación presencial de usados, salón VIP."}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <Button variant="hero" size="sm" className="w-full sm:w-auto" asChild>
                  <a href={`tel:${showrooms[activeShowroom].phone.replace(/\s+/g, "")}`}>
                    {isEn ? "Call to Schedule Visit" : "Llamar para Reservar Turno"}
                  </a>
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section id="beneficios" className="container py-[clamp(3rem,7vw,6rem)] border-t border-border/40">
        <div className="max-w-2xl mb-[clamp(2rem,4vw,3rem)]">
          <p className="text-xs uppercase tracking-[0.2em] text-primary mb-2">
            {isEn ? "Why Patagonia Motors" : "Por qué Patagonia Motors"}
          </p>
          <h2 className="font-display font-bold text-[clamp(2rem,5vw,4rem)] leading-[1.02] tracking-tight">
            {isEn 
              ? "An experience crafted for you."
              : "Una experiencia diseñada para vos."}
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...spring.snappy, delay: i * 0.06 }}
              className="p-6 rounded-xl bg-gradient-card border border-border/60 hover:border-primary/40 transition-colors group"
            >
              <div className="h-12 w-12 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <b.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-display font-semibold text-lg mb-2">{b.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{b.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* EXCLUSIVE SERVICES EXPERIENCE */}
      <section className="container py-[clamp(3rem,7vw,6rem)] border-t border-border/40">
        <div className="relative overflow-hidden rounded-2xl border border-border/60 bg-gradient-card p-6 md:p-10">
          <div className="absolute inset-0 bg-gradient-glow opacity-20 blur-3xl pointer-events-none" />
          <div className="relative grid lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs text-primary font-semibold">
                <Award className="h-3 w-3" />
                <span>{isEn ? "PATAGONIA CLUB & SERVICES" : "SERVICIOS Y CLUB PATAGONIA"}</span>
              </div>
              <h2 className="font-display font-bold text-3xl md:text-4xl tracking-tight leading-tight">
                {isEn ? "Bespoke services for elite car owners." : "Servicios exclusivos para clientes de élite."}
              </h2>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {isEn 
                  ? "At Patagonia Motors, purchasing a vehicle is just the beginning of a lifetime relationship. From certified mechanical care to track days at Argentina's premier circuits, we offer absolute peace of mind and luxury experiences."
                  : "En Patagonia Motors, adquirir un vehículo es solo el comienzo de una relación para toda la vida. Desde el cuidado mecánico certificado hasta días de pista en los circuitos más importantes del país, brindamos tranquilidad absoluta y experiencias de lujo."}
              </p>
              <div className="pt-2 flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs text-emerald-400 font-semibold uppercase tracking-wider">
                  {isEn ? "Official Post-Sales Active" : "Servicios Postventa Activos"}
                </span>
              </div>
            </div>

            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
              {exclusiveServices.map((service) => (
                <div 
                  key={service.title}
                  className="p-5 rounded-xl border border-border/40 bg-card/40 backdrop-blur-sm space-y-3 hover:border-primary/30 transition-all hover:bg-card/75 group"
                >
                  <div className="h-10 w-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/20 transition-all">
                    <service.icon className="h-5 w-5 text-primary" />
                  </div>
                  <h4 className="font-display font-bold text-base">{service.title}</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">{service.desc}</p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="container py-[clamp(3rem,7vw,6rem)] border-t border-border/40">
        <div className="max-w-2xl mb-[clamp(2rem,4vw,3rem)]">
          <p className="text-xs uppercase tracking-[0.2em] text-primary mb-2">
            {isEn ? "Testimonials" : "Testimonios"}
          </p>
          <h2 className="font-display font-bold text-[clamp(2rem,5vw,4rem)] leading-[1.02] tracking-tight">
            {isEn ? "What our clients say." : "Lo que dicen nuestros clientes."}
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...spring.snappy, delay: i * 0.08 }}
              className="p-6 rounded-xl bg-card border border-border/60"
            >
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="h-4 w-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-sm leading-relaxed mb-6">"{t.text}"</p>
              <div className="pt-4 border-t border-border/60">
                <p className="font-semibold text-sm">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container py-[clamp(3rem,7vw,6rem)]">
        <div className="relative overflow-hidden rounded-2xl border border-border/60 bg-gradient-card p-[clamp(2rem,5vw,4rem)] text-center">
          <div className="absolute inset-0 bg-gradient-hero opacity-50" />
          <div className="relative">
            <h2 className="font-display font-bold text-[clamp(2rem,5vw,4rem)] leading-[1.05] mb-4 max-w-2xl mx-auto">
              {isEn ? (
                <>
                  Your next car<br /><span className="text-gradient">is waiting for you.</span>
                </>
              ) : (
                <>
                  Tu próximo auto<br /><span className="text-gradient">te está esperando.</span>
                </>
              )}
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto mb-8">
              {isEn 
                ? "Create your account to unlock exclusive offers, stock alerts, and pre-approved financing options."
                : "Creá tu cuenta y desbloqueá ofertas exclusivas, alertas de stock y financiación pre-aprobada."}
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Button asChild variant="hero" size="xl">
                <Link to="/registro">
                  {isEn ? "Create free account" : "Crear cuenta gratis"}
                </Link>
              </Button>
              <Button asChild variant="glass" size="xl">
                <Link to="/autos">
                  {isEn ? "Continue exploring" : "Seguir explorando"}
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Index;
