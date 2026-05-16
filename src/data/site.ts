import { SECTION_IDS } from "@/lib/constants";
import { images } from "@/data/images";

export const brand = {
  name: "Urban Flame Kitchen",
  shortName: "Urban Flame",
  tagline: "Taste the Experience of Modern Fine Dining",
  description:
    "Urban Flame Kitchen blends open-fire cooking with contemporary cuisine — where bold flavors meet refined hospitality in the heart of the city.",
  chef: {
    name: "Chef Marcus Rivera",
    title: "Executive Chef & Founder",
    bio: "Trained in Barcelona and Tokyo, Marcus brings a global fire-kissed perspective to every plate — honoring tradition while pushing boundaries.",
    image: images.chef,
  },
} as const;

export const navLinks = [
  { label: "About", href: `#${SECTION_IDS.about}` },
  { label: "Menu", href: `#${SECTION_IDS.menu}` },
  { label: "Featured", href: `#${SECTION_IDS.featured}` },
  { label: "Book", href: `#${SECTION_IDS.booking}` },
  { label: "Gallery", href: `#${SECTION_IDS.gallery}` },
  { label: "Contact", href: `#${SECTION_IDS.contact}` },
] as const;

export const contact = {
  address: "Downtown District, New York",
  phone: "+923363458484",
  email: "qaisrani5657@gmail.com",
  hours: [
    { days: "Mon – Thu", time: "11:00 AM – 10:00 PM" },
    { days: "Fri – Sat", time: "11:00 AM – 11:30 PM" },
    { days: "Sunday", time: "10:00 AM – 9:00 PM" },
  ],
  whatsapp: "923363458484",
  mapCoords: { lat: 40.7228, lng: -73.996 },
} as const;

export const socials = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/muhammad-saran-muslim/",
    label: "Muhammad Saran Muslim on LinkedIn",
  },
] as const;

export const heroImage = images.hero;
export const aboutImage = images.about;
