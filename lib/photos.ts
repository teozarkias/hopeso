import type { Localized } from "./content";

/**
 * Not in use: components/PhotoCloud replaced this single picture at the top of
 * the home page. Kept so that the picture can be restored.
 */
export const COVER: { src: string; alt: Localized; position: string } = {
  src: "/photos/gallery/hopeso-window-seats.jpg",
  alt: { el: "Ο πάγκος στο παράθυρο του Hope So, με το χριστουγεννιάτικο δέντρο", en: "The window bar at Hope So, with the Christmas tree" },
  position: "50% 78%",
};

/**
 * Real photographs go here. While a value is null the site draws an illustration.
 * To use a photo: copy it to public/photos/ and write its path, e.g. "/photos/bar.jpg".
 */
export const PHOTOS: Record<"slideEvents" | "slideDrinks" | "whatsOn" | "drinks" | "food", string | null> = {
  slideEvents: null,
  slideDrinks: null,
  whatsOn: null,
  drinks: null,
  food: null,
};
