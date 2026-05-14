interface Props {
  className?: string;
  intensity?: "soft" | "bold";
}

export function MeshGradient({ className = "", intensity = "soft" }: Props) {
  const opacity = intensity === "bold" ? "opacity-90" : "opacity-60";
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden ${opacity} ${className}`}
    >
      <div className="mesh-gradient" />
      <div className="mesh-gradient mesh-gradient--alt" />
    </div>
  );
}
