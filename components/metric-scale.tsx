"use client";

import clsx from "clsx";
import type { MetricName } from "@/lib/types";

const labels: Record<MetricName, string> = {
  energy: "Energia mentale",
  stress: "Stress",
  focus: "Focus"
};

type MetricScaleProps = {
  name: MetricName;
  value: number;
  onChange: (value: number) => void;
};

export function MetricScale({ name, value, onChange }: MetricScaleProps) {
  return (
    <fieldset className="space-y-3">
      <legend className="text-sm font-black text-navy">{labels[name]}</legend>
      <div className="grid grid-cols-5 gap-2">
        {[1, 2, 3, 4, 5].map((rating) => (
          <button
            key={rating}
            type="button"
            onClick={() => onChange(rating)}
            className={clsx(
              "flex aspect-square items-center justify-center rounded-md border text-sm font-black transition",
              value === rating
                ? "border-navy bg-navy text-warm shadow-soft"
                : "border-line bg-white/65 text-charcoal hover:border-sage"
            )}
            aria-pressed={value === rating}
          >
            {rating}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
