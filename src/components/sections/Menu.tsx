"use client";

import { MenuCard } from "@/components/ui/MenuCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  menuCategories,
  menuItems,
  type MenuCategory,
} from "@/data/menu";
import { SECTION_IDS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

export function Menu() {
  const [activeCategory, setActiveCategory] =
    useState<MenuCategory>("starters");

  const filtered = menuItems.filter((item) => item.category === activeCategory);

  const handleOrder = (name: string) => {
    alert(`Thanks! "${name}" has been added to your order (demo).`);
  };

  return (
    <section
      id={SECTION_IDS.menu}
      className="section-padding scroll-mt-header relative bg-stone-900/30"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label="Our Menu"
          title="Crafted to Delight"
          description="Explore our seasonal selection — each dish prepared with fire-kissed technique and premium ingredients."
        />

        <div className="mb-10 flex flex-wrap justify-center gap-2 sm:gap-3">
          {menuCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={cn(
                "font-accent rounded-full px-4 py-2 text-sm font-medium transition-all sm:px-5 sm:py-2.5",
                activeCategory === cat.id
                  ? "bg-gradient-to-r from-amber-500 to-orange-600 text-stone-950 shadow-lg shadow-amber-500/20"
                  : "border border-stone-700 bg-stone-900/50 text-stone-300 hover:border-amber-500/40 hover:text-amber-400"
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3 }}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            {filtered.map((item) => (
              <MenuCard key={item.id} item={item} onOrder={handleOrder} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
