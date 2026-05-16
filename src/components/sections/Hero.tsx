"use client";

import { Button } from "@/components/ui/Button";
import { brand, heroImage } from "@/data/site";
import { SECTION_IDS } from "@/lib/constants";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Image from "next/image";

export function Hero() {
  return (
    <section
      id={SECTION_IDS.hero}
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      <Image
        src={heroImage}
        alt="Urban Flame Kitchen dining atmosphere"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-stone-950/70 via-stone-950/50 to-stone-950" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(245,158,11,0.12)_0%,_transparent_60%)]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-32 text-center sm:px-6 lg:px-8">
        <motion.span
          className="font-accent mb-4 inline-block text-sm font-semibold uppercase tracking-[0.25em] text-amber-400"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          Welcome to
        </motion.span>
        <motion.h1
          className="font-display mb-6 text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.7 }}
        >
          {brand.name}
        </motion.h1>
        <motion.p
          className="mx-auto mb-10 max-w-2xl text-lg text-stone-300 sm:text-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          {brand.tagline}
        </motion.p>
        <motion.div
          className="flex flex-col items-center justify-center gap-4 sm:flex-row"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65 }}
        >
          <Button href={`#${SECTION_IDS.menu}`} size="lg">
            View Menu
          </Button>
          <Button
            href={`#${SECTION_IDS.booking}`}
            variant="outline"
            size="lg"
          >
            Book a Table
          </Button>
        </motion.div>
      </div>

      <motion.a
        href={`#${SECTION_IDS.about}`}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-stone-400 transition-colors hover:text-amber-400"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{
          opacity: { delay: 1 },
          y: { repeat: Infinity, duration: 2 },
        }}
        aria-label="Scroll to about section"
      >
        <ChevronDown className="h-8 w-8" />
      </motion.a>
    </section>
  );
}
