import type { ComponentType } from "react";

interface Props {
  icon: ComponentType<{ className?: string }>;
  gradient?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZES = {
  sm: "h-10 w-10 rounded-lg",
  md: "h-12 w-12 rounded-xl",
  lg: "h-14 w-14 rounded-2xl",
};

const ICON_SIZE = { sm: "h-5 w-5", md: "h-6 w-6", lg: "h-7 w-7" };

export function GradientIconTile({
  icon: Icon,
  gradient = "from-fuchsia-500 to-cyan-500",
  size = "md",
  className = "",
}: Props) {
  return (
    <div
      className={`relative inline-flex items-center justify-center bg-gradient-to-br ${gradient} text-white shadow-lg shadow-fuchsia-500/25 transition duration-300 group-hover:scale-110 group-hover:-rotate-3 group-hover:halo-glow ${SIZES[size]} ${className}`}
    >
      <span className="pointer-events-none absolute inset-0 rounded-[inherit] bg-gradient-to-tr from-white/30 to-transparent opacity-60" />
      <span
        aria-hidden
        className="pointer-events-none absolute -inset-2 rounded-[inherit] bg-gradient-to-br opacity-0 blur-xl transition group-hover:opacity-50"
        style={{ backgroundImage: `linear-gradient(135deg, currentColor, transparent)` }}
      />
      <Icon className={`relative ${ICON_SIZE[size]}`} />
    </div>
  );
}
