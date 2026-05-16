"use client";

import { FeaturedCard } from "@/components/ui/FeaturedCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { featuredDishes } from "@/data/featured";
import { SECTION_IDS } from "@/lib/constants";

export function Featured() {
  return (
    <section
      id={SECTION_IDS.featured}
      className="section-padding scroll-mt-header relative"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label="Signature Selection"
          title="Chef's Featured Dishes"
          description="Handpicked creations that define the Urban Flame experience — bold, beautiful, and unforgettable."
        />

        <div className="flex gap-6 overflow-x-auto pb-4 lg:grid lg:grid-cols-4 lg:overflow-visible lg:pb-0">
          {featuredDishes.map((dish, i) => (
            <FeaturedCard key={dish.id} dish={dish} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
