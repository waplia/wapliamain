import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
}

export function GlassCard({ children, className = "" }: GlassCardProps) {
  return (
    <div className={`glass rounded-2xl p-6 relative overflow-hidden ${className}`}>
      {children}
    </div>
  );
}
