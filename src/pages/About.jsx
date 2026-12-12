import { Compass, Gem, HeartHandshake, ShieldCheck } from "lucide-react";
import Button from "../components/Button";
import PageHero from "../components/PageHero";

const image = "https://images.unsplash.com/photo-1562141961-b5d2bc89058f?auto=format&fit=crop&w=1600&q=85";

export default function About() {
  return (
    <>
      <PageHero eyebrow="Sobre a Titans" title="Mais do que automóveis. Escolhas que representam trajetórias.">A Titans Motors é uma revendedora demonstrativa criada para oferecer uma experiência de compra sofisticada, transparente e centrada nas pessoas.</PageHero>
      <main>
        <section className="section-shell grid items-center gap-12 lg:grid-cols-2">
          <div className="relative"><img src={image} alt="Detalhe de automóvel premium" className="aspect-[4/3] w-full object-cover grayscale-[20%]" /><div className="absolute -bottom-5 -right-3 border border-[#c9a45c]/40 bg-[#111] px-6 py-5 text-sm text-zinc-300 md:right-8">Curadoria, cuidado e propósito.</div></div>
          <div><p className="eyebrow">Nossa essência</p><h2 className="section-title">Cada veículo tem uma história. A próxima pode ser a sua.</h2><p className="mt-6 leading-8 text-zinc-400">Nosso conceito nasce da união entre paixão automotiva e atendimento consultivo. Selecionamos modelos de diferentes categorias com foco em qualidade, configuração e experiência.</p><p className="mt-4 leading-8 text-zinc-400">Este conteúdo é institucional e demonstrativo, desenvolvido como parte de um projeto acadêmico.</p></div>
        </section>
        <section className="border-y border-white/10 bg-[#0b0b0b]"><div className="section-shell grid gap-px bg-white/10 md:grid-cols-3">{[[Compass, "Missão", "Aproximar pessoas de escolhas automotivas especiais com clareza e cuidado."], [ShieldCheck, "Confiança", "Colocar transparência e respeito no centro de toda conversa."], [Gem, "Excelência", "Buscar qualidade em cada veículo, contato e detalhe da experiência."]].map(([Icon, title, text]) => <article key={title} className="bg-[#0b0b0b] p-8 md:p-10"><Icon className="text-[#c9a45c]" strokeWidth={1.4} /><h3 className="mt-6 text-xl text-white">{title}</h3><p className="mt-3 text-sm leading-7 text-zinc-500">{text}</p></article>)}</div></section>
        <section className="section-shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr]"><div><p className="eyebrow">O que nos move</p><h2 className="section-title">Atendimento com escuta. Curadoria com critério.</h2></div><div className="space-y-5">{["Seleção cuidadosa de veículos especiais", "Experiência simples, respeitosa e sem pressão", "Informação clara para decisões mais seguras"].map((value) => <div key={value} className="flex items-center gap-4 border-b border-white/10 pb-5 text-zinc-200"><HeartHandshake className="shrink-0 text-[#c9a45c]" />{value}</div>)}</div></section>
        <section className="px-5 pb-24 lg:px-8"><div className="mx-auto max-w-7xl bg-[#c9a45c] p-8 text-[#0b0b0b] md:flex md:items-center md:justify-between md:p-12"><div><p className="text-xs font-semibold uppercase tracking-[0.2em]">Conheça nossa curadoria</p><h2 className="mt-3 text-3xl font-medium">Seu próximo veículo espera por você.</h2></div><Button to="/estoque" variant="dark" className="mt-6 md:mt-0">Explorar estoque</Button></div></section>
      </main>
    </>
  );
}
