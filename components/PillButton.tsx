import type { ReactNode } from "react";
import Link from "next/link";

type PillButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  external?: boolean;
};

export function PillButton({
  href,
  children,
  variant = "primary",
  external = false,
}: PillButtonProps) {
  const baseClass =
    "inline-flex items-center justify-center rounded-full px-6 py-3.5 text-sm font-bold tracking-wide transition-transform active:scale-[0.98] min-h-[48px]";

  const variantClass =
    variant === "primary"
      ? "bg-[var(--color-gold)] text-[var(--color-charcoal)] hover:brightness-105"
      : "border-2 border-[var(--color-charcoal)] bg-transparent text-[var(--color-charcoal)] hover:bg-[var(--color-beige)]";

  const className = `${baseClass} ${variantClass}`;

  if (external) {
    return (
      <a
        href={href}
        className={className}
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
