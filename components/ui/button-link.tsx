import Link from "next/link";
import type { ComponentType, ReactNode } from "react";
import type { LucideProps } from "lucide-react";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  icon?: ComponentType<LucideProps>;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
};

const variants = {
  primary:
    "bg-charcoal text-soft-ivory shadow-sm hover:bg-moss focus-visible:outline-charcoal",
  secondary:
    "border border-line bg-soft-ivory text-charcoal hover:border-sage hover:text-moss focus-visible:outline-sage",
  ghost: "text-charcoal hover:text-moss focus-visible:outline-sage",
};

export function ButtonLink({
  href,
  children,
  icon: Icon,
  variant = "primary",
  className = "",
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${variants[variant]} ${className}`}
    >
      {Icon ? <Icon aria-hidden="true" className="size-4" strokeWidth={2} /> : null}
      <span>{children}</span>
    </Link>
  );
}
