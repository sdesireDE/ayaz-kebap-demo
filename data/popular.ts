/**
 * Popular dishes shown below the hero.
 * Update names, prices, and image filenames here.
 */
export type PopularDish = {
  id: string;
  name: string;
  price: string;
  /** Filename in /public/images */
  image: string;
};

export const popularDishes: PopularDish[] = [
  { id: "doener", name: "Döner", price: "7,50 €", image: "doener.jpg" },
  { id: "doener-box", name: "Döner Box", price: "8,00 €", image: "doner-box.jpg" },
  {
    id: "pizza-margherita",
    name: "Pizza Margherita",
    price: "8,00 €",
    image: "margherita-pizza.jpg",
  },
  {
    id: "pizza-salami",
    name: "Pizza Salami",
    price: "9,00 €",
    image: "pizza-salami.jpg",
  },
  {
    id: "pide-doener",
    name: "Pide Döner",
    price: "11,00 €",
    image: "pide.jpg",
  },
  {
    id: "cheeseburger",
    name: "Cheeseburger",
    price: "7,50 €",
    image: "burger.jpg",
  },
];
