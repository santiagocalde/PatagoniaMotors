import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { Plus, X, Sparkles, Loader2, Trophy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cars, type Car } from "@/data/cars";
import { useLanguage } from "@/store/language";
import { compareVerdict, streamText } from "@/lib/ai-engine";
import { formatPrice } from "@/store/cart";
import { spring } from "@/hooks/useSpringPreset";
import { cn } from "@/lib/utils";

export default function Comparator() {
  const [selected, setSelected] = useState<Car[]>([]);
  const [showPicker, setShowPicker] = useState(false);
  const [verdict, setVerdict] = useState<ReturnType<typeof compareVerdict> | null>(null);
  const [streaming, setStreaming] = useState("");
  const [pending, setPending] = useState(false);
  const { language } = useLanguage();
  const isEn = language === "en";

  const toggle = (car: Car) => {
    if (selected.find(c => c.id === car.id)) {
      setSelected(s => s.filter(c => c.id !== car.id));
    } else if (selected.length < 3) {
      setSelected(s => [...s, car]);
    }
    setVerdict(null);
    setStreaming("");
  };

  const remove = (id: string) => {
    setSelected(s => s.filter(c => c.id !== id));
    setVerdict(null);
    setStreaming("");
  };

  const analyze = async () => {
    if (selected.length < 2) return;
    setPending(true);
    setStreaming("");
    setVerdict(null);
    await new Promise(r => setTimeout(r, 900));
    const result = compareVerdict(selected, language);
    let acc = "";
    for await (const chunk of streamText(result.verdict, 20)) {
      acc += chunk;
      setStreaming(acc);
    }
    setVerdict(result);
    setPending(false);
  };

  return (
    <div className="container py-[clamp(2.5rem,6vw,5rem)]">
      <div className="mb-[clamp(2rem,4vw,3rem)] max-w-3xl">
        <p className="text-xs uppercase tracking-[0.2em] text-primary mb-3 inline-flex items-center gap-2">
          <Sparkles className="h-3 w-3" /> {isEn ? "AI Comparator" : "Comparador IA"}
        </p>
        <h1 className="font-display font-bold text-[clamp(2.25rem,6vw,4.5rem)] leading-[0.98] tracking-tight">
          {isEn ? (
            <>
              Compare up to 3 models<br /><span className="text-gradient">and let the AI decide.</span>
            </>
          ) : (
            <>
              Compará hasta 3 modelos<br /><span className="text-gradient">y dejá que la IA decida.</span>
            </>
          )}
        </h1>
        <p className="text-muted-foreground mt-4 text-[clamp(0.95rem,1vw,1.0625rem)] max-w-xl leading-relaxed">
          {isEn
            ? "Choose the cars you're considering. Our AI analyzes price, performance, equipment, and actual customer ratings to give you a clear verdict."
            : "Elegí los autos que estás dudando. Nuestra IA analiza precio, performance, equipamiento y valoración real de clientes para darte un veredicto claro."}
        </p>
      </div>

      {/* Slots */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mb-8">
        {[0, 1, 2].map(i => {
          const car = selected[i];
          return (
            <motion.div
              key={i}
              layout
              transition={spring.cinematic}
              className={cn(
                "relative aspect-[4/3] rounded-xl border-2 border-dashed overflow-hidden",
                car ? "border-primary/40 bg-gradient-card" : "border-border bg-card/50"
              )}
            >
              {car ? (
                <>
                  <img src={car.image} alt={car.name} className="absolute inset-0 h-full w-full object-cover opacity-40" />
                  <div className="relative h-full p-4 flex flex-col justify-between bg-gradient-to-t from-background via-background/60 to-transparent">
                    <div className="flex justify-end">
                      <button
                        onClick={() => remove(car.id)}
                        className="h-8 w-8 rounded-full bg-background/80 backdrop-blur flex items-center justify-center hover:bg-destructive hover:text-destructive-foreground transition-colors"
                        aria-label={isEn ? `Remove ${car.name}` : `Quitar ${car.name}`}
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider">{car.brand}</p>
                      <p className="font-display font-bold text-lg leading-tight">{car.name}</p>
                      <p className="text-sm text-gradient font-semibold mt-1">{formatPrice(car.price)}</p>
                    </div>
                  </div>
                </>
              ) : (
                <button
                  onClick={() => setShowPicker(true)}
                  className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                  aria-label={isEn ? "Add car" : "Agregar auto"}
                >
                  <div className="h-12 w-12 rounded-full border-2 border-current flex items-center justify-center">
                    <Plus className="h-5 w-5" />
                  </div>
                  <span className="text-sm">{isEn ? "Add Car" : "Agregar auto"}</span>
                </button>
              )}
            </motion.div>
          );
        })}
      </div>

      {selected.length >= 2 && !verdict && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-center mb-8">
          <Button variant="hero" size="lg" onClick={analyze} disabled={pending}>
            {pending ? (
              <><Loader2 className="animate-spin" /> {isEn ? "Analyzing..." : "Analizando…"}</>
            ) : (
              <><Sparkles /> {isEn ? "Generate AI Verdict" : "Generar veredicto IA"}</>
            )}
          </Button>
        </motion.div>
      )}

      {/* Streaming verdict */}
      {(streaming || verdict) && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={spring.cinematic}
          className="mb-12 p-[clamp(1.5rem,3vw,2.5rem)] rounded-2xl bg-gradient-card border border-primary/30"
        >
          <div className="flex items-center gap-2 mb-3">
            <Trophy className="h-4 w-4 text-primary" />
            <p className="text-xs uppercase tracking-[0.2em] text-primary">
              {isEn ? "Patagonia AI Verdict" : "Veredicto Patagonia AI"}
            </p>
          </div>
          <p className="text-[clamp(1rem,1.4vw,1.25rem)] leading-relaxed">
            {renderRich(streaming || (verdict?.verdict ?? ""))}
            {pending && <span className="inline-block w-1.5 h-5 ml-1 bg-primary align-middle animate-pulse" />}
          </p>
        </motion.div>
      )}

      {/* Pros/Cons table */}
      {verdict && verdict.bullets.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...spring.cinematic, delay: 0.2 }}
          className="grid gap-4 md:grid-cols-3 mb-12"
        >
          {verdict.bullets.map(b => (
            <div
              key={b.car.id}
              className={cn(
                "p-5 rounded-xl border bg-card",
                b.car.id === verdict.winner.id ? "border-primary shadow-glow" : "border-border/60"
              )}
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">{b.car.brand}</p>
                  <p className="font-display font-bold text-lg">{b.car.name}</p>
                </div>
                {b.car.id === verdict.winner.id && (
                  <span className="text-[10px] uppercase tracking-wider font-semibold px-2 py-1 rounded-full bg-primary/20 text-primary">
                    {isEn ? "Recommended" : "Recomendado"}
                  </span>
                )}
              </div>

              {b.pros.length > 0 && (
                <div className="mb-3">
                  <p className="text-[11px] uppercase tracking-wider text-primary mb-2">
                    {isEn ? "Pros" : "A favor"}
                  </p>
                  <ul className="space-y-1.5">
                    {b.pros.map((p, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <Check className="h-3.5 w-3.5 text-primary mt-0.5 shrink-0" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {b.cons.length > 0 && (
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-muted-foreground mb-2">
                    {isEn ? "Cons" : "A considerar"}
                  </p>
                  <ul className="space-y-1.5">
                    {b.cons.map((c, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <X className="h-3.5 w-3.5 mt-0.5 shrink-0" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <Button asChild variant="glass" size="sm" className="w-full mt-4">
                <Link to={`/autos/${b.car.id}`}>
                  {isEn ? "View details" : "Ver detalle"}
                </Link>
              </Button>
            </div>
          ))}
        </motion.div>
      )}

      {/* Specs comparison table */}
      {selected.length >= 2 && (
        <div className="overflow-x-auto rounded-2xl border border-border/60">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-secondary/50">
                <th className="text-left p-4 font-display font-semibold">
                  {isEn ? "Specification" : "Especificación"}
                </th>
                {selected.map(c => (
                  <th key={c.id} className="text-left p-4 font-display font-semibold min-w-[160px]">{c.name}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                [isEn ? "Price" : "Precio", (c: Car) => formatPrice(c.price)],
                [isEn ? "Power" : "Potencia", (c: Car) => isEn ? c.specsEn.power : c.specs.power],
                ["0-100 km/h", (c: Car) => c.specs.acceleration],
                [isEn ? "Top Speed" : "Velocidad máx.", (c: Car) => c.specs.topSpeed],
                [isEn ? "Fuel" : "Combustible", (c: Car) => isEn ? c.specsEn.fuel : c.specs.fuel],
                [isEn ? "Transmission" : "Transmisión", (c: Car) => isEn ? c.specsEn.transmission : c.specs.transmission],
                ["Stock", (c: Car) => `${c.stock} u.`],
                ["Rating", (c: Car) => `${c.rating}★ (${c.reviewsCount})`],
              ].map(([label, fn], i) => (
                <tr key={label as string} className={i % 2 ? "bg-card/40" : ""}>
                  <td className="p-4 text-muted-foreground border-t border-border/40">{label as string}</td>
                  {selected.map(c => (
                    <td key={c.id} className="p-4 font-medium border-t border-border/40">{(fn as (c: Car) => string)(c)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {selected.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">
          <p>
            {isEn ? "Start by adding at least 2 cars to compare." : "Empezá agregando al menos 2 autos para comparar."}
          </p>
        </div>
      )}

      {/* Picker modal */}
      <AnimatePresence>
        {showPicker && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowPicker(false)}
              className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={spring.cinematic}
              className="fixed inset-x-4 top-[5vh] bottom-[5vh] sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 sm:w-[90%] sm:max-w-3xl bg-card border border-border/80 rounded-2xl z-50 overflow-hidden flex flex-col shadow-elevated"
            >
              <div className="flex items-center justify-between p-4 border-b border-border/60">
                <h3 className="font-display font-semibold">
                  {isEn ? "Choose a Car" : "Elegí un auto"}
                </h3>
                <Button variant="ghost" size="icon" onClick={() => setShowPicker(false)}><X /></Button>
              </div>
              <div className="overflow-y-auto p-4 grid gap-3 sm:grid-cols-2">
                {cars.map(car => {
                  const isSelected = !!selected.find(c => c.id === car.id);
                  const specsPower = isEn ? car.specsEn.power : car.specs.power;
                  return (
                    <button
                      key={car.id}
                      onClick={() => { toggle(car); if (selected.length < 2) setShowPicker(false); }}
                      disabled={!isSelected && selected.length >= 3}
                      className={cn(
                        "flex items-center gap-3 p-3 rounded-xl border text-left transition-all disabled:opacity-40",
                        isSelected ? "border-primary bg-primary/10" : "border-border/60 bg-background hover:border-primary/40"
                      )}
                    >
                      <img src={car.image} alt={car.name} className="h-14 w-20 rounded-md object-cover" />
                      <div className="flex-1 min-w-0">
                        <p className="font-display font-semibold text-sm">{car.name}</p>
                        <p className="text-xs text-muted-foreground">{specsPower} · {formatPrice(car.price)}</p>
                      </div>
                      {isSelected && <Check className="h-4 w-4 text-primary shrink-0" />}
                    </button>
                  );
                })}
              </div>
              <div className="p-4 border-t border-border/60 flex justify-between items-center">
                <p className="text-xs text-muted-foreground">
                  {selected.length}/3 {isEn ? "selected" : "seleccionados"}
                </p>
                <Button variant="hero" size="sm" onClick={() => setShowPicker(false)}>
                  {isEn ? "Done" : "Listo"}
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

function renderRich(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((p, i) =>
    p.startsWith("**") && p.endsWith("**")
      ? <strong key={i} className="text-foreground font-semibold">{p.slice(2, -2)}</strong>
      : <span key={i} className="text-muted-foreground">{p}</span>
  );
}
