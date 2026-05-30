import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Loader2, ChevronDown, TrendingDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useLanguage } from "@/store/language";
import { estimateTradeIn, type TradeInInput, formatARS } from "@/lib/ai-engine";
import { spring } from "@/hooks/useSpringPreset";
import { cn } from "@/lib/utils";

interface Props {
  carPrice: number;
}

export function TradeInEstimator({ carPrice }: Props) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<TradeInInput>({
    brand: "",
    model: "",
    year: 2020,
    km: 60000,
    condition: "bueno",
  });
  const [computing, setComputing] = useState(false);
  const [result, setResult] = useState<{ value: number; explanation: string } | null>(null);
  const { language } = useLanguage();
  const isEn = language === "en";

  const update = <K extends keyof TradeInInput>(k: K, v: TradeInInput[K]) =>
    setForm(f => ({ ...f, [k]: v }));

  const submit = async () => {
    if (!form.brand.trim() || !form.model.trim()) return;
    setComputing(true);
    setResult(null);
    await new Promise(r => setTimeout(r, 1100));
    setResult(estimateTradeIn(form, language));
    setComputing(false);
  };

  const finalPrice = result ? carPrice - result.value : carPrice;

  const condLabels: Record<TradeInInput["condition"], string> = {
    excelente: isEn ? "Excellent" : "Excelente",
    bueno: isEn ? "Good" : "Bueno",
    regular: isEn ? "Regular" : "Regular",
  };

  return (
    <div className="rounded-xl border border-border/60 overflow-hidden bg-card">
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center justify-between p-4 hover:bg-secondary/30 transition-colors text-left"
        aria-expanded={open}
      >
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
            <TrendingDown className="h-4 w-4 text-primary" />
          </div>
          <div>
            <p className="font-display font-semibold text-sm">
              {isEn ? "AI Trade-in Estimator" : "Tasador IA · Trade-in"}
            </p>
            <p className="text-xs text-muted-foreground">
              {isEn ? "Estimate your used car value and apply it as a discount" : "Estimá tu auto usado y descontalo del precio"}
            </p>
          </div>
        </div>
        <ChevronDown className={cn("h-4 w-4 text-muted-foreground transition-transform", open && "rotate-180")} />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={spring.gentle}
            className="overflow-hidden"
          >
            <div className="p-4 pt-0 space-y-3 border-t border-border/40">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] uppercase tracking-wider text-muted-foreground mb-1.5 block">
                    {isEn ? "Brand" : "Marca"}
                  </label>
                  <Input
                    value={form.brand}
                    onChange={(e) => update("brand", e.target.value)}
                    placeholder={isEn ? "e.g., Toyota" : "Ej: Toyota"}
                    className="h-10 bg-background"
                  />
                </div>
                <div>
                  <label className="text-[11px] uppercase tracking-wider text-muted-foreground mb-1.5 block">
                    {isEn ? "Model" : "Modelo"}
                  </label>
                  <Input
                    value={form.model}
                    onChange={(e) => update("model", e.target.value)}
                    placeholder={isEn ? "e.g., Corolla" : "Ej: Corolla"}
                    className="h-10 bg-background"
                  />
                </div>
                <div>
                  <label className="text-[11px] uppercase tracking-wider text-muted-foreground mb-1.5 block">
                    {isEn ? "Year" : "Año"}
                  </label>
                  <Input
                    type="number"
                    min={1990}
                    max={2026}
                    value={form.year}
                    onChange={(e) => update("year", parseInt(e.target.value) || 2020)}
                    className="h-10 bg-background"
                  />
                </div>
                <div>
                  <label className="text-[11px] uppercase tracking-wider text-muted-foreground mb-1.5 block">
                    {isEn ? "Kilometers" : "Kilómetros"}
                  </label>
                  <Input
                    type="number"
                    min={0}
                    step={1000}
                    value={form.km}
                    onChange={(e) => update("km", parseInt(e.target.value) || 0)}
                    className="h-10 bg-background"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] uppercase tracking-wider text-muted-foreground mb-1.5 block">
                  {isEn ? "General Condition" : "Estado general"}
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(["excelente", "bueno", "regular"] as const).map(c => (
                    <button
                      key={c}
                      onClick={() => update("condition", c)}
                      className={cn(
                        "px-3 py-2 rounded-md text-xs font-medium border transition-colors",
                        form.condition === c
                          ? "bg-primary text-primary-foreground border-primary"
                          : "bg-background border-border/60 text-muted-foreground hover:text-foreground"
                      )}
                    >
                      {condLabels[c]}
                    </button>
                  ))}
                </div>
              </div>

              <Button
                variant="hero"
                size="sm"
                className="w-full"
                onClick={submit}
                disabled={computing || !form.brand.trim() || !form.model.trim()}
              >
                {computing ? (
                  <><Loader2 className="animate-spin" /> {isEn ? "Estimating..." : "Tasando…"}</>
                ) : (
                  <><Sparkles /> {isEn ? "Estimate Value" : "Estimar valor"}</>
                )}
              </Button>

              {result && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={spring.cinematic}
                  className="p-4 rounded-lg bg-gradient-card border border-primary/30 space-y-3"
                >
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs uppercase tracking-wider text-muted-foreground">
                      {isEn ? "Estimated Trade-in Value" : "Valor de toma estimado"}
                    </span>
                    <span className="font-display font-bold text-2xl text-gradient">{formatARS(result.value)}</span>
                  </div>
                  <div className="pt-3 border-t border-border/40 space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">
                        {isEn ? "New car price" : "Precio del auto nuevo"}
                      </span>
                      <span>{formatARS(carPrice)}</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">
                        {isEn ? "Trade-in discount" : "Descuento por trade-in"}
                      </span>
                      <span className="text-primary">− {formatARS(result.value)}</span>
                    </div>
                    <div className="flex justify-between font-display font-bold text-base pt-2 border-t border-border/40">
                      <span>{isEn ? "Due payment" : "A pagar"}</span>
                      <span>{formatARS(Math.max(0, finalPrice))}</span>
                    </div>
                  </div>
                  <p className="text-[11px] text-muted-foreground leading-relaxed">{renderRich(result.explanation)}</p>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function renderRich(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((p, i) =>
    p.startsWith("**") && p.endsWith("**")
      ? <strong key={i} className="text-foreground font-medium">{p.slice(2, -2)}</strong>
      : <span key={i}>{p}</span>
  );
}
