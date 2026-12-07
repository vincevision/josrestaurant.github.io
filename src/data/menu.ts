export const menuCategories = [
  { id: "starters", label: "Starters", note: "Small plates, big flavour." },
  { id: "mains", label: "Mains", note: "The heart of the Cameroonian table." },
  { id: "soups-swallows", label: "Soups & Swallows", note: "Made for sharing, one spoonful at a time." },
  { id: "grills", label: "Grills", note: "Charcoal-kissed and spiced our way." },
  { id: "sides", label: "Sides", note: "The perfect supporting cast." },
  { id: "desserts", label: "Desserts", note: "A sweet finish." },
  { id: "drinks", label: "Drinks", note: "House favourites and cooling sips." },
] as const;

export type MenuCategoryId = (typeof menuCategories)[number]["id"];
export type MenuTag = "Spicy" | "Vegetarian" | "Chef's Pick" | "Vegan" | "Contains nuts";

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategoryId;
  tags: MenuTag[];
  image?: string;
  featured?: boolean;
};

/**
 * EDIT YOUR MENU HERE.
 * Prices are illustrative placeholders in Kenyan Shillings (KES).
 * Images are optional; omit `image` for a lighter, faster menu.
 */
export const menuItems: MenuItem[] = [
  {
    id: "puff-puff-beans",
    name: "Puff Puff & Beans",
    description: "Warm, pillowy puff puff served with our slow-cooked spiced beans.",
    price: 350,
    category: "starters",
    tags: ["Vegan", "Chef's Pick"],
    image: "/images/fried-plantain.webp",
  },
  {
    id: "fish-skewers",
    name: "Grilled Fish Skewers",
    description: "Tender fish marinated in ginger, garlic, and our house spice blend.",
    price: 650,
    category: "starters",
    tags: ["Chef's Pick"],
    image: "/images/skewers.webp",
  },
  {
    id: "chicken-wings",
    name: "Jo's Chicken Wings",
    description: "Charcoal-grilled wings tossed in a smoky, gently spicy glaze.",
    price: 750,
    category: "starters",
    tags: ["Spicy"],
    image: "/images/suya-grill.webp",
  },
  {
    id: "plantain-fritters",
    name: "Plantain Fritters",
    description: "Sweet ripe plantain, crisp edges, and a touch of fresh chilli.",
    price: 450,
    category: "starters",
    tags: ["Vegan", "Spicy"],
    image: "/images/fried-plantain.webp",
  },
  {
    id: "ndole",
    name: "Ndolé",
    description: "Bitterleaf and groundnut stew with tender beef, prawns, and smoked fish.",
    price: 1250,
    category: "mains",
    tags: ["Chef's Pick", "Contains nuts"],
    image: "/images/cameroonian-stew.webp",
    featured: true,
  },
  {
    id: "poulet-dg",
    name: "Poulet DG",
    description: "Braised chicken, sweet plantain, carrots, and green beans in a rich sauce.",
    price: 1650,
    category: "mains",
    tags: ["Chef's Pick"],
    image: "/images/jollof-rice.webp",
    featured: true,
  },
  {
    id: "jollof-rice",
    name: "Jo's Jollof Rice",
    description: "Smoky tomato rice cooked slowly with our signature spice mix.",
    price: 950,
    category: "mains",
    tags: ["Vegetarian", "Spicy"],
    image: "/images/jollof-rice.webp",
    featured: true,
  },
  {
    id: "grilled-fish",
    name: "Whole Grilled Fish",
    description: "Market fish marinated in our house rub, grilled over charcoal.",
    price: 1850,
    category: "mains",
    tags: ["Spicy"],
    image: "/images/suya-grill.webp",
  },
  {
    id: "koki",
    name: "Koki",
    description: "Steamed black-eyed pea bundles with palm oil, chilli, and banana leaf.",
    price: 650,
    category: "mains",
    tags: ["Vegan", "Spicy", "Chef's Pick"],
    image: "/images/heritage-bowl.webp",
    featured: true,
  },
  {
    id: "eru-fufu",
    name: "Eru & Fufu",
    description: "Hand-pounded water fufu with eru greens, beef skin, and smoked fish.",
    price: 1350,
    category: "soups-swallows",
    tags: ["Chef's Pick"],
    image: "/images/cameroonian-stew.webp",
    featured: true,
  },
  {
    id: "achu-soup",
    name: "Achu & Yellow Soup",
    description: "Traditional yellow soup with achu, served with your choice of protein.",
    price: 1450,
    category: "soups-swallows",
    tags: ["Spicy", "Chef's Pick"],
    image: "/images/heritage-bowl.webp",
    featured: true,
  },
  {
    id: "okro-soup",
    name: "Okro Soup & Fufu",
    description: "Comforting okro soup with assorted meat and seafood.",
    price: 1250,
    category: "soups-swallows",
    tags: ["Spicy"],
    image: "/images/cameroonian-stew.webp",
  },
  {
    id: "semolina-eru",
    name: "Semolina & Eru",
    description: "Our eru greens served with smooth yellow semolina swallow.",
    price: 1150,
    category: "soups-swallows",
    tags: ["Spicy"],
  },
  {
    id: "suya-skewers",
    name: "Suya Beef Skewers",
    description: "Charcoal-grilled beef skewers dusted with our fiery yaji spice.",
    price: 850,
    category: "grills",
    tags: ["Spicy", "Chef's Pick"],
    image: "/images/suya-grill.webp",
    featured: true,
  },
  {
    id: "grilled-chicken",
    name: "Half Grilled Chicken",
    description: "Marinated chicken grilled over charcoal with onions and tomatoes.",
    price: 1150,
    category: "grills",
    tags: ["Chef's Pick"],
    image: "/images/skewers.webp",
  },
  {
    id: "goat-grill",
    name: "Grilled Goat Meat",
    description: "Slow-cooked goat, finished over open coals for a smoky finish.",
    price: 1450,
    category: "grills",
    tags: ["Spicy"],
    image: "/images/suya-grill.webp",
  },
  {
    id: "tilapia",
    name: "Charcoal Tilapia",
    description: "Whole tilapia stuffed with herbs and grilled with pepper sauce.",
    price: 1650,
    category: "grills",
    tags: ["Spicy"],
    image: "/images/skewers.webp",
  },
  {
    id: "fried-plantains",
    name: "Fried Plantains",
    description: "Golden, caramelised plantain slices — the essential side.",
    price: 300,
    category: "sides",
    tags: ["Vegan", "Vegetarian"],
    image: "/images/fried-plantain.webp",
    featured: true,
  },
  {
    id: "coconut-rice",
    name: "Coconut Rice",
    description: "Fragrant rice simmered with coconut milk and a little spice.",
    price: 450,
    category: "sides",
    tags: ["Vegan", "Vegetarian"],
    image: "/images/rice-bowl.webp",
  },
  {
    id: "extra-swallow",
    name: "Extra Swallow",
    description: "An additional portion of fufu, semolina, or achu.",
    price: 200,
    category: "sides",
    tags: ["Vegan"],
  },
  {
    id: "house-salad",
    name: "House Salad",
    description: "Crisp greens, tomatoes, cucumber, and a bright lime dressing.",
    price: 400,
    category: "sides",
    tags: ["Vegan", "Vegetarian"],
    image: "/images/heritage-bowl.webp",
  },
  {
    id: "coconut-candy",
    name: "Coconut Candy",
    description: "Chewy coconut sweets with a hint of caramelised sugar.",
    price: 250,
    category: "desserts",
    tags: ["Vegan"],
  },
  {
    id: "plantain-cake",
    name: "Plantain Cake",
    description: "Warm plantain cake with cinnamon and a soft crumb.",
    price: 450,
    category: "desserts",
    tags: ["Vegetarian"],
    image: "/images/fried-plantain.webp",
  },
  {
    id: "mango-cream",
    name: "Mango Cream",
    description: "Silky mango dessert with coconut and toasted nuts.",
    price: 400,
    category: "desserts",
    tags: ["Vegetarian", "Contains nuts"],
  },
  {
    id: "banana-fritters",
    name: "Banana Fritters",
    description: "Sweet banana fritters served with a honey-lime dip.",
    price: 350,
    category: "desserts",
    tags: ["Vegetarian"],
  },
  {
    id: "bissap",
    name: "Bissap",
    description: "Chilled hibiscus tea with ginger and a touch of sweetness.",
    price: 250,
    category: "drinks",
    tags: ["Vegan"],
  },
  {
    id: "ginger-drink",
    name: "Fresh Ginger Drink",
    description: "House-made ginger, lemon, and a little chilli kick.",
    price: 250,
    category: "drinks",
    tags: ["Vegan", "Spicy"],
  },
  {
    id: "dawa",
    name: "Dawa Cocktail",
    description: "A Kenyan favourite: vodka, honey, lime, and hot water.",
    price: 650,
    category: "drinks",
    tags: ["Chef's Pick"],
  },
  {
    id: "palm-wine",
    name: "Palm Wine",
    description: "Traditional palm wine, served chilled. Availability varies.",
    price: 350,
    category: "drinks",
    tags: ["Vegan"],
  },
  {
    id: "kenyan-coffee",
    name: "Kenyan Coffee",
    description: "A fresh cup of locally roasted Kenyan coffee.",
    price: 220,
    category: "drinks",
    tags: ["Vegan"],
  },
];

export const signatureDishIds = [
  "ndole",
  "poulet-dg",
  "eru-fufu",
  "achu-soup",
  "koki",
  "suya-skewers",
  "fried-plantains",
  "jollof-rice",
];

export function formatKes(amount: number) {
  return `KES ${new Intl.NumberFormat("en-KE", { maximumFractionDigits: 0 }).format(amount)}`;
}

export function getMenuItem(id: string) {
  return menuItems.find((item) => item.id === id);
}
