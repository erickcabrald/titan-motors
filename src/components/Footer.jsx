import { AtSign, CarFront, Mail, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#080808]">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="lg:col-span-2">
          <div className="mb-5 flex items-center gap-3 text-white">
            <CarFront className="text-[#c9a45c]" />
            <strong className="tracking-[0.2em]">TITANS MOTORS</strong>
          </div>
          <p className="max-w-md text-sm leading-7 text-zinc-400">
            Curadoria automotiva para quem busca veículos especiais, atendimento cuidadoso e uma experiência à altura de cada conquista.
          </p>
        </div>
        <div>
          <h3 className="mb-5 text-xs uppercase tracking-[0.2em] text-[#c9a45c]">Navegue</h3>
          <div className="flex flex-col gap-3 text-sm text-zinc-400">
            <Link to="/">Início</Link><Link to="/estoque">Estoque</Link>
            <Link to="/sobre">Sobre nós</Link><Link to="/contato">Contato</Link>
          </div>
        </div>
        <div>
          <h3 className="mb-5 text-xs uppercase tracking-[0.2em] text-[#c9a45c]">Conecte-se</h3>
          <div className="flex gap-3">
            <a className="social-icon" href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram"><AtSign size={18} /></a>
            <a className="social-icon" href="mailto:contato@titansmotors.com.br" aria-label="E-mail"><Mail size={18} /></a>
            <a className="social-icon" href="https://wa.me/5511999999999" target="_blank" rel="noreferrer" aria-label="WhatsApp demonstrativo"><MessageCircle size={18} /></a>
          </div>
          <p className="mt-4 text-xs text-zinc-600">Canais de contato demonstrativos.</p>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-6 text-center text-xs text-zinc-600">
        © {new Date().getFullYear()} Titans Motors. Projeto acadêmico demonstrativo.
      </div>
    </footer>
  );
}
