import type { ComponentType } from "react";
import type { LucideProps } from "lucide-react";

type MetricCardProps = {
  label: string;
  value: string;
  icon: ComponentType<LucideProps>;
};

export function MetricCard({ label, value, icon: Icon }: MetricCardProps) {
  return (
    <div className="rounded-lg border border-line bg-soft-ivory p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-stone">{label}</p>
          <p className="mt-3 text-3xl font-semibold text-charcoal">{value}</p>
        </div>
        <span className="grid size-11 place-items-center rounded-md bg-mist text-moss">
          <Icon aria-hidden="true" className="size-5" strokeWidth={2} />
        </span>
      </div>
    </div>
  );
}
