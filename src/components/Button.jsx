import { Link } from "react-router-dom";

const styles = {
  primary:
    "bg-[#c9a45c] text-[#0b0b0b] hover:bg-[#dfbb76] border border-[#c9a45c]",
  secondary:
    "bg-transparent text-white hover:bg-white/10 border border-white/25",
  dark: "bg-[#111] text-white hover:bg-[#1c1c1c] border border-white/10",
};

export default function Button({
  to,
  href,
  children,
  variant = "primary",
  className = "",
  ...props
}) {
  const classes = `inline-flex min-h-12 items-center justify-center gap-2 px-6 text-xs font-semibold uppercase tracking-[0.16em] transition-colors ${styles[variant]} ${className}`;

  if (to) return <Link className={classes} to={to}>{children}</Link>;
  if (href) return <a className={classes} href={href} {...props}>{children}</a>;
  return <button className={classes} {...props}>{children}</button>;
}
