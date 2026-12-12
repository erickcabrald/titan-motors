import { ArrowRight, BadgeCheck, Gem, Handshake, ShieldCheck, Sparkles, Trophy } from "lucide-react";
import heroImage from "../assets/titans-hero.png";
import Button from "../components/Button";
import CarCard from "../components/CarCard";
import { cars } from "../data/cars";

export default function Home() {
  const featured = cars.filter((car) => car.featured);
  return (
    <>
      <section className="relative flex min-h-[88svh] items-end overflow-hidden pt-20">
        <img src={heroImage} alt="Automóvel premium em showroom escuro" className="absolute inset-0 h-full w-full object-cover object-[66%_center]" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-black/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/20" />
        <div className="relative mx-auto w-full max-w-7xl px-5 pb-20 lg:px-8 lg:pb-28">
          <p className="eyebrow">Curadoria automotiva premium</p>
          <h1 className="mt-6 max-w-3xl text-4xl font-light uppercase leading-[1.08] tracking-[-0.02em] text-white sm:text-6xl lg:text-7xl">
            Sua próxima conquista <span className="text-[#dfbb76]">está aqui.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-zinc-300">Descubra uma seleção exclusiva de veículos que combinam desempenho, sofisticação e personalidade.</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button to="/estoque">Explorar veículos <ArrowRight size={17} /></Button>
            <Button to="/sobre" variant="secondary">Conheça a Titans</Button>
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#0b0b0b]">
        <div className="mx-auto grid max-w-7xl divide-y divide-white/10 px-5 md:grid-cols-3 md:divide-x md:divide-y-0 lg:px-8">
          {[[ShieldCheck, "Qualidade", "Seleção criteriosa"], [Handshake, "Confiança", "Transparência em cada etapa"], [Gem, "Exclusividade", "Veículos que expressam você"]].map(([Icon, title, text]) => (
            <div key={title} className="flex items-center gap-4 py-7 md:px-8 first:pl-0">
              <Icon className="text-[#c9a45c]" strokeWidth={1.5} />
              <div><strong className="block text-sm tracking-wide text-white">{title}</strong><span className="text-xs text-zinc-500">{text}</span></div>
            </div>
          ))}
        </div>
      </section>

      <section className="section-shell">
        <div className="section-heading">
          <div><p className="eyebrow">Nossa seleção</p><h2 className="section-title">Veículos em destaque</h2></div>
          <Button to="/estoque" variant="secondary" className="hidden sm:inline-flex">Ver todo o estoque</Button>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{featured.map((car) => <CarCard key={car.id} car={car} />)}</div>
        <Button to="/estoque" variant="secondary" className="mt-7 w-full sm:hidden">Ver todo o estoque</Button>
      </section>

      <section className="border-y border-white/10 bg-[#0b0b0b]">
        <div className="section-shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div><p className="eyebrow">Padrão Titans</p><h2 className="section-title">Escolhas extraordinárias pedem cuidado em cada detalhe.</h2></div>
          <div className="grid gap-px bg-white/10 sm:grid-cols-3">
            {[[BadgeCheck, "Procedência garantida", "Avaliação cuidadosa de cada veículo selecionado."], [Trophy, "Qualidade premium", "Curadoria focada em conservação e configuração."], [Sparkles, "Atendimento exclusivo", "Uma jornada consultiva, simples e sem pressa."]].map(([Icon, title, text]) => (
              <div key={title} className="bg-[#0b0b0b] p-7">
                <Icon className="text-[#c9a45c]" strokeWidth={1.4} /><h3 className="mt-5 text-lg text-white">{title}</h3><p className="mt-3 text-sm leading-6 text-zinc-500">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell">
        <div className="relative overflow-hidden border border-[#c9a45c]/20 bg-[#17140f] px-6 py-14 text-center md:px-12 md:py-20">
          <p className="eyebrow">O próximo capítulo começa agora</p>
          <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-light text-white md:text-5xl">Encontre o veículo que combina com a sua trajetória.</h2>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row"><Button to="/estoque">Conhecer o estoque</Button><Button to="/contato" variant="secondary">Falar com a equipe</Button></div>
        </div>
      </section>
    </>
  );
}
