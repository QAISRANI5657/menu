"use client";

import { Button } from "@/components/ui/Button";
import type { MenuItem } from "@/data/menu";
import { cn, formatPrice } from "@/lib/utils";
import { motion } from "framer-motion";
import { Flame } from "lucide-react";
import Image from "next/image";

interface MenuCardProps {
  item: MenuItem;
  onOrder?: (name: string) => void;
}

export function MenuCard({ item, onOrder }: MenuCardProps) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      className={cn(
        "group overflow-hidden rounded-2xl border border-stone-800/80 bg-stone-900/50 backdrop-blur-sm",
        "hover:border-amber-500/30 hover:shadow-xl hover:shadow-amber-500/5"
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent" />
        {item.popular && (
          <span className="font-accent absolute left-3 top-3 flex items-center gap-1 rounded-full bg-amber-500/90 px-2.5 py-1 text-xs font-semibold text-stone-950">
            <Flame className="h-3 w-3" aria-hidden />
            Popular
          </span>
        )}
      </div>
      <div className="p-5">
        <div className="mb-2 flex items-start justify-between gap-3">
          <h3 className="font-display text-lg font-semibold text-stone-50">
            {item.name}
          </h3>
          <span className="shrink-0 font-accent text-lg font-semibold text-amber-400">
            {formatPrice(item.price)}
          </span>
        </div>
        <p className="mb-4 text-sm leading-relaxed text-stone-400">
          {item.description}
        </p>
        <Button
          variant="outline"
          size="sm"
          className="w-full"
          onClick={() => onOrder?.(item.name)}
        >
          Order Now
        </Button>
      </div>
    </motion.article>
  );
}
