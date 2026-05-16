"use client";

import type { Testimonial } from "@/data/testimonials";
import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import Image from "next/image";

interface TestimonialCardProps {
  testimonial: Testimonial;
  index?: number;
}

export function TestimonialCard({ testimonial, index = 0 }: TestimonialCardProps) {
  return (
    <motion.blockquote
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
      className="flex h-full flex-col rounded-2xl border border-stone-800/80 bg-stone-900/40 p-6 backdrop-blur-sm"
    >
      <Quote className="mb-4 h-8 w-8 text-amber-500/40" aria-hidden />
      <div className="mb-4 flex gap-0.5" aria-label={`${testimonial.rating} out of 5 stars`}>
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star
            key={i}
            className="h-4 w-4 fill-amber-400 text-amber-400"
            aria-hidden
          />
        ))}
      </div>
      <p className="mb-6 flex-1 text-sm leading-relaxed text-stone-300 sm:text-base">
        &ldquo;{testimonial.quote}&rdquo;
      </p>
      <footer className="flex items-center gap-3">
        <Image
          src={testimonial.avatar}
          alt=""
          width={48}
          height={48}
          className="rounded-full bg-stone-800"
          unoptimized
        />
        <div>
          <cite className="font-accent not-italic font-semibold text-stone-100">
            {testimonial.name}
          </cite>
          <p className="text-xs text-stone-500">{testimonial.role}</p>
        </div>
      </footer>
    </motion.blockquote>
  );
}
