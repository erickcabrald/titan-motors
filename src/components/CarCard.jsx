import { ArrowUpRight, Fuel, Gauge, Settings2 } from "lucide-react";
import { Link } from "react-router-dom";
import { formatMileage, formatPrice } from "../data/cars";

export default function CarCard({ car }) {
  return (
    <article className="group overflow-hidden border border-white/10 bg-[#151515] transition duration-500 hover:-translate-y-1 hover:border-[#c9a45c]/50">
      <Link to={`/carro/${car.id}`} className="relative block aspect-[16/10] overflow-hidden">
        <img className="h-full w-full object-cover transition duration-700 group-hover:scale-105" src={car.image} alt={`${car.brand} ${car.model}`} />
        <span className="absolute left-4 top-4 bg-black/75 px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] text-[#dfbb76] backdrop-blur">{car.category}</span>
      </Link>
      <div className="p-5">
        <p className="text-[10px] uppercase tracking-[0.22em] text-[#c9a45c]">{car.brand}</p>
        <h3 className="mt-2 text-xl font-medium text-white">{car.model}</h3>
        <div className="my-5 grid grid-cols-3 gap-2 border-y border-white/10 py-4 text-[11px] text-zinc-400">
          <span className="flex items-center gap-1.5"><Gauge size={14} />{formatMileage(car.mileage)}</span>
          <span className="flex items-center gap-1.5"><Settings2 size={14} />{car.year}/{String(car.modelYear).slice(-2)}</span>
          <span className="flex items-center gap-1.5"><Fuel size={14} />{car.fuel}</span>
        </div>
        <div className="flex items-end justify-between gap-3">
          <div><p className="text-[10px] uppercase tracking-widest text-zinc-500">A partir de</p><p className="mt-1 text-lg text-white">{formatPrice(car.price)}</p></div>
          <Link className="grid size-11 place-items-center border border-white/15 text-white transition hover:border-[#c9a45c] hover:text-[#c9a45c]" to={`/carro/${car.id}`} aria-label={`Ver ${car.model}`}>
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </article>
  );
}
