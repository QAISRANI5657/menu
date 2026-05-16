import { brand, contact, navLinks, socials } from "@/data/site";
import { SECTION_IDS } from "@/lib/constants";
import { Flame } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-stone-800/80 bg-stone-950">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <a
              href={`#${SECTION_IDS.hero}`}
              className="font-display mb-4 flex items-center gap-2 text-xl font-semibold text-stone-50"
            >
              <Flame className="h-6 w-6 text-amber-500" aria-hidden />
              {brand.name}
            </a>
            <p className="max-w-sm text-sm leading-relaxed text-stone-400">
              {brand.description}
            </p>
          </div>

          <div>
            <h3 className="font-accent mb-4 text-sm font-semibold uppercase tracking-wider text-stone-300">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-stone-400 transition-colors hover:text-amber-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-accent mb-4 text-sm font-semibold uppercase tracking-wider text-stone-300">
              Contact
            </h3>
            <address className="space-y-2 text-sm not-italic text-stone-400">
              <p>{contact.address}</p>
              <p>
                <a
                  href={`tel:${contact.phone.replace(/\D/g, "")}`}
                  className="hover:text-amber-400"
                >
                  {contact.phone}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${contact.email}`}
                  className="hover:text-amber-400"
                >
                  {contact.email}
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-stone-800/80 pt-8 sm:flex-row">
          <p className="text-sm text-stone-500">
            &copy; {year} {brand.name}. All rights reserved.
          </p>
          <div className="flex justify-center gap-4 sm:justify-end">
            {socials.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-stone-400 transition-colors hover:text-amber-400"
                aria-label={social.label}
              >
                {social.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}


