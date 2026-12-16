import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function Button({
  children,
  to,
  href,
  variant = "primary",
  className = "",
  external = false,
  showArrow = true,
}) {
  const styles =
    variant === "outline"
      ? "border border-[#D6C3B0] bg-white/80 text-[#1C1917] hover:border-[#6D1221] hover:text-[#6D1221]"
      : variant === "gold"
        ? "bg-[#E8B86D] text-[#2D080F] hover:bg-[#F1C987]"
        : "bg-[#6D1221] text-white hover:bg-[#530D19]";

  const classes = `inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3 text-sm font-semibold shadow-sm transition duration-300 hover:-translate-y-0.5 ${styles} ${className}`;

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer" : undefined}
      >
        {children}
        {showArrow && <ArrowRight size={16} />}
      </a>
    );
  }

  return (
    <Link to={to || "/contact"} className={classes}>
      {children}
      {showArrow && <ArrowRight size={16} />}
    </Link>
  );
}
