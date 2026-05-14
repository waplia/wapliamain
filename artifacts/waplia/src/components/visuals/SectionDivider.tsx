interface Props {
  variant?: "wave" | "tilt" | "curve";
  flip?: boolean;
  fromColor?: string;
  className?: string;
}

export function SectionDivider({
  variant = "wave",
  flip = false,
  fromColor = "currentColor",
  className = "",
}: Props) {
  const transform = flip ? "rotate(180deg)" : undefined;
  const path =
    variant === "wave"
      ? "M0,32 C240,96 480,0 720,32 C960,64 1200,16 1440,48 L1440,80 L0,80 Z"
      : variant === "tilt"
        ? "M0,0 L1440,80 L1440,80 L0,80 Z"
        : "M0,80 Q720,0 1440,80 L1440,80 L0,80 Z";

  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      style={{ transform }}
      className={`pointer-events-none block h-12 w-full ${className}`}
    >
      <path d={path} fill={fromColor} />
    </svg>
  );
}
