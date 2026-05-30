import { Outlet } from "react-router-dom";
import { useState } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { ConciergeAI } from "@/components/ai/ConciergeAI";
import { MatchAIWizard } from "@/components/ai/MatchAIWizard";

interface OutletContext {
  openMatch: () => void;
}

export function Layout() {
  const [matchOpen, setMatchOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <Header onOpenMatch={() => setMatchOpen(true)} />
      <main className="flex-1">
        <Outlet context={{ openMatch: () => setMatchOpen(true) } satisfies OutletContext} />
      </main>
      <Footer />
      <CartDrawer />
      <ConciergeAI />
      <MatchAIWizard open={matchOpen} onClose={() => setMatchOpen(false)} />
    </div>
  );
}

export type { OutletContext };
