import { useEffect, useState } from "react";
import { CheckCircle2, LoaderCircle, Search } from "lucide-react";
import { getBrands, getModels, getVehicleValue, getYears } from "../services/fipeApi";
import Button from "./Button";

const initial = { category: "carros", brand: "", model: "", year: "" };

export default function FipeConsultation() {
  const [selection, setSelection] = useState(initial);
  const [options, setOptions] = useState({ brands: [], models: [], years: [] });
  const [status, setStatus] = useState({ loading: false, error: "" });
  const [result, setResult] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    setStatus({ loading: true, error: "" });
    getBrands(selection.category, controller.signal)
      .then((brands) => setOptions({ brands, models: [], years: [] }))
      .catch((error) => error.name !== "AbortError" && setStatus({ loading: false, error: error.message }))
      .finally(() => !controller.signal.aborted && setStatus((s) => ({ ...s, loading: false })));
    return () => controller.abort();
  }, [selection.category]);

  const update = async (field, value) => {
    setResult(null);
    setStatus({ loading: true, error: "" });
    try {
      if (field === "category") {
        setSelection({ category: value, brand: "", model: "", year: "" });
        return;
      }
      if (field === "brand") {
        setSelection((s) => ({ ...s, brand: value, model: "", year: "" }));
        const models = value ? await getModels(selection.category, value) : [];
        setOptions((o) => ({ ...o, models, years: [] }));
      }
      if (field === "model") {
        setSelection((s) => ({ ...s, model: value, year: "" }));
        const years = value ? await getYears(selection.category, selection.brand, value) : [];
        setOptions((o) => ({ ...o, years }));
      }
      if (field === "year") setSelection((s) => ({ ...s, year: value }));
    } catch (error) {
      setStatus({ loading: false, error: error.message });
    } finally {
      setStatus((s) => ({ ...s, loading: false }));
    }
  };

  const consult = async (event) => {
    event.preventDefault();
    setStatus({ loading: true, error: "" });
    try {
      const data = await getVehicleValue(selection.category, selection.brand, selection.model, selection.year);
      setResult(data);
    } catch (error) {
      setStatus({ loading: false, error: error.message });
    } finally {
      setStatus((s) => ({ ...s, loading: false }));
    }
  };

  return (
    <section className="border border-white/10 bg-[#111] p-5 md:p-8 lg:p-10">
      <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr]">
        <div>
          <p className="eyebrow">Consulta pública</p>
          <h2 className="mt-4 text-3xl font-light text-white">Consulte o valor de referência FIPE</h2>
          <p className="mt-4 text-sm leading-7 text-zinc-400">Dados consultados em tempo real na API pública FIPE. Os resultados são referências de mercado e não representam o estoque ou uma oferta da Titans Motors.</p>
        </div>
        <form onSubmit={consult} className="grid gap-4 sm:grid-cols-2">
          <Select label="Categoria" value={selection.category} onChange={(e) => update("category", e.target.value)} options={[{ codigo: "carros", nome: "Carros" }, { codigo: "motos", nome: "Motos" }, { codigo: "caminhoes", nome: "Caminhões" }]} />
          <Select label="Marca" value={selection.brand} onChange={(e) => update("brand", e.target.value)} options={options.brands} placeholder="Selecione a marca" />
          <Select label="Modelo" value={selection.model} onChange={(e) => update("model", e.target.value)} options={options.models} placeholder="Selecione o modelo" disabled={!selection.brand} />
          <Select label="Ano" value={selection.year} onChange={(e) => update("year", e.target.value)} options={options.years} placeholder="Selecione o ano" disabled={!selection.model} />
          <Button type="submit" disabled={!selection.year || status.loading} className="sm:col-span-2 disabled:cursor-not-allowed disabled:opacity-50">
            {status.loading ? <LoaderCircle className="animate-spin" size={18} /> : <Search size={18} />} Consultar valor
          </Button>
        </form>
      </div>
      {status.error && <p className="mt-6 border border-red-900/50 bg-red-950/30 p-4 text-sm text-red-300">{status.error}</p>}
      {result && (
        <div className="mt-8 grid gap-5 border border-[#c9a45c]/30 bg-[#c9a45c]/5 p-6 md:grid-cols-[auto_1fr]">
          <CheckCircle2 className="text-[#c9a45c]" />
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#c9a45c]">Referência encontrada</p>
            <h3 className="mt-2 text-xl text-white">{result.Marca} {result.Modelo}</h3>
            <div className="mt-4 flex flex-wrap gap-x-8 gap-y-3 text-sm text-zinc-300">
              <span>Ano: <strong className="text-white">{result.AnoModelo}</strong></span>
              <span>Valor: <strong className="text-white">{result.Valor}</strong></span>
              <span>Código FIPE: <strong className="text-white">{result.CodigoFipe || "Não informado"}</strong></span>
              <span>Referência: <strong className="text-white">{result.MesReferencia || "Mês vigente"}</strong></span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function Select({ label, options, placeholder, ...props }) {
  return (
    <label className="text-xs uppercase tracking-[0.14em] text-zinc-400">
      {label}
      <select className="mt-2 h-12 w-full border border-white/15 bg-[#1c1c1c] px-3 text-sm normal-case tracking-normal text-white outline-none focus:border-[#c9a45c]" {...props}>
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((option) => <option key={option.codigo} value={option.codigo}>{option.nome}</option>)}
      </select>
    </label>
  );
}
