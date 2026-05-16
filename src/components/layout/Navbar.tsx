"use client";

import { MobileMenu } from "@/components/layout/MobileMenu";
import { Button } from "@/components/ui/Button";
import { brand, navLinks } from "@/data/site";
import { SECTION_IDS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Flame, Menu } from "lucide-react";
import { useEffect, useState } from "react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        className={cn(
          "fixed left-0 right-0 top-0 z-50 transition-all duration-300",
          scrolled
            ? "border-b border-stone-800/50 bg-stone-950/70 py-3 shadow-lg backdrop-blur-md"
            : "bg-transparent py-5"
        )}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a
            href={`#${SECTION_IDS.hero}`}
            className="font-display flex items-center gap-2 text-lg font-semibold text-stone-50 sm:text-xl"
          >
            <Flame className="h-6 w-6 text-amber-500" aria-hidden />
            <span className="hidden sm:inline">{brand.shortName}</span>
            <span className="sm:hidden">UFK</span>
          </a>

          <nav
            className="hidden items-center gap-8 lg:flex"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-accent text-sm font-medium text-stone-300 transition-colors hover:text-amber-400"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:block">
            <Button href={`#${SECTION_IDS.booking}`} size="sm">
              Book a Table
            </Button>
          </div>

          <button
            type="button"
            className="rounded-lg p-2 text-stone-300 transition-colors hover:bg-stone-800 lg:hidden"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            aria-expanded={mobileOpen}
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </motion.header>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
