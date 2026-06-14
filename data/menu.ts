/**
 * Menu data transcribed from the AYAZ printed menu photographs.
 *
 * To update: replace items below with new names, descriptions, and prices.
 * Preserve German spelling exactly as printed on the menu.
 */

export type MenuCategoryId =
  | "doener"
  | "pizza"
  | "salate"
  | "pide"
  | "calzone"
  | "burger"
  | "auflauf"
  | "dessert"
  | "getraenke";

export type MenuItem = {
  id: string;
  number: string;
  name: string;
  description: string;
  price: string;
};

export type MenuCategory = {
  id: MenuCategoryId;
  name: string;
  note?: string;
  items: MenuItem[];
};

export const menuCategories: MenuCategory[] = [
  {
    id: "doener",
    name: "Döner Spezialitäten",
    items: [
      {
        id: "01",
        number: "01",
        name: "Großer Döner",
        description: "(A,F,G,J,4,7) mit Salat & Soße",
        price: "7,50 €",
      },
      {
        id: "02",
        number: "02",
        name: "Großer Döner",
        description: "(A,F,G,J,4,7) mit Weichkäse, Salat & Soße",
        price: "8,50 €",
      },
      {
        id: "03",
        number: "03",
        name: "Kleiner Döner",
        description: "(A,F,G,J,4,7) mit Salat & Soße",
        price: "6,00 €",
      },
      {
        id: "04",
        number: "04",
        name: "Kleiner Döner",
        description: "(A,F,G,J,4,7) mit Weichkäse, Salat & Soße",
        price: "7,00 €",
      },
      {
        id: "05",
        number: "05",
        name: "Großer Veggie Döner",
        description: "(A,G) mit Weichkäse, Salat & Soße",
        price: "7,00 €",
      },
      {
        id: "06",
        number: "06",
        name: "Falafel im Fladenbrot",
        description: "(A,G,K) mit Salat & Soße",
        price: "7,50 €",
      },
      {
        id: "07",
        number: "07",
        name: "Yufka Döner",
        description: "(A,F,G,J,4,7) mit Salat & Soße",
        price: "8,00 €",
      },
      {
        id: "08",
        number: "08",
        name: "Yufka Döner",
        description: "(A,F,G,J,4,7) mit Weichkäse, Salat & Soße",
        price: "9,00 €",
      },
      {
        id: "09",
        number: "09",
        name: "Yufka Veggie Döner",
        description: "(A,G) mit Weichkäse, Salat & Soße",
        price: "7,50 €",
      },
      {
        id: "10",
        number: "10",
        name: "Yufka Falafel",
        description: "(A,G,K) mit Salat & Soße",
        price: "8,00 €",
      },
      {
        id: "11",
        number: "11",
        name: "Döner Teller",
        description: "mit Salat und Soße",
        price: "12,00 €",
      },
      {
        id: "12",
        number: "12",
        name: "Döner Teller",
        description: "(A,F,G,J,4,7) mit Pommes oder Reis, Salat & Soße",
        price: "12,00 €",
      },
      {
        id: "13",
        number: "13",
        name: "Falafel Teller",
        description: "(A,F,G,J,4,7) mit Salat & Soße",
        price: "11,00 €",
      },
      {
        id: "14",
        number: "14",
        name: "Döner Box",
        description: "(A,F,G,J,4,7) mit Pommes oder Reis, Salat & Soße",
        price: "8,00 €",
      },
      {
        id: "15",
        number: "15",
        name: "Veggie Box",
        description: "(A,F,G,J,4,7) mit Pommes, Weichkäse, Salat & Soße",
        price: "7,50 €",
      },
      {
        id: "16",
        number: "16",
        name: "Chicken Nuggets",
        description: "(A,C,G) 6 Stück mit Pommes",
        price: "8,50 €",
      },
      {
        id: "17",
        number: "17",
        name: "Pommes frites",
        description: "mit Ketchup / Mayo + 0,40 €",
        price: "4,50 €",
      },
      {
        id: "18",
        number: "18",
        name: "Lahmacun",
        description: "(A,G,2) mit Weichkäse, Salat & Soße",
        price: "7,50 €",
      },
      {
        id: "19",
        number: "19",
        name: "Lahmacun",
        description: "(A,G,2) mit Salat & Soße",
        price: "8,50 €",
      },
      {
        id: "20",
        number: "20",
        name: "Lahmacun Döner",
        description: "(A,F,G,J,4,7) mit Dönerfleisch, Salat & Soße",
        price: "8,50 €",
      },
      {
        id: "21",
        number: "21",
        name: "Lahmacun Döner",
        description: "(A,F,G,J,4,7) mit Dönerfleisch, Weichkäse, Salat & Soße",
        price: "9,50 €",
      },
    ],
  },
  {
    id: "salate",
    name: "Salate",
    items: [
      {
        id: "22",
        number: "22",
        name: "Sigara Börek",
        description: "(A,G) 6 Stück mit Käsefüllung",
        price: "8,00 €",
      },
      {
        id: "23",
        number: "23",
        name: "Weinblätter",
        description: "(A) 6 Stück / 10 Stück",
        price: "7,00 € / 10,00 €",
      },
      {
        id: "24",
        number: "24",
        name: "Gemischter Salat",
        description: "(A,G,2) mit Soße",
        price: "8,00 €",
      },
      {
        id: "25",
        number: "25",
        name: "Thunfischsalat",
        description: "(D,G) mit Soße",
        price: "9,50 €",
      },
      {
        id: "26",
        number: "26",
        name: "Italienischer Salat",
        description: "(C,D,G) mit Soße",
        price: "10,00 €",
      },
      {
        id: "27",
        number: "27",
        name: "Bauernsalat",
        description:
          "(G,10) mit Tomaten, Gurken, Weichkäse, Oliven, Zwiebeln & Soße",
        price: "9,00 €",
      },
      {
        id: "28",
        number: "28",
        name: "Dönersalat",
        description: "(A,F,G,J,4,7) mit Dönerfleisch, Soße",
        price: "11,00 €",
      },
      {
        id: "29",
        number: "29",
        name: "Krautsalat",
        description: "(G) mit Soße",
        price: "8,00 €",
      },
      {
        id: "30",
        number: "30",
        name: "Chefsalat",
        description:
          "(C,D,G,2,3,4,5,10) mit gem. Salat, Schinken, Edamer Käse, Thunfisch, Oliven, Peperoni, Ei & Soße",
        price: "11,00 €",
      },
    ],
  },
  {
    id: "pizza",
    name: "Pizza",
    note: "Alle Pizzen sind mit Tomatensoße und Käse",
    items: [
      {
        id: "32",
        number: "32",
        name: "Pizza Margherita",
        description: "(A,G) mit Tomatensoße und Käse",
        price: "8,00 € / 25,00 €",
      },
      {
        id: "33",
        number: "33",
        name: "Pizza Salami",
        description: "(A,G,2,3,4) mit Salami",
        price: "9,00 € / 27,00 €",
      },
      {
        id: "34",
        number: "34",
        name: "Pizza Schinken",
        description: "(A,G,2,3,4,5) mit Schinken",
        price: "9,00 € / 27,00 €",
      },
      {
        id: "35",
        number: "35",
        name: "Pizza Peperoniwurst",
        description: "(A,G,2,3,4,5) mit Peperoniwurst",
        price: "9,00 € / 27,00 €",
      },
      {
        id: "36",
        number: "36",
        name: "Pizza Champignons",
        description: "(A,G) mit Champignons",
        price: "9,00 € / 27,00 €",
      },
      {
        id: "37",
        number: "37",
        name: "Pizza Thunfisch",
        description: "(A,D,G) mit Thunfisch & Zwiebeln",
        price: "10,00 € / 28,00 €",
      },
      {
        id: "38",
        number: "38",
        name: "Pizza Salami",
        description: "(A,G,2,3,4) mit Salami & Pilzen",
        price: "9,50 € / 28,00 €",
      },
      {
        id: "39",
        number: "39",
        name: "Pizza Schinken",
        description: "(A,G,2,3,4,5) mit Schinken & Pilzen",
        price: "9,50 € / 28,00 €",
      },
      {
        id: "40",
        number: "40",
        name: "Pizza Salami-Schinken",
        description: "(A,G,2,3,4,5) mit Pilzen",
        price: "10,00 € / 29,00 €",
      },
      {
        id: "41",
        number: "41",
        name: "Pizza Romana",
        description: "(A,G,2,3,4,5) mit Schinken, Salami, Pilzen & Paprika",
        price: "11,00 € / 30,00 €",
      },
      {
        id: "42",
        number: "42",
        name: "Pizza Eschellbrücken",
        description:
          "(A,G,2,3,4,5,10) mit Schinken, Salami, Artischocken & Oliven",
        price: "11,00 € / 30,00 €",
      },
      {
        id: "43",
        number: "43",
        name: "Pizza Hawaii",
        description: "(A,G,2,3,4,5) mit Schinken & Ananas",
        price: "10,00 € / 29,00 €",
      },
      {
        id: "44",
        number: "44",
        name: "Pizza Schrimps",
        description: "(A,G,B,C) mit Schrimps, Knoblauch & Zwiebeln",
        price: "13,00 € / 35,00 €",
      },
      {
        id: "45",
        number: "45",
        name: "Pizza Mix",
        description:
          "(A,G,2,3,4,5) mit Salami, Schinken, Peperoniwurst, Pilze & Knoblauch",
        price: "11,00 € / 32,00 €",
      },
      {
        id: "46",
        number: "46",
        name: "Pizza Quattro Formaggi",
        description: "(A,G) mit 4 Käse sort.",
        price: "11,00 € / 32,00 €",
      },
      {
        id: "47",
        number: "47",
        name: "Pizza Veggie",
        description: "(A,G) mit Brokkoli, Pilze, Zwiebeln & Paprika",
        price: "10,00 € / 29,00 €",
      },
      {
        id: "48",
        number: "48",
        name: "Pizza Döner",
        description: "(A,F,G,J,4,7) mit Dönerfleisch",
        price: "11,00 € / 32,00 €",
      },
      {
        id: "50",
        number: "50",
        name: "Pizza Döner",
        description: "(A,F,G,J,4,7) mit Dönerfleisch & Weichkäse",
        price: "12,00 € / 35,00 €",
      },
      {
        id: "51",
        number: "51",
        name: "Pizza Döner",
        description: "(A,F,G,J,4,7) mit Dönerfleisch, Zwiebeln & Pilzen",
        price: "12,00 € / 36,00 €",
      },
      {
        id: "52",
        number: "52",
        name: "Pizza Döner",
        description: "(A,F,G,J,4,7) mit Dönerfleisch, Peperoniwurst & Zwiebeln",
        price: "12,00 € / 36,00 €",
      },
      {
        id: "53",
        number: "53",
        name: "Pizza Ayaz",
        description:
          "(A,F,G,J,2,3,4,7) mit Dönerfleisch, Sucuk, Weichkäse, Pilze",
        price: "13,00 € / 37,00 €",
      },
      {
        id: "54",
        number: "54",
        name: "Pizza Sucuk",
        description: "(A,G,1,2,3,4,7) mit türk. Knoblauchwurst",
        price: "10,00 € / 30,00 €",
      },
    ],
  },
  {
    id: "pide",
    name: "Pide",
    items: [
      {
        id: "55",
        number: "55",
        name: "Pide Weichkäse",
        description: "(A,G,2)",
        price: "9,00 €",
      },
      {
        id: "56",
        number: "56",
        name: "Pide Hackfleisch",
        description: "(A,G,2) mit Hackfleisch",
        price: "9,50 €",
      },
      {
        id: "57",
        number: "57",
        name: "Pide Gemüse",
        description: "(A,G,2) mit Gemüse & Edamer Käse",
        price: "9,50 €",
      },
      {
        id: "58",
        number: "58",
        name: "Pide Sucuk",
        description: "(A,G,1,2,3,4,7) mit türk. Knoblauchwurst",
        price: "10,00 €",
      },
      {
        id: "59",
        number: "59",
        name: "Pide Spinat",
        description: "(A,G,2) mit Spinat & Weichkäse",
        price: "10,00 €",
      },
      {
        id: "60",
        number: "60",
        name: "Pide Döner",
        description: "(A,F,G,J,4,7) mit Dönerfleisch & Soße",
        price: "11,00 €",
      },
    ],
  },
  {
    id: "calzone",
    name: "Calzone",
    items: [
      {
        id: "61",
        number: "61",
        name: "Calzone Käse",
        description: "(A,G,2) mit Weichkäse & Edamer Käse",
        price: "9,00 €",
      },
      {
        id: "62",
        number: "62",
        name: "Calzone Döner",
        description: "(A,F,G,J,4,7) mit Dönerfleisch & Edamer Käse",
        price: "11,00 €",
      },
      {
        id: "63",
        number: "63",
        name: "Calzone",
        description: "(A,G,1,2,3,4,5) mit Salami, Schinken & Pilze",
        price: "10,00 €",
      },
      {
        id: "64",
        number: "64",
        name: "Calzone Spinat",
        description: "(A,G,2) mit Spinat, Weichkäse, Pilze & Zwiebeln",
        price: "10,00 €",
      },
    ],
  },
  {
    id: "burger",
    name: "Burger",
    items: [
      {
        id: "65",
        number: "65",
        name: "Hamburber",
        description: "(A,G,J)",
        price: "7,00 €",
      },
      {
        id: "66",
        number: "66",
        name: "Cheeseburger",
        description: "(A,G,J)",
        price: "7,50 €",
      },
      {
        id: "67",
        number: "67",
        name: "Hamburber",
        description: "(A,G,J) mit Pommes",
        price: "9,50 €",
      },
      {
        id: "68",
        number: "68",
        name: "Cheeseburger",
        description: "(A,G,J) mit Pommes",
        price: "10,00 €",
      },
    ],
  },
  {
    id: "auflauf",
    name: "Auflauf",
    items: [
      {
        id: "70",
        number: "70",
        name: "Döner-Auflauf",
        description:
          "(A,F,G,J,4,7) mit Dönerfleisch, Zwiebeln, fr. Tomaten, Nudeln in Tomaten-Sahnesauce mit Käse überbacken",
        price: "11,00 €",
      },
      {
        id: "71",
        number: "71",
        name: "Champignon-Auflauf",
        description:
          "(A,G,2) mit frischen Champignons, Nudeln in Tomaten-Sahnesauce mit Käse überbacken",
        price: "10,00 €",
      },
      {
        id: "72",
        number: "72",
        name: "Spinat-Auflauf",
        description:
          "(A,G,2) mit Spinat, Weichkäse Nudeln un Tomaten-Sahnesauce mit Käse überbacken",
        price: "10,00 €",
      },
      {
        id: "73",
        number: "73",
        name: "Broccoli-Auflauf",
        description:
          "(A,G,2) mit frischen Broccoli, Nudeln in Tomaten-Sahnesauce mit Käse überbacken",
        price: "10,00 €",
      },
      {
        id: "74",
        number: "74",
        name: "Sucuk-Auflauf",
        description:
          "(A,G,1,2,3,4,5) mit Sucuk (türk. Knoblauchwurst), Peperoni, Zwiebeln, Nudeln in Sahnesauce mit Käse überbacken",
        price: "11,00 €",
      },
      {
        id: "75",
        number: "75",
        name: "Broccoli-Schinken-Auflauf",
        description:
          "(A,G,1,2,3,4,5) mit frischen Broccoli, Schinken, Nudeln in Sahnesauce mit Käse überbacken",
        price: "11,00 €",
      },
      {
        id: "76",
        number: "76",
        name: "Mexico-Auflauf",
        description:
          "(A,G,2) mit Hackfleisch, Bohnen, Mais, Jalapenos, Nudeln in Sahnesauce mit Käse überbacken",
        price: "11,00 €",
      },
    ],
  },
  {
    id: "dessert",
    name: "Dessert",
    items: [
      {
        id: "69",
        number: "69",
        name: "Baklava",
        description: "(A,G) 4 Stück",
        price: "6,50 €",
      },
    ],
  },
  {
    id: "getraenke",
    name: "Getränke",
    note: "0,33 l / 1 l — sofern nicht anders angegeben",
    items: [
      {
        id: "cola",
        number: "—",
        name: "Coca Cola",
        description: "(1,2,4,9)",
        price: "2,50 € / 3,50 €",
      },
      {
        id: "cola-light",
        number: "—",
        name: "Cola Light",
        description: "(1,2,4,9)",
        price: "2,50 € / 3,50 €",
      },
      {
        id: "cola-zero",
        number: "—",
        name: "Cola Zero",
        description: "(1,2,4,9)",
        price: "2,50 € / 3,50 €",
      },
      {
        id: "mezzo",
        number: "—",
        name: "Mezzo Mix",
        description: "(1,2,4,9)",
        price: "2,50 € / 3,50 €",
      },
      {
        id: "fanta",
        number: "—",
        name: "Fanta",
        description: "(1,2,4)",
        price: "2,50 € / 3,50 €",
      },
      {
        id: "sprite",
        number: "—",
        name: "Sprite",
        description: "(1,2,4)",
        price: "2,50 € / 3,50 €",
      },
      {
        id: "uludag",
        number: "—",
        name: "Uludag",
        description: "(1,2,4) 0,33L",
        price: "2,50 €",
      },
      {
        id: "ayran",
        number: "—",
        name: "Ayran",
        description: "(F) 0,25L",
        price: "2,00 €",
      },
      {
        id: "mineralwasser",
        number: "—",
        name: "Mineralwasser",
        description: "0,5L",
        price: "2,00 €",
      },
      {
        id: "stilles-wasser",
        number: "—",
        name: "Stilles Wasser",
        description: "0,5L",
        price: "2,00 €",
      },
      {
        id: "redbull",
        number: "—",
        name: "Redbull",
        description: "(1,2,4,9) 0,25L",
        price: "3,00 €",
      },
      {
        id: "bier",
        number: "—",
        name: "Bier",
        description: "(A) (Versch. sorten) 0,5L",
        price: "3,00 €",
      },
    ],
  },
];

export const allMenuItems = menuCategories.flatMap((category) =>
  category.items.map((item) => ({ ...item, categoryId: category.id }))
);
