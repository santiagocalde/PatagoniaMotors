import { useMemo, useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { CarCard } from "@/components/cars/CarCard";
import { cars, categories } from "@/data/cars";
import { useLanguage } from "@/store/language";
import { cn } from "@/lib/utils";

export default function Catalog() {
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState("");
  const [activeCat, setActiveCat] = useState<string | null>(params.get("cat"));
  const [sort, setSort] = useState<"relevance" | "price-asc" | "price-desc">("relevance");
  const { language } = useLanguage();
  const isEn = language === "en";

  useEffect(() => {
    setActiveCat(params.get("cat"));
  }, [params]);

  const filtered = useMemo(() => {
    let result = cars.filter((c) => {
      const catText = isEn ? c.categoryEn : c.category;
      const matchesQ = query
        ? `${c.name} ${c.brand} ${c.category} ${c.categoryEn || ""}`.toLowerCase().includes(query.toLowerCase())
        : true;
      const matchesCat = activeCat ? c.category === activeCat : true;
      return matchesQ && matchesCat;
    });
    if (sort === "price-asc") result = [...result].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") result = [...result].sort((a, b) => b.price - a.price);
    return result;
  }, [query, activeCat, sort, isEn]);

  const setCat = (cat: string | null) => {
    if (cat) params.set("cat", cat); else params.delete("cat");
    setParams(params);
  };

  const catNames: Record<string, string> = {
    "Hatchback": "Hatchback",
    "Sedán": isEn ? "Sedan" : "Sedán",
    "SUV": "SUV",
    "Pickup": "Pickup",
    "Deportivo": isEn ? "Sports" : "Deportivo",
    "Convertible": "Convertible"
  };

  return (
    <div className="container py-10 md:py-16">
      <div className="mb-10">
        <p className="text-xs uppercase tracking-[0.2em] text-primary mb-2">
          {isEn ? "Catalog" : "Catálogo"}
        </p>
        <h1 className="font-display font-bold text-4xl md:text-6xl tracking-tight">
          {isEn ? "Find your car." : "Encontrá tu auto."}
        </h1>
        <p className="text-muted-foreground mt-3 max-w-xl">
          {isEn
            ? `${cars.length} models available, all with official warranty and customized financing.`
            : `${cars.length} modelos disponibles, todos con garantía oficial y financiación a medida.`}
        </p>
      </div>

      {/* Search */}
      <div className="flex flex-col md:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={isEn ? "Search by model, brand, or category..." : "Buscar por modelo, marca o categoría..."}
            className="h-12 pl-11 bg-card border-border"
          />
        </div>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as typeof sort)}
          className="h-12 px-4 rounded-md bg-card border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary"
        >
          <option value="relevance">{isEn ? "Relevance" : "Relevancia"}</option>
          <option value="price-asc">{isEn ? "Price: low to high" : "Precio: menor a mayor"}</option>
          <option value="price-desc">{isEn ? "Price: high to low" : "Precio: mayor a menor"}</option>
        </select>
      </div>

      {/* Categories */}
      <div className="flex gap-2 overflow-x-auto pb-3 mb-8 scrollbar-hide">
        <button
          onClick={() => setCat(null)}
          className={cn(
            "shrink-0 px-4 py-2 rounded-full text-sm font-medium border transition-all",
            !activeCat ? "bg-primary text-primary-foreground border-primary" : "bg-card border-border text-muted-foreground hover:text-foreground"
          )}
        >
          {isEn ? "All" : "Todos"}
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCat(cat)}
            className={cn(
              "shrink-0 px-4 py-2 rounded-full text-sm font-medium border transition-all",
              activeCat === cat ? "bg-primary text-primary-foreground border-primary" : "bg-card border-border text-muted-foreground hover:text-foreground"
            )}
          >
            {catNames[cat] || cat}
          </button>
        ))}
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="text-center py-20">
          <p className="font-display text-2xl mb-2">
            {isEn ? "No results found" : "Sin resultados"}
          </p>
          <p className="text-muted-foreground mb-6">
            {isEn ? "Try adjusting your search terms or category." : "Probá con otro término o categoría."}
          </p>
          <Button variant="outline" onClick={() => { setQuery(""); setCat(null); }}>
            {isEn ? "Clear filters" : "Limpiar filtros"}
          </Button>
        </div>
      ) : (
        <>
          <p className="text-sm text-muted-foreground mb-6">
            {filtered.length} {isEn ? (filtered.length === 1 ? "result" : "results") : (filtered.length === 1 ? "resultado" : "resultados")}
          </p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((c, i) => <CarCard key={c.id} car={c} index={i} />)}
          </div>
        </>
      )}
    </div>
  );
}
