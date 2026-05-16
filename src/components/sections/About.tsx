"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { aboutImage, brand } from "@/data/site";
import { SECTION_IDS } from "@/lib/constants";
import { motion } from "framer-motion";
import { Award, Leaf, Sparkles } from "lucide-react";
import Image from "next/image";

const pillars = [
  {
    icon: Award,
    title: "Quality",
    description:
      "Premium ingredients sourced from trusted local farms and artisan producers.",
  },
  {
    icon: Leaf,
    title: "Freshness",
    description:
      "Seasonal menus that celebrate peak flavors — never frozen, always vibrant.",
  },
  {
    icon: Sparkles,
    title: "Experience",
    description:
      "Every visit is crafted to feel special — from ambiance to the final bite.",
  },
];

export function About() {
  return (
    <section
      id={SECTION_IDS.about}
      className="section-padding scroll-mt-header relative"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label="Our Story"
          title="Where Fire Meets Flavor"
          description="Born from a passion for open-flame cooking, Urban Flame Kitchen reimagines modern dining with warmth, artistry, and unforgettable taste."
        />

        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <ScrollReveal>
            <p className="mb-6 text-base leading-relaxed text-stone-400 sm:text-lg">
              In the heart of the city, Urban Flame Kitchen has become a destination
              for those who crave bold flavors without sacrificing refinement. Our
              open kitchen puts the drama of fire on full display — every sear, every
              flame, every plate tells a story of craft and care.
            </p>
            <p className="mb-8 text-base leading-relaxed text-stone-400 sm:text-lg">
              We believe great food brings people together. Whether you&apos;re
              celebrating a milestone or enjoying a quiet weeknight dinner, our team
              is dedicated to making every moment memorable.
            </p>
            <div className="rounded-2xl border border-stone-800/80 bg-stone-900/50 p-6">
              <p className="font-display mb-1 text-lg font-semibold text-amber-400">
                {brand.chef.name}
              </p>
              <p className="font-accent mb-3 text-sm text-stone-500">
                {brand.chef.title}
              </p>
              <p className="text-sm leading-relaxed text-stone-400">
                {brand.chef.bio}
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.15} direction="right">
            <motion.div
              className="relative aspect-[4/5] overflow-hidden rounded-2xl"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.4 }}
            >
              <Image
                src={aboutImage}
                alt="Chef preparing dishes in open kitchen"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/60 to-transparent" />
            </motion.div>
          </ScrollReveal>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-3">
          {pillars.map((pillar, i) => (
            <ScrollReveal key={pillar.title} delay={i * 0.1}>
              <motion.div
                className="rounded-2xl border border-stone-800/80 bg-stone-900/40 p-6 text-center transition-colors hover:border-amber-500/30 hover:bg-stone-900/60"
                whileHover={{ y: -4 }}
              >
                <pillar.icon
                  className="mx-auto mb-4 h-10 w-10 text-amber-500"
                  aria-hidden
                />
                <h3 className="font-display mb-2 text-lg font-semibold text-stone-100">
                  {pillar.title}
                </h3>
                <p className="text-sm leading-relaxed text-stone-400">
                  {pillar.description}
                </p>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
