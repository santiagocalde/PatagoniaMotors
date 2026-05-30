import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, X, Send, Loader2, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { generateConciergeReply, streamText, type ChatTurn } from "@/lib/ai-engine";
import { useLanguage } from "@/store/language";
import { formatPrice } from "@/store/cart";
import { spring } from "@/hooks/useSpringPreset";
import { cn } from "@/lib/utils";

export function ConciergeAI() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);
  const [streamingText, setStreamingText] = useState("");
  const { language } = useLanguage();
  
  const [turns, setTurns] = useState<ChatTurn[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Initialize welcome message when language changes or on mount
  useEffect(() => {
    setTurns([
      { 
        role: "assistant", 
        content: language === "es" 
          ? "Hola, soy tu Asesor 24/7 de Patagonia Motors. Estoy acá para ayudarte a elegir tu auto ideal, resolver dudas de financiación o agendar un test drive." 
          : "Hello! I am your 24/7 Advisor for Patagonia Motors. I'm here to help you find your perfect car, answer financing questions, or schedule a test drive."
      },
    ]);
  }, [language]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [turns, streamingText]);

  // Close on ESC
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const send = async (text: string) => {
    if (!text.trim() || pending) return;
    const userTurn: ChatTurn = { role: "user", content: text };
    const newHistory = [...turns, userTurn];
    setTurns(newHistory);
    setInput("");
    setPending(true);
    setStreamingText("");

    // Small mock latency before typing starts
    await new Promise(r => setTimeout(r, 380));

    const reply = generateConciergeReply(text, newHistory, language);

    let acc = "";
    for await (const chunk of streamText(reply.content, 14)) {
      acc += chunk;
      setStreamingText(acc);
    }

    setTurns(prev => [...prev, { ...reply, content: acc }]);
    setStreamingText("");
    setPending(false);
  };

  const suggestions = language === "es" 
    ? [
        "Recomendame un auto familiar",
        "¿Cuánto sale la Hilux?",
        "Quiero agendar test drive",
        "¿Qué financiación tienen?",
      ]
    : [
        "Recommend a family car",
        "How much is the Hilux?",
        "I want to schedule a test drive",
        "What financing options do you have?",
      ];

  return (
    <>
      {/* FAB */}
      <motion.button
        onClick={() => setOpen(true)}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ ...spring.bouncy, delay: 1.2 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={cn(
          "fixed bottom-[clamp(1rem,3vw,2rem)] right-[clamp(1rem,3vw,2rem)] z-40",
          "h-14 px-5 rounded-full bg-gradient-primary text-primary-foreground font-medium text-sm",
          "shadow-glow flex items-center gap-2 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          open && "opacity-0 pointer-events-none"
        )}
        aria-label="Abrir concierge IA"
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-foreground opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-foreground" />
        </span>
        <Sparkles className="h-4 w-4" />
        <span className="hidden sm:inline">
          {language === "es" ? "Asesor 24/7" : "24/7 Advisor"}
        </span>
      </motion.button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-background/60 backdrop-blur-sm z-40"
            />
            <motion.div
              initial={{ opacity: 0, x: 40, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 40, scale: 0.96 }}
              transition={spring.cinematic}
              className={cn(
                "fixed z-50 bg-card border border-border/80 shadow-elevated overflow-hidden",
                "bottom-0 right-0 w-full h-[90vh] rounded-t-2xl",
                "sm:bottom-[clamp(1rem,3vw,2rem)] sm:right-[clamp(1rem,3vw,2rem)] sm:w-[420px] sm:h-[640px] sm:max-h-[85vh] sm:rounded-2xl"
              )}
              role="dialog"
              aria-label={language === "es" ? "Asesor 24/7" : "24/7 Advisor"}
            >
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b border-border/60 bg-gradient-card">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="h-10 w-10 rounded-full bg-gradient-primary flex items-center justify-center">
                      <Sparkles className="h-4 w-4 text-primary-foreground" />
                    </div>
                    <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-primary border-2 border-card" />
                  </div>
                  <div>
                    <p className="font-display font-semibold text-sm leading-tight">
                      {language === "es" ? "Asesor 24/7" : "24/7 Advisor"}
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      {language === "es" ? "Online · Responde al instante" : "Online · Responds instantly"}
                    </p>
                  </div>
                </div>
                <Button variant="ghost" size="icon" onClick={() => setOpen(false)} aria-label="Cerrar">
                  <X />
                </Button>
              </div>

              {/* Messages */}
              <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 h-[calc(100%-9.5rem)]">
                {turns.map((turn, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={spring.snappy}
                    className={cn("flex flex-col gap-2", turn.role === "user" ? "items-end" : "items-start")}
                  >
                    <div
                      className={cn(
                        "max-w-[85%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap",
                        turn.role === "user"
                          ? "bg-primary text-primary-foreground rounded-br-sm"
                          : "bg-secondary text-foreground rounded-bl-sm"
                      )}
                    >
                      {renderRich(turn.content)}
                    </div>
                    {turn.cars && turn.cars.length > 0 && (
                      <div className="w-full space-y-2 mt-1">
                        {turn.cars.map(c => (
                          <Link
                            key={c.id}
                            to={`/autos/${c.id}`}
                            onClick={() => setOpen(false)}
                            className="flex items-center gap-3 p-2.5 rounded-xl bg-background border border-border/60 hover:border-primary/50 transition-colors group"
                          >
                            <img src={c.image} alt={c.name} className="h-12 w-16 rounded-md object-cover" />
                            <div className="flex-1 min-w-0">
                              <p className="font-display font-semibold text-sm truncate">{c.name}</p>
                              <p className="text-xs text-muted-foreground">
                                {language === "es" ? c.specs.power : c.specsEn.power} · {formatPrice(c.price)}
                              </p>
                            </div>
                            <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
                          </Link>
                        ))}
                      </div>
                    )}
                  </motion.div>
                ))}

                {streamingText && (
                  <div className="flex items-start">
                    <div className="max-w-[85%] px-4 py-2.5 rounded-2xl rounded-bl-sm bg-secondary text-sm leading-relaxed whitespace-pre-wrap">
                      {renderRich(streamingText)}
                      <span className="inline-block w-1.5 h-4 ml-0.5 bg-primary align-middle animate-pulse" />
                    </div>
                  </div>
                )}

                {pending && !streamingText && (
                  <div className="flex items-center gap-2 text-xs text-muted-foreground px-2">
                    <Loader2 className="h-3 w-3 animate-spin" />
                    {language === "es" ? "Pensando…" : "Thinking..."}
                  </div>
                )}

                {turns.length === 1 && !pending && (
                  <div className="pt-2 space-y-1.5">
                    <p className="text-[11px] uppercase tracking-wider text-muted-foreground px-1">
                      {language === "es" ? "Sugerencias" : "Suggestions"}
                    </p>
                    {suggestions.map(s => (
                      <button
                        key={s}
                        onClick={() => send(s)}
                        className="block w-full text-left text-xs px-3 py-2 rounded-lg bg-secondary/50 hover:bg-secondary border border-border/40 hover:border-primary/40 transition-colors"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Input */}
              <form
                onSubmit={(e) => { e.preventDefault(); send(input); }}
                className="absolute bottom-0 left-0 right-0 p-3 border-t border-border/60 bg-card flex gap-2"
              >
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={language === "es" ? "Escribí tu pregunta..." : "Type your question..."}
                  disabled={pending}
                  className="flex-1 h-11 bg-background"
                  aria-label="Escribir mensaje"
                />
                <Button type="submit" variant="hero" size="icon" className="h-11 w-11 shrink-0" disabled={pending || !input.trim()} aria-label="Enviar">
                  {pending ? <Loader2 className="animate-spin" /> : <Send />}
                </Button>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

/** Renders bold **text** in plain strings */
function renderRich(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((p, i) =>
    p.startsWith("**") && p.endsWith("**")
      ? <strong key={i} className="font-semibold">{p.slice(2, -2)}</strong>
      : <span key={i}>{p}</span>
  );
}
