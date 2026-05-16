"use client";

import type { GalleryImage } from "@/data/gallery";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import Image from "next/image";

interface GalleryItemProps {
  image: GalleryImage;
  index?: number;
  onClick?: () => void;
}

export function GalleryItem({ image, index = 0, onClick }: GalleryItemProps) {
  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      onClick={onClick}
      className={cn(
        "group relative aspect-square w-full overflow-hidden rounded-xl",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
      )}
      aria-label={`View ${image.caption}`}
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        className="object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <div className="absolute inset-0 flex items-end bg-gradient-to-t from-stone-950/90 via-stone-950/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <span className="font-accent p-4 text-sm font-medium text-stone-100">
          {image.caption}
        </span>
      </div>
    </motion.button>
  );
}
