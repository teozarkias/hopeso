/**
 * Photos shown on /gallery, taken from the bar's own Instagram (@hopeso.ath).
 * The files live in public/photos/gallery/. To add one, drop the file there and add an entry here.
 *
 * width and height are the real pixel size of the file. next/image needs them to
 * reserve the right space, and the lightbox uses them to keep the proportions.
 */
import type { Localized } from "./content";

export type GalleryPhoto = {
  src: string;
  width: number;
  height: number;
  alt: Localized;
};

const FOLDER = "/photos/gallery";

/**
 * Order matters. The first photo is shown large, and a landscape photo takes two columns.
 * With these eight in this order the grid has no holes on desktop or phone.
 */
export const gallery: GalleryPhoto[] = [
  {
    src: `${FOLDER}/hopeso-brunch-plates.jpg`,
    width: 720,
    height: 960,
    alt: { el: "Πιάτα brunch στον πάγκο της κουζίνας", en: "Brunch plates on the kitchen counter" },
  },
  {
    src: `${FOLDER}/hopeso-coffee-table.jpg`,
    width: 2688,
    height: 3584,
    alt: { el: "Καφές, εφημερίδα και αποξηραμένα λουλούδια στο τραπέζι", en: "Coffee, a newspaper and dried flowers on a table" },
  },
  {
    src: `${FOLDER}/hopeso-avocado-spread.jpg`,
    width: 1080,
    height: 1350,
    alt: { el: "Ψωμί με αλειμμένο αβοκάντο", en: "Bread topped with mashed avocado" },
  },
  {
    src: `${FOLDER}/hopeso-bar-counter.jpg`,
    width: 720,
    height: 960,
    alt: { el: "Η μηχανή του καφέ πίσω από τον πάγκο", en: "The coffee machine behind the counter" },
  },
  {
    src: `${FOLDER}/hopeso-coffee-cup.jpg`,
    width: 2688,
    height: 3584,
    alt: { el: "Μια κούπα καφέ στο μπαρ", en: "A mug of coffee at the bar" },
  },
  {
    src: `${FOLDER}/hopeso-record-shelves.jpg`,
    width: 2430,
    height: 1600,
    alt: { el: "Ράφια γεμάτα δίσκους βινυλίου", en: "Shelves full of vinyl records" },
  },
  {
    src: `${FOLDER}/hopeso-coffee-flowers.jpg`,
    width: 2688,
    height: 3584,
    alt: { el: "Καφές δίπλα σε ένα βάζο με λουλούδια", en: "Coffee next to a vase of flowers" },
  },
  {
    src: `${FOLDER}/hopeso-window-seats.jpg`,
    width: 720,
    height: 960,
    alt: { el: "Ο πάγκος στο παράθυρο, με το χριστουγεννιάτικο δέντρο", en: "The window bar, with the Christmas tree" },
  },
];
