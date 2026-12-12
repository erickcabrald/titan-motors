import { ArrowLeft, Calendar, Fuel, Gauge, MessageCircle, Palette, Settings2, Tag } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import Button from "../components/Button";
import CarCard from "../components/CarCard";
import VehicleFipeReference from "../components/VehicleFipeReference";
import { cars, formatMileage, formatPrice } from "../data/cars";

export default function CarDetails() {
  const { id } = useParams();
  const car = cars.find((item) => item.id === id);
  if (!car) return <main className="section-shell pt-40 text-center"><h1 className="text-3xl text-white">Veículo não encontrado</h1><Button to="/estoque" className="mt-8">Voltar ao estoque</Button></main>;
  const similar = cars.filter((item) => item.id !== car.id && item.category === car.category).slice(0, 3);
  const specs = [[Calendar, "Ano fabricação/modelo", `${car.year}/${car.modelYear}`], [Gauge, "Quilometragem", formatMileage(car.mileage)], [Settings2, "Câmbio", car.transmission], [Fuel, "Combustível", car.fuel], [Palette, "Cor", car.color], [Tag, "Categoria", car.category]];

  return (
    <main className="pb-24 pt-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Link to="/estoque" className="mb-7 inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-zinc-400 hover:text-white"><ArrowLeft size={16} /> Voltar ao estoque</Link>
        <div className="grid gap-4 lg:grid-cols-[1.65fr_0.7fr]">
          <img src={car.gallery[0]} alt={`${car.brand} ${car.model}`} className="aspect-[16/10] h-full w-full object-cover" />
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-1">{car.gallery.slice(1, 3).map((image, index) => <img key={image} src={image} alt={`${car.model}, imagem ${index + 2}`} className="h-full min-h-40 w-full object-cover" />)}</div>
        </div>
        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_0.55fr]">
          <div>
            <p className="eyebrow">{car.brand}</p><h1 className="mt-4 text-4xl font-light text-white md:text-5xl">{car.model}</h1>
            <div className="mt-8 grid grid-cols-2 gap-px bg-white/10 md:grid-cols-3">{specs.map(([Icon, label, value]) => <div key={label} className="bg-[#111] p-5"><Icon size={19} className="text-[#c9a45c]" /><p className="mt-4 text-[10px] uppercase tracking-widest text-zinc-500">{label}</p><p className="mt-1 text-sm text-white">{value}</p></div>)}</div>
            <div className="mt-10"><h2 className="text-2xl text-white">Sobre este veículo</h2><p className="mt-4 max-w-3xl leading-8 text-zinc-400">{car.description}</p><h3 className="mt-8 text-sm uppercase tracking-[0.16em] text-[#c9a45c]">Opcionais e destaques</h3><ul className="mt-4 grid gap-3 text-sm text-zinc-300 sm:grid-cols-2">{car.options.map((option) => <li key={option} className="border-l border-[#c9a45c]/50 pl-3">{option}</li>)}</ul><p className="mt-6 text-xs text-zinc-600">Anúncio e condições de caráter demonstrativo para este projeto acadêmico. Fotografias ilustrativas correspondentes ao modelo.</p></div>
          </div>
          <aside className="h-fit border border-[#c9a45c]/30 bg-[#15130f] p-7 lg:sticky lg:top-28">
            <p className="text-xs uppercase tracking-widest text-zinc-500">Preço de venda demonstrativo</p><p className="mt-2 text-3xl text-white">{formatPrice(car.price)}</p><p className="mt-4 text-sm leading-6 text-zinc-400">Fale com um consultor para conhecer detalhes, condições e disponibilidade.</p>
            <Button href={`https://wa.me/5511999999999?text=${encodeURIComponent(`Olá, gostaria de saber mais sobre o ${car.brand} ${car.model}.`)}`} target="_blank" rel="noreferrer" className="mt-6 w-full"><MessageCircle size={18} /> Consultar via WhatsApp</Button>
            <VehicleFipeReference car={car} />
          </aside>
        </div>
        {similar.length > 0 && <section className="mt-24"><p className="eyebrow">Você também pode gostar</p><h2 className="section-title">Veículos semelhantes</h2><div className="mt-9 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{similar.map((item) => <CarCard key={item.id} car={item} />)}</div></section>}
      </div>
    </main>
  );
}
