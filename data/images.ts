/**
 * Gallery image mapping.
 *
 * Keys match required gallery subjects. Values are filenames inside /public/images.
 * Set a value to null to show the "Foto folgt" placeholder until a photo is added.
 *
 * To add a new photo: drop the file into /public/images and update the filename here.
 */
export type GalleryImageKey =
  | "burger"
  | "pizza"
  | "tuna-salad"
  | "italian-salad"
  | "doener-box"
  | "margherita-pizza"
  | "mushroom-pizza"
  | "pepperoni-pizza"
  | "pide"
  | "calzone"
  | "doener-auflauf"
  | "baklava";

export type GalleryImageEntry = {
  key: GalleryImageKey;
  /** German label shown under the photo */
  label: string;
  /** Filename in /public/images — null triggers placeholder */
  filename: string | null;
};

export const galleryImages: GalleryImageEntry[] = [
  { key: "burger", label: "Burger", filename: "burger.jpg" },
  { key: "pizza", label: "Pizza Salami", filename: "pizza-salami.jpg" },
  { key: "tuna-salad", label: "Thunfischsalat", filename: "tuna-salad.jpg" },
  {
    key: "italian-salad",
    label: "Italienischer Salat",
    filename: "italian-salad.jpg",
  },
  { key: "doener-box", label: "Döner Box", filename: "doner-box.jpg" },
  {
    key: "margherita-pizza",
    label: "Pizza Margherita",
    filename: "margherita-pizza.jpg",
  },
  {
    key: "mushroom-pizza",
    label: "Pilz Pizza",
    filename: "mushroom-pizza.jpg",
  },
  {
    key: "pepperoni-pizza",
    label: "Peperoniwurst Pizza",
    filename: "pepperoni-pizza.jpg",
  },
  { key: "pide", label: "Pide", filename: "pide.jpg" },
  { key: "calzone", label: "Calzone", filename: "calzone.jpg" },
  {
    key: "doener-auflauf",
    label: "Döner Auflauf",
    filename: "doener-auflauf.jpg",
  },
  { key: "baklava", label: "Baklava", filename: "baklava.jpg" },
];

/** Hero image — change filename to swap the main banner photo */
export const heroImageFilename = "doner-box.jpg";

export function getImagePath(filename: string): string {
  return `/images/${filename}`;
}
