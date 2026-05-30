import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { Sparkles, ArrowRight, ArrowLeft, Loader2, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/store/language";
import { computeMatches, type MatchAnswers, type MatchResult } from "@/lib/ai-engine";
import { formatPrice } from "@/store/cart";
import { spring } from "@/hooks/useSpringPreset";
import { cn } from "@/lib/utils";

interface Props {
  open: boolean;
  onClose: () => void;
}

interface StepConfig {
  key: keyof MatchAnswers;
  title: string;
  question: string;
  options: { value: string; label: string; desc: string }[];
}

const STEPS_ES: StepConfig[] = [
  {
    key: "use",
    title: "Uso principal",
    question: "¿Para qué vas a usar el auto?",
    options: [
      { value: "ciudad", label: "Ciudad", desc: "Urbano, trayectos cortos, estacionar fácil" },
      { value: "familia", label: "Familia", desc: "Espacio, seguridad, viajes en grupo" },
      { value: "performance", label: "Performance", desc: "Velocidad, emoción, fines de semana" },
      { value: "trabajo", label: "Trabajo", desc: "Carga, todo terreno, robustez" },
      { value: "viajes", label: "Viajes largos", desc: "Confort, autonomía, ruta" },
    ],
  },
  {
    key: "budget",
    title: "Presupuesto",
    question: "¿Cuánto pensás invertir?",
    options: [
      { value: "low", label: "Hasta USD 35K", desc: "Económico y eficiente" },
      { value: "mid", label: "USD 35K – 70K", desc: "Equilibrio premium" },
      { value: "high", label: "USD 70K – 100K", desc: "Alta gama" },
      { value: "premium", label: "Más de USD 100K", desc: "Lujo y exclusividad" },
    ],
  },
  {
    key: "style",
    title: "Estética",
    question: "¿Qué estilo te representa?",
    options: [
      { value: "elegante", label: "Elegante", desc: "Sobrio, ejecutivo, atemporal" },
      { value: "deportivo", label: "Deportivo", desc: "Agresivo, dinámico, potente" },
      { value: "robusto", label: "Robusto", desc: "Imponente, todo terreno, pickup" },
      { value: "minimal", label: "Minimal", desc: "Simple, funcional, limpio" },
    ],
  },
  {
    key: "fuel",
    title: "Propulsión",
    question: "¿Preferís un tipo de motor?",
    options: [
      { value: "any", label: "Me da igual", desc: "Mostrame todas las opciones" },
      { value: "electrico", label: "Eléctrico/Híbrido", desc: "Cero emisiones, futuro" },
      { value: "combustion", label: "Combustión", desc: "Nafta o diesel tradicional" },
    ],
  },
];

const STEPS_EN: StepConfig[] = [
  {
    key: "use",
    title: "Primary Use",
    question: "What will you use the car for?",
    options: [
      { value: "ciudad", label: "City", desc: "Urban, short trips, easy parking" },
      { value: "familia", label: "Family", desc: "Space, safety, group roadtrips" },
      { value: "performance", label: "Performance", desc: "Speed, pure emotion, weekends" },
      { value: "trabajo", label: "Work", desc: "Payload, off-road capability, toughness" },
      { value: "viajes", label: "Long journeys", desc: "Comfort, driving range, highways" },
    ],
  },
  {
    key: "budget",
    title: "Budget",
    question: "How much are you willing to invest?",
    options: [
      { value: "low", label: "Up to USD 35K", desc: "Efficient and smart value" },
      { value: "mid", label: "USD 35K – 70K", desc: "Premium balance" },
      { value: "high", label: "USD 70K – 100K", desc: "High-end luxury" },
      { value: "premium", label: "Over USD 100K", desc: "Elite and exclusive class" },
    ],
  },
  {
    key: "style",
    title: "Aesthetics",
    question: "Which style represents you best?",
    options: [
      { value: "elegante", label: "Elegant", desc: "Sleek, executive, timeless" },
      { value: "deportivo", label: "Sports", desc: "Aggressive, dynamic, powerful" },
      { value: "robusto", label: "Robust", desc: "Imposing, off-road, rugged pickup" },
      { value: "minimal", label: "Minimalist", desc: "Simple, functional, clean layout" },
    ],
  },
  {
    key: "fuel",
    title: "Propulsion",
    question: "Do you prefer a specific engine type?",
    options: [
      { value: "any", label: "Doesn't matter", desc: "Show me all available options" },
      { value: "electrico", label: "Electric/Hybrid", desc: "Zero emissions, tech forward" },
      { value: "combustion", label: "Combustion", desc: "Traditional petrol or diesel" },
    ],
  },
];

export function MatchAIWizard({ open, onClose }: Props) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Partial<MatchAnswers>>({});
  const [computing, setComputing] = useState(false);
  const [results, setResults] = useState<MatchResult[] | null>(null);
  const { language } = useLanguage();
  const isEn = language === "en";

  const steps = isEn ? STEPS_EN : STEPS_ES;
  const currentStep = steps[step];
  const currentValue = answers[currentStep?.key];

  const reset = () => {
    setStep(0);
    setAnswers({});
    setResults(null);
    setComputing(false);
  };

  const handleClose = () => {
    onClose();
    setTimeout(reset, 400);
  };

  const select = async (value: string) => {
    const newAnswers = { ...answers, [currentStep.key]: value };
    setAnswers(newAnswers);

    if (step < steps.length - 1) {
      setTimeout(() => setStep(s => s + 1), 220);
    } else {
      setComputing(true);
      await new Promise(r => setTimeout(r, 1400));
      setResults(computeMatches(newAnswers as MatchAnswers, language));
      setComputing(false);
    }
  };

  const progress = ((step + (results ? 1 : 0)) / steps.length) * 100;

  const loadingPhrases = isEn
    ? ["Filtering categories...", "Calculating compatibility...", "Ranking results..."]
    : ["Filtrando categorías...", "Calculando compatibilidad...", "Rankeando resultados..."];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-background/90 backdrop-blur-md overflow-y-auto"
          role="dialog"
          aria-label="Match AI"
        >
          <div className="min-h-full flex flex-col">
            {/* Header */}
            <header className="sticky top-0 z-10 bg-glass border-b border-border/60">
              <div className="container flex items-center justify-between h-16">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-primary" />
                  <span className="font-display font-semibold text-sm">Match AI</span>
                  <span className="text-xs text-muted-foreground hidden sm:inline">
                    {isEn ? " · Find your perfect car in 30 seconds" : " · Encontrá tu auto ideal en 30 segundos"}
                  </span>
                </div>
                <Button variant="ghost" size="icon" onClick={handleClose} aria-label="Cerrar">
                  <X />
                </Button>
              </div>
              <div className="h-0.5 bg-border/40">
                <motion.div
                  className="h-full bg-gradient-primary"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={spring.gentle}
                />
              </div>
            </header>

            <div className="container flex-1 flex items-center py-[clamp(2rem,6vw,5rem)]">
              <div className="w-full max-w-3xl mx-auto">
                {!results && !computing && currentStep && (
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={spring.cinematic}
                  >
                    <p className="text-xs uppercase tracking-[0.2em] text-primary mb-3">
                      {isEn ? `Step ${step + 1} of ${steps.length} · ${currentStep.title}` : `Paso {step + 1} de {steps.length} · ${currentStep.title}`}
                    </p>
                    <h2 className="font-display font-bold text-[clamp(1.75rem,5vw,3.5rem)] leading-[1.05] tracking-tight mb-[clamp(2rem,5vw,3.5rem)]">
                      {currentStep.question}
                    </h2>

                    <div className="grid gap-3 sm:grid-cols-2">
                      {currentStep.options.map((opt, i) => (
                        <motion.button
                          key={opt.value}
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ ...spring.snappy, delay: i * 0.04 }}
                          onClick={() => select(opt.value)}
                          className={cn(
                            "group relative text-left p-5 rounded-xl border-2 transition-all overflow-hidden",
                            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                            currentValue === opt.value
                              ? "border-primary bg-primary/10"
                              : "border-border/60 bg-card hover:border-primary/50"
                          )}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <p className="font-display font-semibold text-base mb-1">{opt.label}</p>
                              <p className="text-xs text-muted-foreground leading-relaxed">{opt.desc}</p>
                            </div>
                            <div className={cn(
                              "h-6 w-6 rounded-full border-2 shrink-0 flex items-center justify-center transition-colors",
                              currentValue === opt.value ? "border-primary bg-primary" : "border-border group-hover:border-primary/50"
                            )}>
                              {currentValue === opt.value && <Check className="h-3 w-3 text-primary-foreground" />}
                            </div>
                          </div>
                        </motion.button>
                      ))}
                    </div>

                    <div className="flex justify-between items-center mt-[clamp(2rem,4vw,3rem)]">
                      <Button
                        variant="ghost"
                        onClick={() => setStep(s => Math.max(0, s - 1))}
                        disabled={step === 0}
                      >
                        <ArrowLeft /> {isEn ? "Back" : "Atrás"}
                      </Button>
                      <p className="text-xs text-muted-foreground">
                        {isEn ? "Tap an option to continue" : "Tocá una opción para avanzar"}
                      </p>
                    </div>
                  </motion.div>
                )}

                {computing && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-20"
                  >
                    <div className="relative inline-block mb-6">
                      <div className="h-20 w-20 rounded-full bg-gradient-primary opacity-20 blur-2xl absolute inset-0" />
                      <div className="relative h-20 w-20 rounded-full bg-gradient-primary flex items-center justify-center">
                        <Sparkles className="h-8 w-8 text-primary-foreground animate-pulse" />
                      </div>
                    </div>
                    <h2 className="font-display font-bold text-3xl mb-3">
                      {isEn ? "Analyzing your profile" : "Analizando tu perfil"}
                    </h2>
                    <p className="text-muted-foreground">
                      {isEn ? "Matching your answers with our catalog..." : "Cruzando tus respuestas con nuestro catálogo..."}
                    </p>
                    <div className="mt-8 max-w-xs mx-auto space-y-2">
                      {loadingPhrases.map((s, i) => (
                        <motion.div
                          key={s}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.4 }}
                          className="flex items-center gap-2 text-sm text-muted-foreground"
                        >
                          <Loader2 className="h-3 w-3 animate-spin text-primary" />
                          {s}
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {results && (
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={spring.cinematic}
                  >
                    <p className="text-xs uppercase tracking-[0.2em] text-primary mb-3">
                      {isEn ? "Your matches" : "Tus matches"}
                    </p>
                    <h2 className="font-display font-bold text-[clamp(1.75rem,5vw,3.5rem)] leading-[1.05] tracking-tight mb-3">
                      {isEn ? (
                        <>These 3 are <span className="text-gradient">for you</span>.</>
                      ) : (
                        <>Estos 3 son <span className="text-gradient">para vos</span>.</>
                      )}
                    </h2>
                    <p className="text-muted-foreground mb-[clamp(2rem,4vw,3rem)]">
                      {isEn ? "Ranked by compatibility with your profile." : "Rankeados por compatibilidad con tu perfil."}
                    </p>

                    <div className="space-y-4">
                      {results.map((r, i) => {
                        const carCategory = isEn ? r.car.categoryEn : r.car.category;
                        return (
                          <motion.div
                            key={r.car.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ ...spring.cinematic, delay: i * 0.1 }}
                            className="group relative overflow-hidden rounded-2xl border border-border/60 bg-gradient-card hover:border-primary/40 transition-colors"
                          >
                            <div className="grid md:grid-cols-[280px_1fr] gap-0">
                              <div className="relative aspect-[4/3] md:aspect-auto overflow-hidden bg-secondary">
                                <img src={r.car.image} alt={r.car.name} className="h-full w-full object-cover" />
                                <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-background/90 backdrop-blur text-[11px] font-semibold">
                                  #{i + 1} · {Math.min(99, Math.round(r.score))}% match
                                </div>
                              </div>
                              <div className="p-5 md:p-6 flex flex-col">
                                <div className="flex items-start justify-between gap-3 mb-3">
                                  <div>
                                    <p className="text-xs text-muted-foreground uppercase tracking-wider">{r.car.brand} · {carCategory}</p>
                                    <h3 className="font-display font-bold text-2xl mt-0.5">{r.car.name}</h3>
                                  </div>
                                  <p className="font-display font-bold text-xl text-gradient shrink-0">{formatPrice(r.car.price)}</p>
                                </div>
                                <ul className="space-y-1.5 mb-4 flex-1">
                                  {r.reasons.map((reason, j) => (
                                    <li key={j} className="flex items-start gap-2 text-sm text-muted-foreground">
                                      <Check className="h-3.5 w-3.5 text-primary mt-0.5 shrink-0" />
                                      <span>{reason}</span>
                                    </li>
                                  ))}
                                </ul>
                                <Button asChild variant={i === 0 ? "hero" : "glass"} size="sm" className="w-full sm:w-auto">
                                  <Link to={`/autos/${r.car.id}`} onClick={handleClose}>
                                    {isEn ? "View details" : "Ver detalle"} <ArrowRight />
                                  </Link>
                                </Button>
                              </div>
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>

                    <div className="flex justify-center mt-8">
                      <Button variant="ghost" onClick={reset}>
                        {isEn ? "Retake questionnaire" : "Repetir cuestionario"}
                      </Button>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
