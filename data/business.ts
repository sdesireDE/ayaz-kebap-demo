/**
 * Business details for AYAZ Kebap & Pizzahaus.
 * Update phone, address, hours, and delivery info here.
 */
export const business = {
  name: "AYAZ Kebap & Pizzahaus",
  tagline: "Frisch. Schnell. Lokal.",
  address: "Darmstädter Str. 41, 64319 Pfungstadt / Eschollbrücken",
  phone: "06157 - 98 660 47",
  /** Used for tel: links — digits only with country code */
  phoneHref: "+4961579866047",
  /** WhatsApp chat link — update if the restaurant uses a different number */
  whatsappHref: "https://wa.me/4961579866047",
  openingHours: {
    days: "Di – So",
    time: "11:00 – 22:00",
    closedDay: "Montag geschlossen",
  },
  delivery: {
    available: true,
    minimumOrder: "20 €",
    cost: "2 €",
    bannerMinimum: "Mindestbestellwert 20 €",
    bannerCost: "Lieferkosten 2 €",
  },
  mapsQuery: "Darmstädter Str. 41, 64319 Pfungstadt",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Darmst%C3%A4dter+Str.+41%2C+64319+Pfungstadt",
} as const;
