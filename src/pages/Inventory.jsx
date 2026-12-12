import { Search, SlidersHorizontal, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import CarCard from "../components/CarCard";
import FipeConsultation from "../components/FipeConsultation";
import PageHero from "../components/PageHero";
import { cars as inventoryCars } from "../data/cars";

const initial = { search: "", category: "", brand: "", price: "", year: "", sort: "" };

export default function Inventory() {
  const [filters, setFilters] = useState(initial);
  const [catalog, setCatalog] = useState({ status: "loading", cars: [], error: "" });
  const brands = [...new Set(catalog.cars.map((car) => car.brand))].sort();
  const categories = [...new Set(catalog.cars.map((car) => car.category))];
  const years = [...new Set(catalog.cars.map((car) => car.modelYear))].sort((a, b) => b - a);
  const update = (key, value) => setFilters((current) => ({ ...current, [key]: value }));

  useEffect(() => {
    let active = true;
    Promise.resolve(inventoryCars)
      .then((cars) => active && setCatalog({ status: "success", cars, error: "" }))
      .catch(() => active && setCatalog({ status: "error", cars: [], error: "Não foi possível carregar o estoque." }));
    return () => { active = false; };
  }, []);

  const filtered = useMemo(() => {
    const result = catalog.cars.filter((car) => {
      const term = `${car.brand} ${car.model}`.toLowerCase();
      const priceOk = !filters.price || (filters.price === "300" ? car.price <= 300000 : filters.price === "500" ? car.price <= 500000 : car.price > 500000);
      return term.includes(filters.search.toLowerCase()) && (!filters.category || car.category === filters.category) && (!filters.brand || car.brand === filters.brand) && (!filters.year || car.modelYear === Number(filters.year)) && priceOk;
    });
    return result.sort((a, b) => filters.sort === "price-asc" ? a.price - b.price : filters.sort === "price-desc" ? b.price - a.price : filters.sort === "year-desc" ? b.modelYear - a.modelYear : filters.sort === "year-asc" ? a.modelYear - b.modelYear : 0);
  }, [catalog.cars, filters]);

  return (
    <>
      <PageHero eyebrow="Estoque Titans" title="Encontre seu próximo veículo.">Explore nossa seleção de automóveis e descubra o modelo ideal para você.</PageHero>
      <main className="section-shell">
        <div className="border border-white/10 bg-[#111] p-5 md:p-7">
          <div className="mb-5 flex items-center justify-between"><span className="flex items-center gap-2 text-sm text-white"><SlidersHorizontal size={18} className="text-[#c9a45c]" /> Filtrar veículos</span><button onClick={() => setFilters(initial)} className="flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white"><X size={15} /> Limpar filtros</button></div>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-6">
            <label className="relative lg:col-span-2"><Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={18} /><input value={filters.search} onChange={(e) => update("search", e.target.value)} placeholder="Buscar marca ou modelo" className="filter-control pl-11" /></label>
            <FilterSelect value={filters.category} onChange={(e) => update("category", e.target.value)} label="Todas as categorias" options={categories} />
            <FilterSelect value={filters.brand} onChange={(e) => update("brand", e.target.value)} label="Todas as marcas" options={brands} />
            <FilterSelect value={filters.year} onChange={(e) => update("year", e.target.value)} label="Todos os anos" options={years} />
            <FilterSelect value={filters.price} onChange={(e) => update("price", e.target.value)} label="Todas as faixas" options={[["300", "Até R$ 300 mil"], ["500", "Até R$ 500 mil"], ["plus", "Acima de R$ 500 mil"]]} />
          </div>
        </div>
        <div className="mb-8 mt-10 flex items-center justify-between gap-4">
          <p className="text-sm text-zinc-400"><strong className="text-white">{filtered.length}</strong> veículos encontrados</p>
          <select value={filters.sort} onChange={(e) => update("sort", e.target.value)} className="filter-control max-w-56"><option value="">Mais relevantes</option><option value="price-asc">Menor preço</option><option value="price-desc">Maior preço</option><option value="year-desc">Ano: mais recente</option><option value="year-asc">Ano: mais antigo</option></select>
        </div>
        {catalog.status === "loading" && <CatalogLoading />}
        {catalog.status === "error" && <div className="border border-red-900/50 bg-red-950/20 py-16 text-center"><h2 className="text-xl text-white">Estoque indisponível</h2><p className="mt-2 text-sm text-red-300">{catalog.error}</p></div>}
        {catalog.status === "success" && (filtered.length ? <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{filtered.map((car) => <CarCard key={car.id} car={car} />)}</div> : <div className="border border-dashed border-white/15 py-20 text-center"><Search className="mx-auto text-zinc-600" /><h2 className="mt-4 text-xl text-white">Nenhum veículo encontrado</h2><p className="mt-2 text-sm text-zinc-500">Tente remover ou alterar algum filtro.</p></div>)}
        <div className="mt-20"><FipeConsultation /></div>
      </main>
    </>
  );
}

function CatalogLoading() {
  return <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3" aria-label="Carregando estoque">{[1, 2, 3].map((item) => <div key={item} className="animate-pulse border border-white/10 bg-[#151515] p-5"><div className="aspect-[16/10] bg-white/5" /><div className="mt-5 h-3 w-20 bg-white/5" /><div className="mt-3 h-6 w-2/3 bg-white/5" /><div className="mt-7 h-12 bg-white/5" /></div>)}</div>;
}

function FilterSelect({ label, options, ...props }) {
  return <select className="filter-control" {...props}><option value="">{label}</option>{options.map((option) => { const [value, text] = Array.isArray(option) ? option : [option, option]; return <option key={value} value={value}>{text}</option>; })}</select>;
}
