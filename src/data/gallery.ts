import { images } from "@/data/images";

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  caption: string;
}

const g = images.gallery;

export const galleryImages: GalleryImage[] = [
  {
    id: "g1",
    src: g.dining,
    alt: "Elegant restaurant dining room",
    caption: "Our dining room",
  },
  {
    id: "g2",
    src: g.steak,
    alt: "Grilled steak with vegetables",
    caption: "Fire-grilled perfection",
  },
  {
    id: "g3",
    src: g.pizza,
    alt: "Artisan pizza from wood oven",
    caption: "Wood-fired classics",
  },
  {
    id: "g4",
    src: g.chef,
    alt: "Chef plating a dish",
    caption: "Crafted with care",
  },
  {
    id: "g5",
    src: g.kitchen,
    alt: "Open kitchen with flames",
    caption: "Open flame kitchen",
  },
  {
    id: "g6",
    src: g.brunch,
    alt: "Gourmet brunch spread",
    caption: "Brunch favorites",
  },
  {
    id: "g7",
    src: g.bar,
    alt: "Restaurant bar with cocktails",
    caption: "Craft cocktail bar",
  },
  {
    id: "g8",
    src: g.friends,
    alt: "Friends dining together",
    caption: "Memorable evenings",
  },
];
