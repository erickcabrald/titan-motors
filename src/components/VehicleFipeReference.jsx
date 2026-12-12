import { BarChart3, LoaderCircle, RefreshCw } from "lucide-react";
import { useEffect, useState } from "react";
import { findVehicleReference } from "../services/fipeApi";
import Button from "./Button";

export default function VehicleFipeReference({ car }) {
  const [status, setStatus] = useState("idle");
  const [reference, setReference] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    setStatus("idle");
    setReference(null);
    setError("");
  }, [car.id]);

  const consult = async () => {
    const controller = new AbortController();
    setStatus("loading");
    setError("");
    try {
      const result = await findVehicleReference(car, controller.signal);
      setReference(result);
      setStatus("success");
    } catch (requestError) {
      setError(requestError.message);
      setStatus("error");
    }
  };

  return (
    <div className="mt-5 border-t border-white/10 pt-5">
      <div className="flex items-center gap-2">
        <BarChart3 size={17} className="text-[#c9a45c]" />
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white">
          Referência FIPE
        </p>
      </div>
      <p className="mt-2 text-xs leading-5 text-zinc-500">
        Consulta pública independente. O valor FIPE não é o preço de venda.
      </p>

      {status === "idle" && (
        <Button type="button" variant="secondary" onClick={consult} className="mt-4 w-full">
          Consultar valor FIPE
        </Button>
      )}
      {status === "loading" && (
        <div className="mt-4 flex items-center gap-2 text-sm text-zinc-400">
          <LoaderCircle size={17} className="animate-spin" /> Consultando a FIPE...
        </div>
      )}
      {status === "error" && (
        <div className="mt-4">
          <p className="text-xs leading-5 text-red-300">{error}</p>
          <button onClick={consult} className="mt-3 flex items-center gap-2 text-xs text-[#dfbb76]">
            <RefreshCw size={14} /> Tentar novamente
          </button>
        </div>
      )}
      {status === "success" && reference && (
        <div className="mt-4 bg-black/25 p-4">
          <p className="text-2xl text-[#dfbb76]">{reference.Valor}</p>
          <p className="mt-1 text-[10px] uppercase tracking-wider text-zinc-500">
            Valor de referência FIPE · {reference.MesReferencia}
          </p>
          <p className="mt-3 text-xs leading-5 text-zinc-400">
            Correspondência: {reference.Marca} {reference.Modelo}, {reference.AnoModelo}
          </p>
          <p className="mt-1 text-xs text-zinc-500">Código FIPE: {reference.CodigoFipe}</p>
        </div>
      )}
    </div>
  );
}
