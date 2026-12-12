export default function PageHero({ eyebrow, title, children }) {
  return (
    <section className="border-b border-white/10 bg-[#0d0d0d] px-5 pb-16 pt-36 lg:px-8 lg:pb-20 lg:pt-44">
      <div className="mx-auto max-w-7xl">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-5 max-w-4xl text-4xl font-light leading-tight text-white md:text-6xl">{title}</h1>
        {children && <p className="mt-6 max-w-2xl text-base leading-8 text-zinc-400">{children}</p>}
      </div>
    </section>
  );
}
