import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

export default function Button({
  children,
  to,
  href,
  variant = "primary",
  className = "",
  external = false,
}) {
  const styles =
    variant === "outline"
      ? "border border-white/20 text-white hover:border-[#c5ff4a] hover:text-[#c5ff4a]"
      : variant === "dark"
        ? "bg-[#101a3e] text-white hover:bg-white hover:text-[#101a3e]"
        : "bg-[#c5ff4a] text-[#101a3e] hover:bg-white";

  const classes = `inline-flex items-center justify-center gap-3 rounded-full px-7 py-4 text-sm font-extrabold transition duration-300 hover:-translate-y-1 ${styles} ${className}`;

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer" : undefined}
      >
        {children}
        <ArrowUpRight size={18} />
      </a>
    );
  }

  return (
    <Link to={to || "/contact"} className={classes}>
      {children}
      <ArrowUpRight size={18} />
    </Link>
  );
}
