interface Props {
  variant?: "hero" | "section";
  className?: string;
}

export function AuroraBackground({ variant = "hero", className = "" }: Props) {
  const intensity = variant === "hero" ? "opacity-70" : "opacity-40";
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden ${intensity} ${className}`}
    >
      <div className="aurora-grid absolute inset-0" />
      <div className="aurora-blob aurora-blob--a absolute -top-1/3 -left-1/4 h-[55rem] w-[55rem] rounded-full" />
      <div className="aurora-blob aurora-blob--b absolute -top-10 right-0 h-[45rem] w-[45rem] rounded-full" />
      <div className="aurora-blob aurora-blob--c absolute -bottom-1/3 left-1/3 h-[40rem] w-[40rem] rounded-full" />
    </div>
  );
}
