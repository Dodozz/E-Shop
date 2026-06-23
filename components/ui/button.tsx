import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "danger";
};

const variants = {
  primary:
    "bg-charcoal text-soft-ivory shadow-sm hover:bg-moss focus-visible:outline-charcoal",
  secondary:
    "border border-line bg-soft-ivory text-charcoal hover:border-sage hover:text-moss focus-visible:outline-sage",
  ghost: "text-charcoal hover:bg-mist hover:text-moss focus-visible:outline-sage",
  danger:
    "border border-clay/30 bg-clay/10 text-clay hover:bg-clay hover:text-soft-ivory focus-visible:outline-clay",
};

export function Button({
  children,
  variant = "primary",
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-55 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
