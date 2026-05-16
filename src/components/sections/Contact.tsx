"use client";

import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { contact, socials } from "@/data/site";
import { SECTION_IDS } from "@/lib/constants";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

export function Contact() {
  return (
    <section
      id={SECTION_IDS.contact}
      className="section-padding scroll-mt-header relative z-10 border-t border-stone-800/80 bg-stone-950 text-stone-50"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label="Visit Us"
          title="Get in Touch"
          description="We'd love to hear from you. Drop by, call ahead, or message us anytime."
        />

        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <ScrollReveal>
            <div className="space-y-6 rounded-2xl border border-stone-800/80 bg-stone-900/90 p-6 backdrop-blur-sm sm:p-8">
              <div className="flex gap-4">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-amber-500" aria-hidden />
                <div>
                  <h3 className="font-accent mb-1 font-semibold text-stone-100">
                    Address
                  </h3>
                  <p className="text-stone-300">{contact.address}</p>
                </div>
              </div>

              <div className="flex gap-4">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-amber-500" aria-hidden />
                <div>
                  <h3 className="font-accent mb-1 font-semibold text-stone-100">
                    Phone
                  </h3>
                  <a
                    href={`tel:${contact.phone.replace(/\D/g, "")}`}
                    className="text-stone-300 transition-colors hover:text-amber-400"
                  >
                    {contact.phone}
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <Mail className="mt-1 h-5 w-5 shrink-0 text-amber-500" aria-hidden />
                <div>
                  <h3 className="font-accent mb-1 font-semibold text-stone-100">
                    Email
                  </h3>
                  <a
                    href={`mailto:${contact.email}`}
                    className="text-stone-300 transition-colors hover:text-amber-400"
                  >
                    {contact.email}
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-amber-500" aria-hidden />
                <div>
                  <h3 className="font-accent mb-1 font-semibold text-stone-100">
                    Hours
                  </h3>
                  <ul className="space-y-1 text-stone-300">
                    {contact.hours.map((h) => (
                      <li key={h.days}>
                        <span className="font-medium text-stone-100">{h.days}:</span>{" "}
                        <span className="text-stone-300">{h.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-wrap justify-center gap-3 pt-2">
                {socials.map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-accent rounded-full border border-stone-600 bg-stone-800/50 px-4 py-2 text-sm text-stone-200 transition-colors hover:border-amber-500/50 hover:bg-stone-800 hover:text-amber-400"
                  >
                    {s.name}
                  </a>
                ))}
              </div>

              <Button
                href={`https://wa.me/${contact.whatsapp}`}
                variant="whatsapp"
                size="lg"
                className="mx-auto mt-4 flex w-fit"
              >
                <MessageCircle className="h-5 w-5" aria-hidden />
                Chat on WhatsApp
              </Button>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.15} direction="right">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-stone-800/80 bg-stone-900">
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-gradient-to-br from-stone-800 via-stone-900 to-stone-950 p-8 text-center">
                <MapPin className="mb-4 h-12 w-12 text-amber-500" aria-hidden />
                <p className="font-display mb-2 text-xl font-semibold text-stone-50">
                  Find Us Downtown
                </p>
                <p className="text-sm text-stone-300">{contact.address}</p>
                <p className="mt-4 font-mono text-xs text-stone-500">
                  {contact.mapCoords.lat.toFixed(4)}° N,{" "}
                  {Math.abs(contact.mapCoords.lng).toFixed(4)}° W
                </p>
              </div>
              <div className="absolute inset-0 opacity-20">
                <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern
                      id="grid"
                      width="32"
                      height="32"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M 32 0 L 0 0 0 32"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="0.5"
                        className="text-stone-600"
                      />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
