import { images } from "@/data/images";

export type MenuCategory =
  | "starters"
  | "mains"
  | "burgers"
  | "desserts"
  | "drinks";

export interface MenuItem {
  id: string;
  category: MenuCategory;
  name: string;
  description: string;
  price: number;
  image: string;
  popular?: boolean;
}

export const menuCategories: {
  id: MenuCategory;
  label: string;
}[] = [
  { id: "starters", label: "Starters" },
  { id: "mains", label: "Main Course" },
  { id: "burgers", label: "Burgers" },
  { id: "desserts", label: "Desserts" },
  { id: "drinks", label: "Drinks" },
];

const m = images.menu;

export const menuItems: MenuItem[] = [
  {
    id: "s1",
    category: "starters",
    name: "Charred Octopus",
    description:
      "Tender octopus with smoked paprika butter, preserved lemon, and charred broccolini.",
    price: 18,
    image: m.octopus,
    popular: true,
  },
  {
    id: "s2",
    category: "starters",
    name: "Flame-Kissed Burrata",
    description:
      "Creamy burrata over heirloom tomatoes, basil oil, and grilled sourdough crostini.",
    price: 14,
    image: m.burrata,
  },
  {
    id: "s3",
    category: "starters",
    name: "Crispy Calamari",
    description:
      "Lightly fried calamari with lemon aioli, pickled peppers, and fresh herbs.",
    price: 13,
    image: m.calamari,
  },
  {
    id: "s4",
    category: "starters",
    name: "Smoked Salmon Tartare",
    description:
      "House-smoked salmon with avocado, capers, dill crème, and rye crisps.",
    price: 16,
    image: m.salmon,
  },
  {
    id: "s5",
    category: "starters",
    name: "Truffle Arancini",
    description:
      "Golden risotto balls with black truffle, parmesan, and roasted garlic aioli.",
    price: 12,
    image: m.arancini,
  },
  {
    id: "m1",
    category: "mains",
    name: "Dry-Aged Ribeye",
    description:
      "28-day dry-aged ribeye with bone marrow butter, charred shallots, and pomme purée.",
    price: 48,
    image: m.ribeye,
    popular: true,
  },
  {
    id: "m2",
    category: "mains",
    name: "Pan-Seared Sea Bass",
    description:
      "Crispy skin sea bass with saffron beurre blanc, fennel, and citrus gremolata.",
    price: 36,
    image: m.seaBass,
  },
  {
    id: "m3",
    category: "mains",
    name: "Herb-Crusted Lamb Rack",
    description:
      "Rosemary-crusted lamb with red wine jus, roasted root vegetables, and mint gremolata.",
    price: 42,
    image: m.lamb,
  },
  {
    id: "m4",
    category: "mains",
    name: "Wild Mushroom Risotto",
    description:
      "Creamy arborio rice with porcini, truffle oil, and aged parmesan shavings.",
    price: 28,
    image: m.risotto,
  },
  {
    id: "m5",
    category: "mains",
    name: "Fire-Roasted Half Chicken",
    description:
      "Brick-pressed chicken with chimichurri, grilled lemon, and seasonal vegetables.",
    price: 26,
    image: m.chicken,
  },
  {
    id: "b1",
    category: "burgers",
    name: "Urban Flame Burger",
    description:
      "Wagyu blend patty, aged cheddar, caramelized onions, and house flame sauce.",
    price: 22,
    image: m.burger,
    popular: true,
  },
  {
    id: "b2",
    category: "burgers",
    name: "Truffle Mushroom Burger",
    description:
      "Grass-fed beef, wild mushrooms, truffle aioli, and gruyère on brioche.",
    price: 20,
    image: m.mushroomBurger,
  },
  {
    id: "b3",
    category: "burgers",
    name: "Crispy Chicken Sandwich",
    description:
      "Buttermilk fried chicken, pickled slaw, hot honey, and brioche bun.",
    price: 17,
    image: m.chickenSandwich,
  },
  {
    id: "b4",
    category: "burgers",
    name: "Plant Power Burger",
    description:
      "House-made black bean patty, avocado, sprouts, and chipotle cashew crema.",
    price: 18,
    image: m.plantBurger,
  },
  {
    id: "d1",
    category: "desserts",
    name: "Molten Lava Cake",
    description:
      "Warm chocolate cake with vanilla bean ice cream and raspberry coulis.",
    price: 12,
    image: m.lavaCake,
    popular: true,
  },
  {
    id: "d2",
    category: "desserts",
    name: "Burnt Basque Cheesecake",
    description:
      "Caramelized crust cheesecake with honeycomb and mascarpone whip.",
    price: 11,
    image: m.cheesecake,
  },
  {
    id: "d3",
    category: "desserts",
    name: "Seasonal Fruit Tart",
    description:
      "Buttery pastry shell with pastry cream and market-fresh seasonal fruits.",
    price: 10,
    image: m.fruitTart,
  },
  {
    id: "d4",
    category: "desserts",
    name: "Affogato al Caffè",
    description:
      "Espresso poured over artisan gelato with amaretto biscotti crumble.",
    price: 9,
    image: m.affogato,
  },
  {
    id: "dr1",
    category: "drinks",
    name: "Smoked Old Fashioned",
    description:
      "Bourbon, bitters, orange peel, and applewood smoke — stirred to perfection.",
    price: 16,
    image: m.oldFashioned,
    popular: true,
  },
  {
    id: "dr2",
    category: "drinks",
    name: "Ember Spritz",
    description:
      "Aperol, prosecco, blood orange, and rosemary — bright and refreshing.",
    price: 14,
    image: m.spritz,
  },
  {
    id: "dr3",
    category: "drinks",
    name: "Craft Draft Selection",
    description:
      "Rotating local craft beers — ask your server for today's featured pour.",
    price: 8,
    image: m.beer,
  },
  {
    id: "dr4",
    category: "drinks",
    name: "House Red / White",
    description:
      "Curated wine by the glass — bold reds and crisp whites from small vineyards.",
    price: 12,
    image: m.wine,
  },
  {
    id: "dr5",
    category: "drinks",
    name: "Artisan Cold Brew",
    description:
      "24-hour steeped cold brew with optional vanilla oat or caramel drizzle.",
    price: 6,
    image: m.coldBrew,
  },
];
