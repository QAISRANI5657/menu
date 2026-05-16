"use client";

import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  label?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  label,
  title,
  description,
  align = "center",
  className,
}: SectionHeadingProps) {
  return (
    <ScrollReveal className={cn("mb-12 lg:mb-16", className)}>
      <div
        className={cn(
          "max-w-2xl",
          align === "center" && "mx-auto text-center"
        )}
      >
        {label && (
          <span className="font-accent mb-3 inline-block text-sm font-semibold uppercase tracking-[0.2em] text-amber-500">
            {label}
          </span>
        )}
        <h2 className="font-display text-3xl font-semibold tracking-tight text-stone-50 sm:text-4xl lg:text-5xl">
          {title}
        </h2>
        {description && (
          <p className="mt-4 text-base leading-relaxed text-stone-400 sm:text-lg">
            {description}
          </p>
        )}
      </div>
    </ScrollReveal>
  );
}
