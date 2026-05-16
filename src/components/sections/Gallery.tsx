"use client";

import { GalleryItem } from "@/components/ui/GalleryItem";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { galleryImages } from "@/data/gallery";
import { SECTION_IDS } from "@/lib/constants";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { X } from "lucide-react";

export function Gallery() {
  const [lightbox, setLightbox] = useState<string | null>(null);
  const active = galleryImages.find((img) => img.id === lightbox);

  return (
    <section
      id={SECTION_IDS.gallery}
      className="section-padding scroll-mt-header relative bg-stone-900/30"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label="Gallery"
          title="A Feast for the Eyes"
          description="Step inside our world — from sizzling plates to candlelit evenings."
        />

        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          {galleryImages.map((image, i) => (
            <GalleryItem
              key={image.id}
              image={image}
              index={i}
              onClick={() => setLightbox(image.id)}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-stone-950/95 p-4 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            role="dialog"
            aria-modal
            aria-label="Image lightbox"
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              className="absolute right-4 top-4 rounded-full bg-stone-800 p-2 text-stone-300 hover:text-white"
              aria-label="Close lightbox"
            >
              <X className="h-6 w-6" />
            </button>
            <motion.div
              className="relative max-h-[85vh] w-full max-w-4xl overflow-hidden rounded-2xl"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={active.src}
                alt={active.alt}
                width={1200}
                height={800}
                className="h-auto max-h-[85vh] w-full object-contain"
              />
              <p className="font-accent absolute bottom-0 left-0 right-0 bg-gradient-to-t from-stone-950 to-transparent p-6 text-center text-lg text-stone-100">
                {active.caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
