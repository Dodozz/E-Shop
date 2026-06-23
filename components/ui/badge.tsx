import type { ReactNode } from "react";

type BadgeProps = {
  children: ReactNode;
  tone?: "sage" | "clay" | "neutral";
};

const tones = {
  sage: "border-sage/30 bg-sage/10 text-moss",
  clay: "border-clay/30 bg-clay/10 text-clay",
  neutral: "border-line bg-soft-ivory text-stone",
};

export function Badge({ children, tone = "neutral" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${tones[tone]}`}
    >
      {children}
    </span>
  );
}
