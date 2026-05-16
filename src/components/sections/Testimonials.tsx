"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { TestimonialCard } from "@/components/ui/TestimonialCard";
import { testimonials } from "@/data/testimonials";
import { SECTION_IDS } from "@/lib/constants";

export function Testimonials() {
  return (
    <section
      id={SECTION_IDS.testimonials}
      className="section-padding scroll-mt-header relative"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label="Reviews"
          title="What Our Guests Say"
          description="Don't just take our word for it — hear from those who've experienced the Urban Flame difference."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <TestimonialCard key={t.id} testimonial={t} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
