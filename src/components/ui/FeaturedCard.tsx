"use client";

import type { FeaturedDish } from "@/data/featured";
import { formatPrice } from "@/lib/utils";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { ChefHat } from "lucide-react";
import Image from "next/image";

interface FeaturedCardProps {
  dish: FeaturedDish;
  index?: number;
}

export function FeaturedCard({ dish, index = 0 }: FeaturedCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className={cn(
        "group relative min-w-[280px] flex-1 overflow-hidden rounded-2xl border border-stone-800/80",
        "bg-stone-900/50 sm:min-w-0"
      )}
    >
      <div className="relative aspect-[3/4] overflow-hidden sm:aspect-[4/5]">
        <Image
          src={dish.image}
          alt={dish.name}
          fill
          sizes="(max-width: 768px) 280px, 25vw"
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/40 to-transparent" />
        {dish.chefsSpecial && (
          <span className="font-accent absolute right-3 top-3 flex items-center gap-1.5 rounded-full bg-amber-500 px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-stone-950">
            <ChefHat className="h-3.5 w-3.5" aria-hidden />
            Chef&apos;s Special
          </span>
        )}
        <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
          <h3 className="font-display mb-2 text-xl font-semibold text-white sm:text-2xl">
            {dish.name}
          </h3>
          <p className="mb-3 line-clamp-2 text-sm text-stone-300">
            {dish.description}
          </p>
          <span className="font-accent text-xl font-bold text-amber-400">
            {formatPrice(dish.price)}
          </span>
        </div>
      </div>
    </motion.article>
  );
}
