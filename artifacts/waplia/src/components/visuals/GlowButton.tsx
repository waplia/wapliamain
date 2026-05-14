import { Link } from "wouter";
import type { ReactNode } from "react";

interface BaseProps {
  children: ReactNode;
  variant?: "primary" | "ghost";
  size?: "md" | "lg";
  className?: string;
}

interface LinkProps extends BaseProps {
  href: string;
  external?: boolean;
  onClick?: never;
  type?: never;
  disabled?: never;
}

interface ButtonProps extends BaseProps {
  href?: undefined;
  external?: never;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
}

type Props = LinkProps | ButtonProps;

const SIZES = {
  md: "px-7 py-3 text-sm",
  lg: "px-8 py-3.5 text-sm md:text-base",
};

export function GlowButton(props: Props) {
  const { children, variant = "primary", size = "md", className = "" } = props;

  const inner =
    variant === "primary"
      ? "relative inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-br from-fuchsia-500 via-violet-500 to-cyan-500 font-semibold text-white shadow-lg shadow-fuchsia-500/30 transition hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-fuchsia-500/40"
      : "relative inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/5 font-semibold text-white backdrop-blur transition hover:bg-white/10";

  const cls = `glow-btn ${inner} ${SIZES[size]} ${className}`;

  const content = (
    <>
      {variant === "primary" && (
        <span className="glow-btn__halo pointer-events-none absolute inset-0 rounded-full" aria-hidden />
      )}
      <span className="relative">{children}</span>
    </>
  );

  if ("href" in props && props.href) {
    if (props.external) {
      return (
        <a href={props.href} target="_blank" rel="noreferrer" className={cls}>
          {content}
        </a>
      );
    }
    return (
      <Link href={props.href} className={cls}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={(props as ButtonProps).type || "button"}
      onClick={(props as ButtonProps).onClick}
      disabled={(props as ButtonProps).disabled}
      className={`${cls} disabled:cursor-not-allowed disabled:opacity-60`}
    >
      {content}
    </button>
  );
}
