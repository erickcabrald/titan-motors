import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { CarFront, Menu, X } from "lucide-react";
import Button from "./Button";

const links = [
  ["/", "Início"],
  ["/estoque", "Estoque"],
  ["/sobre", "Sobre nós"],
  ["/contato", "Contato"],
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#0b0b0b]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="grid size-10 place-items-center border border-[#c9a45c]/60 text-[#c9a45c]">
            <CarFront size={21} strokeWidth={1.5} />
          </span>
          <span className="leading-none">
            <strong className="block text-[15px] tracking-[0.22em] text-white">TITANS</strong>
            <span className="mt-1 block text-[9px] tracking-[0.45em] text-[#c9a45c]">MOTORS</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Navegação principal">
          {links.map(([to, label]) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `text-xs uppercase tracking-[0.16em] transition-colors ${isActive ? "text-[#dfbb76]" : "text-zinc-300 hover:text-white"}`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
        <Button to="/estoque" className="hidden lg:inline-flex">Ver veículos</Button>
        <button
          className="grid size-11 place-items-center text-white md:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-white/10 bg-[#0b0b0b] px-5 py-6 md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col">
            {links.map(([to, label]) => (
              <NavLink
                key={to}
                to={to}
                onClick={() => setOpen(false)}
                className="border-b border-white/10 py-4 text-sm uppercase tracking-[0.18em] text-zinc-200"
              >
                {label}
              </NavLink>
            ))}
            <Button to="/estoque" className="mt-5" onClick={() => setOpen(false)}>Ver veículos</Button>
          </div>
        </nav>
      )}
    </header>
  );
}
