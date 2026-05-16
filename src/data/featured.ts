import { images } from "@/data/images";

export interface FeaturedDish {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  chefsSpecial?: boolean;
}

const f = images.featured;

export const featuredDishes: FeaturedDish[] = [
  {
    id: "f1",
    name: "Flame-Grilled Tomahawk",
    description:
      "A show-stopping 32oz tomahawk for two — carved tableside with chimichurri and roasted garlic.",
    price: 89,
    image: f.tomahawk,
    chefsSpecial: true,
  },
  {
    id: "f2",
    name: "Lobster Thermidor",
    description:
      "Maine lobster in cognac cream, gruyère crust, and micro herbs — our signature celebration dish.",
    price: 58,
    image: f.lobster,
    chefsSpecial: true,
  },
  {
    id: "f3",
    name: "Truffle Tagliatelle",
    description:
      "Hand-rolled pasta tossed in black truffle butter with parmesan and seasonal greens.",
    price: 32,
    image: f.pasta,
  },
  {
    id: "f4",
    name: "Wood-Fired Pizza Margherita",
    description:
      "San Marzano tomatoes, buffalo mozzarella, and basil from our rooftop garden.",
    price: 19,
    image: f.pizza,
  },
];
