/**
 * AURA AI Engine — motor determinístico que simula respuestas inteligentes.
 * Sin backend: parsea catálogo real y aplica scoring + plantillas variadas.
 * Diseñado para sentirse como una IA conversacional auténtica y bilingüe.
 */
import { cars, type Car, type CarCategory } from "@/data/cars";

/* ---------- CONCIERGE (chat) ---------- */

export interface ChatTurn {
  role: "user" | "assistant";
  content: string;
  cars?: Car[];
}

const greetingsEs = [
  "¡Hola! Soy tu Asesor 24/7 de Patagonia Motors. ¿En qué te puedo ayudar hoy?",
  "Buenas. Estoy acá para resolver cualquier duda sobre nuestros modelos, financiación o entrega de unidades.",
];

const greetingsEn = [
  "Hello! I am the 24/7 Advisor for Patagonia Motors. How can I help you today?",
  "Hi there! I am here to answer any questions about our models, financing, or delivery.",
];

function findCarsByText(text: string): Car[] {
  const t = text.toLowerCase();
  return cars.filter(c =>
    t.includes(c.name.toLowerCase()) ||
    t.includes(c.id) ||
    t.includes(c.brand.toLowerCase()) ||
    t.includes(c.category.toLowerCase()) ||
    (c.categoryEn && t.includes(c.categoryEn.toLowerCase()))
  );
}

export function generateConciergeReply(userText: string, history: ChatTurn[], language: "es" | "en" = "es"): ChatTurn {
  const t = userText.toLowerCase().trim();
  const isEn = language === "en";

  // Saludo inicial / Greetings
  if (history.length <= 1 && /^(hola|buenas|hey|hi|hello|good day|buen día|buenos días)/.test(t)) {
    const list = isEn ? greetingsEn : greetingsEs;
    return { role: "assistant", content: list[Math.floor(Math.random() * list.length)] };
  }

  // Test drive
  if (/test ?drive|probar|prueba|try|drive test/.test(t)) {
    const matched = findCarsByText(t);
    if (isEn) {
      return {
        role: "assistant",
        content: `The test drive is completely free of charge and lasts 48 hours. We can deliver the vehicle directly to your home${matched.length ? ` with the ${matched[0].brand} ${matched[0].name}` : ""}. Would you like me to schedule it? I just need your general area and a tentative date.`,
        cars: matched.slice(0, 1),
      };
    } else {
      return {
        role: "assistant",
        content: `El test drive es 100% sin cargo y dura 48 horas. Te lo llevamos a tu domicilio sin vueltas${matched.length ? ` con el ${matched[0].brand} ${matched[0].name}` : ""}. ¿Querés que lo agende? Solo necesito tu zona y un día tentativo.`,
        cars: matched.slice(0, 1),
      };
    }
  }

  // Financiación / Financing
  if (/financiación|financiar|cuotas|tasa|crédito|credito|pago|financing|finance|loan|pay|interest/.test(t)) {
    if (isEn) {
      return {
        role: "assistant",
        content: "We offer instant pre-approval in 90 seconds. Interest rates start from **0% UVA** on plans up to 24 months, and **9.9% TNA** on plans up to 60 months. The minimum down payment is 30%. Would you like me to estimate the monthly payment for a specific model?",
      };
    } else {
      return {
        role: "assistant",
        content: "Tenemos pre-aprobación al instante en 90 segundos. Tasas desde **0% UVA** en planes de hasta 24 cuotas, y **9.9% TNA** en planes de hasta 60 meses. El anticipo mínimo es del 30%. ¿Querés que te estime la cuota mensual de algún modelo en particular?",
      };
    }
  }

  // Recomendación por uso (Familia) / Family
  if (/familia|familiar|chicos|hijos|7 plazas|espacio|family|kids|children|space/.test(t)) {
    const recs = cars.filter(c => c.category === "SUV" || c.features.some(f => f.includes("plazas"))).slice(0, 2);
    if (isEn) {
      return {
        role: "assistant",
        content: "For family use, I highly recommend focusing on premium SUVs with generous cabin space. These are my top two recommendations from our catalog:",
        cars: recs,
      };
    } else {
      return {
        role: "assistant",
        content: "Para uso familiar, te recomiendo enfocarte en SUVs premium con excelente espacio interior. Estas son mis dos mejores recomendaciones del catálogo:",
        cars: recs,
      };
    }
  }

  // Recomendación por uso (Ciudad) / City
  if (/ciudad|urbano|estacionar|chico|pequeño|económico|economico|primer auto|city|urban|park|small|cheap|first car/.test(t)) {
    const recs = cars.filter(c => c.category === "Hatchback" || c.price < 25000).slice(0, 2);
    if (isEn) {
      return {
        role: "assistant",
        content: "For urban driving, compact cars are the perfect fit: agile, highly efficient, and extremely easy to park. Take a look at these models:",
        cars: recs,
      };
    } else {
      return {
        role: "assistant",
        content: "Para el día a día en la ciudad lo ideal es un compacto: ágil, súper eficiente y fácil de estacionar. Mirá estas opciones:",
        cars: recs,
      };
    }
  }

  // Deportivo / Performance
  if (/deportivo|rápido|rapido|potente|performance|acelera|sports|fast|speed|power|accelerat/.test(t)) {
    const recs = cars.filter(c => c.category === "Deportivo" || c.category === "Convertible").slice(0, 2);
    if (isEn) {
      return {
        role: "assistant",
        content: "If you're seeking pure excitement, we have two absolute masterpieces. The yellow Camaro SS V8 is a raw American classic, and the Mustang GT Convertible lets you enjoy V8 power open-air:",
        cars: recs,
      };
    } else {
      return {
        role: "assistant",
        content: "Si buscás adrenalina pura, tenemos dos verdaderas joyas. El Camaro SS V8 amarillo es un clásico de pura potencia, y el Mustang GT Convertible te permite disfrutar del rugido V8 a cielo abierto:",
        cars: recs,
      };
    }
  }

  // Pickup / Campo / Trabajo
  if (/trabajo|carga|campo|off ?road|4x4|pickup|remolque|work|load|tow|truck/.test(t)) {
    const recs = cars.filter(c => c.category === "Pickup");
    if (isEn) {
      return {
        role: "assistant",
        content: "For heavy-duty work and off-road adventures, our pickups are ready for anything. The Toyota Hilux GR-Sport offers sports performance, while the Ford Ranger Raptor has FOX shocks to dominate any terrain:",
        cars: recs,
      };
    } else {
      return {
        role: "assistant",
        content: "Para el trabajo pesado y la aventura off-road, nuestras pickups están preparadas para todo. La Toyota Hilux GR-Sport ofrece puesta a punto deportiva y la Ford Ranger Raptor tiene suspensión FOX de competición:",
        cars: recs,
      };
    }
  }

  // Diésel / Nafta
  if (/nafta|combustible|diésel|diesel|gasoil|fuel|petrol|gas/.test(t)) {
    const recs = cars.slice(0, 3);
    if (isEn) {
      return {
        role: "assistant",
        content: "We have both high-efficiency Turbo Diesel engines (ideal for towing and range like the Hilux) and advanced petrol engines (like the VW Taos Turbo or V8 Mustang):",
        cars: recs,
      };
    } else {
      return {
        role: "assistant",
        content: "Contamos con motorizaciones Turbo Diésel de gran torque (ideales para fuerza y autonomía como la Hilux) y avanzados motores nafteros (como el Turbo de la Taos o los V8 del Camaro y Mustang):",
        cars: recs,
      };
    }
  }

  // Garantía / Warranty
  if (/garantía|garantia|seguro|cobertura|fall|warranty|coverage|guarant/.test(t)) {
    if (isEn) {
      return {
        role: "assistant",
        content: "All our vehicles include an **official 5-year or 150,000 km warranty** with absolutely no fine print: covering mechanical, electrical, and powertrain components. We also offer a 30-day hassle-free returns policy.",
      };
    } else {
      return {
        role: "assistant",
        content: "Todos nuestros autos incluyen una **garantía oficial de 5 años o 150.000 km** sin letra chica: cubre mecánica, electrónica y tren motriz. Además, contás con 30 días de cambio o devolución sin preguntas.",
      };
    }
  }

  // Entrega / Delivery
  if (/entrega|envío|envio|cuándo|cuando llega|tiempo|delivery|shipping|arrive|when/.test(t)) {
    if (isEn) {
      return {
        role: "assistant",
        content: "Our maximum delivery time is **7 business days** from payment confirmation. We can deliver it directly to your home anywhere in Argentina, or you can pick it up at one of our showrooms. Delivery is entirely free of charge.",
      };
    } else {
      return {
        role: "assistant",
        content: "La entrega máxima es de **7 días hábiles** desde la confirmación del pago. Te lo enviamos a tu casa en cualquier parte de Argentina o podés retirarlo en nuestros showrooms. El flete/delivery es 100% bonificado.",
      };
    }
  }

  // Precio específico de un modelo / Price of model
  const found = findCarsByText(t);
  if (found.length > 0 && /precio|cuesta|vale|cuánto|cuanto|price|cost|worth|how much/.test(t)) {
    const c = found[0];
    if (isEn) {
      return {
        role: "assistant",
        content: "The **" + c.brand + " " + c.name + "** is priced at " + formatUSD(c.price) + " (final price, no hidden fees). We currently have " + c.stock + " units in stock, and financing starts from " + formatUSD(Math.round(c.price * 0.022)) + " per month.",
        cars: [c],
      };
    } else {
      return {
        role: "assistant",
        content: "El **" + c.brand + " " + c.name + "** sale " + formatUSD(c.price) + " (precio final facturado, sin gastos ocultos). Nos quedan " + c.stock + " unidades en stock y la cuota estimada arranca en " + formatUSD(Math.round(c.price * 0.022)) + " al mes.",
        cars: [c],
      };
    }
  }

  if (found.length > 0) {
    const c = found[0];
    const desc = isEn ? c.descriptionEn : c.description;
    const power = isEn ? c.specsEn.power : c.specs.power;
    if (isEn) {
      return {
        role: "assistant",
        content: "Let me tell you about the **" + c.name + "**: " + desc + " Price is " + formatUSD(c.price) + ", delivering " + power + ", accelerating 0-100 in " + c.specs.acceleration + ". Would you like me to book a test drive or discuss financing?",
        cars: [c],
      };
    } else {
      return {
        role: "assistant",
        content: "Te cuento del **" + c.name + "**: " + desc + " Sale " + formatUSD(c.price) + ", tiene una potencia de " + power + " y hace el 0-100 en " + c.specs.acceleration + ". ¿Querés que agendemos un test drive o calculemos cuotas?",
        cars: [c],
      };
    }
  }

  // Fallback inteligente
  if (isEn) {
    return {
      role: "assistant",
      content: "Excellent question! I can help you with:\n\n• **Recommending a vehicle** based on your needs\n• **Calculating financing plans** and monthly quotes\n• **Scheduling a free 48h test drive**\n• **Estimating your used car** as part of payment\n\nHow would you like to start?",
    };
  } else {
    return {
      role: "assistant",
      content: "Buena pregunta. Te puedo ayudar con:\n\n• **Recomendarte un modelo** según el uso que le vayas a dar\n• **Calcular planes de financiación** y cuotas\n• **Agendar un test drive de 48hs gratis**\n• **Tasar tu auto usado** llave contra llave\n\n¿Por dónde te gustaría arrancar?",
    };
  }
}

/* ---------- MATCH AI (recomendador) ---------- */

export interface MatchAnswers {
  use: "ciudad" | "familia" | "performance" | "trabajo" | "viajes";
  budget: "low" | "mid" | "high" | "premium";
  style: "elegante" | "deportivo" | "robusto" | "minimal";
  fuel: "any" | "electrico" | "combustion";
}

export interface MatchResult {
  car: Car;
  score: number;
  reasons: string[];
}

export function computeMatches(answers: MatchAnswers, language: "es" | "en" = "es"): MatchResult[] {
  const isEn = language === "en";
  const budgetRanges: Record<MatchAnswers["budget"], [number, number]> = {
    low: [0, 25000],
    mid: [25000, 60000],
    high: [60000, 90000],
    premium: [90000, Infinity],
  };
  const [minB, maxB] = budgetRanges[answers.budget];

  const useToCategory: Record<MatchAnswers["use"], CarCategory[]> = {
    ciudad: ["Hatchback", "Sedán"],
    familia: ["SUV", "Sedán"],
    performance: ["Deportivo", "Convertible"],
    trabajo: ["Pickup", "SUV"],
    viajes: ["SUV", "Sedán", "Pickup"],
  };

  const styleToCategory: Record<MatchAnswers["style"], CarCategory[]> = {
    elegante: ["Sedán", "SUV"],
    deportivo: ["Deportivo", "Convertible"],
    robusto: ["Pickup", "SUV"],
    minimal: ["Hatchback", "Sedán"],
  };

  return cars
    .map((car): MatchResult => {
      let score = 50;
      const reasons: string[] = [];

      // Budget
      if (car.price >= minB && car.price <= maxB) {
        score += 25;
        if (isEn) {
          reasons.push(`Perfectly fits your budget (${formatUSD(car.price)})`);
        } else {
          reasons.push(`Encaja perfecto en tu presupuesto (${formatUSD(car.price)})`);
        }
      } else if (car.price < minB * 1.15 && car.price > minB * 0.85) {
        score += 10;
      } else {
        score -= 15;
      }

      // Use
      if (useToCategory[answers.use].includes(car.category)) {
        score += 20;
        if (isEn) {
          reasons.push(`Ideal category for ${answers.use} usage`);
        } else {
          reasons.push(`Categoría ideal para uso en ${answers.use}`);
        }
      }

      // Style
      if (styleToCategory[answers.style].includes(car.category)) {
        score += 15;
        if (isEn) {
          reasons.push(`${answers.style} style aligned with your taste`);
        } else {
          reasons.push(`Estética ${answers.style} alineada con tu estilo`);
        }
      }

      // Fuel (Ajustado para argentina, diésel vs nafta)
      if (answers.fuel === "electrico") {
        // En argentina priorizan nafta/hibrido
        score -= 5;
      } else if (answers.fuel === "combustion" && !car.specs.fuel.includes("Eléctrico")) {
        score += 10;
        if (isEn) {
          reasons.push("Highly reliable combustion engine");
        } else {
          reasons.push("Motor a combustión de alta confiabilidad");
        }
      } else if (answers.fuel === "any") {
        score += 5;
      }

      // Stock bonus
      if (car.stock > 5) score += 5;

      // Rating bonus
      score += (car.rating - 4) * 10;

      return { car, score, reasons: reasons.slice(0, 3) };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
}

/* ---------- COMPARADOR ---------- */

export function compareVerdict(selected: Car[], language: "es" | "en" = "es"): { winner: Car; verdict: string; bullets: { car: Car; pros: string[]; cons: string[] }[] } {
  const isEn = language === "en";
  if (selected.length < 2) {
    return { 
      winner: selected[0], 
      verdict: isEn ? "Please select at least 2 cars to compare." : "Necesito al menos 2 autos para comparar.", 
      bullets: [] 
    };
  }

  // Winner = mejor balance precio/potencia/rating
  const scored = selected.map(c => {
    const hp = parseInt(c.specs.power) || 0;
    return { car: c, score: (hp / c.price) * 1000 + c.rating * 5 };
  });
  scored.sort((a, b) => b.score - a.score);
  const winner = scored[0].car;

  const bullets = selected.map(c => {
    const pros: string[] = [];
    const cons: string[] = [];

    const cheapest = Math.min(...selected.map(s => s.price));
    const mostPower = Math.max(...selected.map(s => parseInt(s.specs.power) || 0));
    const bestRating = Math.max(...selected.map(s => s.rating));
    const fastest = Math.min(...selected.map(s => parseFloat(s.specs.acceleration) || 99));

    if (c.price === cheapest) {
      pros.push(isEn ? "Most affordable of the group" : "El más accesible del grupo");
    } else {
      cons.push(isEn 
        ? `${formatUSD(c.price - cheapest)} more expensive than cheap option` 
        : `${formatUSD(c.price - cheapest)} más caro que la opción económica`
      );
    }

    if ((parseInt(c.specs.power) || 0) === mostPower) {
      pros.push(isEn ? `Max power: ${c.specsEn.power}` : `Potencia máxima: ${c.specs.power}`);
    }
    if (c.rating === bestRating) {
      pros.push(isEn ? `Top rated (${c.rating}★)` : `Mejor valorado (${c.rating}★)`);
    }
    if (parseFloat(c.specs.acceleration) === fastest) {
      pros.push(isEn ? "Fastest 0-100 acceleration" : "El más rápido de 0 a 100");
    }

    if (c.stock <= 3) {
      cons.push(isEn ? `Low stock: only ${c.stock} left` : `Stock bajo: solo ${c.stock} unidades`);
    }

    return { car: c, pros: pros.slice(0, 3), cons: cons.slice(0, 2) };
  });

  const nameStr = winner.brand + " " + winner.name;
  const powerStr = isEn ? winner.specsEn.power : winner.specs.power;
  const priceStr = formatUSD(winner.price);
  
  const verdict = isEn 
    ? `If I had to choose one, I'd go with the **${nameStr}**. It offers the best overall balance between power (${powerStr}), excellent customer rating (${winner.rating}★), and competitive pricing (${priceStr}). It represents the smartest value in the segment.`
    : `Si tuviera que elegir uno, me quedo con el **${nameStr}**. Ofrece la mejor relación general entre potencia (${powerStr}), excelente valoración de clientes (${winner.rating}★) y precio competitivo (${priceStr}). Representa la compra más inteligente del grupo.`;

  return { winner, verdict, bullets };
}

/* ---------- TRADE-IN (tasador) ---------- */

export interface TradeInInput {
  brand: string;
  model: string;
  year: number;
  km: number;
  condition: "excelente" | "bueno" | "regular";
}

export function estimateTradeIn(input: TradeInInput, language: "es" | "en" = "es"): { value: number; explanation: string } {
  const isEn = language === "en";
  const currentYear = 2026;
  const age = Math.max(0, currentYear - input.year);

  // Base por marca (mock realista en USD)
  const brandBase: Record<string, number> = {
    toyota: 22000, volkswagen: 18000, ford: 16000, chevrolet: 15000,
    renault: 14000, peugeot: 14000, fiat: 12000, nissan: 17000,
    honda: 19000, hyundai: 16000, kia: 16000, jeep: 24000,
    bmw: 35000, mercedes: 38000, audi: 34000, default: 16000,
  };
  const base = brandBase[input.brand.toLowerCase()] ?? brandBase.default;

  // Depreciación
  let value = base;
  for (let i = 0; i < age; i++) value *= i === 0 ? 0.88 : 0.91;

  // km
  const expectedKm = age * 15000;
  const kmDelta = (input.km - expectedKm) / Math.max(1, expectedKm);
  value *= 1 - Math.max(-0.15, Math.min(0.20, kmDelta * 0.4));

  // Condición
  const condMult = { excelente: 1.08, bueno: 1.0, regular: 0.85 }[input.condition];
  value *= condMult;

  value = Math.round(value / 100) * 100;
  const formattedVal = formatUSD(value);
  const formattedBase = formatUSD(base);

  const explanation = isEn
    ? `Estimation based on: **${input.brand}** brand (base ${formattedBase}), depreciation for ${age} ${age === 1 ? "year" : "years"}, ${input.km.toLocaleString("en-US")} km driven, and **${input.condition}** condition. This is an estimate; the final offer is subject to inspection.`
    : `Estimación basada en: marca **${input.brand}** (base ${formattedBase}), depreciación por ${age} ${age === 1 ? "año" : "años"}, ${input.km.toLocaleString("es-AR")} km recorridos y estado **${input.condition}**. Cifra de referencia sujeto a inspección.`;

  return { value: Math.max(value, 1500), explanation };
}

/* ---------- helpers ---------- */

export function formatUSD(n: number): string {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}

export const formatARS = formatUSD;

/** Simula streaming token por token */
export async function* streamText(text: string, msPerChunk = 18): AsyncGenerator<string> {
  const tokens = text.split(/(\s+)/);
  let buf = "";
  for (const tok of tokens) {
    buf += tok;
    if (buf.length > 3 || tok.includes("\n")) {
      yield buf;
      buf = "";
      await new Promise(r => setTimeout(r, msPerChunk + Math.random() * 25));
    }
  }
  if (buf) yield buf;
}
