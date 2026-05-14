import { useId } from "react";

interface Props {
  variant?: "blob" | "ring" | "grid" | "dots";
  gradient?: string;
  className?: string;
  style?: React.CSSProperties;
}

export function FloatingShape({
  variant = "blob",
  gradient = "from-fuchsia-500/40 to-cyan-400/40",
  className = "",
  style,
}: Props) {
  const reactId = useId();
  const patternId = `ws-${variant}-${reactId.replace(/:/g, "")}`;
  if (variant === "ring") {
    return (
      <div
        aria-hidden
        style={style}
        className={`pointer-events-none absolute rounded-full border border-white/20 animate-float ${className}`}
      />
    );
  }
  if (variant === "grid") {
    return (
      <svg
        aria-hidden
        style={style}
        className={`pointer-events-none absolute opacity-40 ${className}`}
        viewBox="0 0 200 200"
      >
        <defs>
          <pattern id={patternId} width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.4" />
          </pattern>
        </defs>
        <rect width="200" height="200" fill={`url(#${patternId})`} />
      </svg>
    );
  }
  if (variant === "dots") {
    return (
      <svg
        aria-hidden
        style={style}
        className={`pointer-events-none absolute opacity-50 ${className}`}
        viewBox="0 0 200 200"
      >
        <defs>
          <pattern id={patternId} width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1" fill="currentColor" />
          </pattern>
        </defs>
        <rect width="200" height="200" fill={`url(#${patternId})`} />
      </svg>
    );
  }
  return (
    <div
      aria-hidden
      style={style}
      className={`pointer-events-none absolute rounded-full bg-gradient-to-br ${gradient} blur-3xl animate-float ${className}`}
    />
  );
}
