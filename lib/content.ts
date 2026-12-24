/**
 * All visitor-facing copy, in Greek (default) and English.
 *
 * Design rule: the three page designs differ only in presentation. They all read
 * from this file, so a wording change is made once and every version updates.
 */

export type Lang = "el" | "en";
export const LANGS: readonly Lang[] = ["el", "en"];
export const DEFAULT_LANG: Lang = "el";

export type Localized = Record<Lang, string>;

const el = {
  aria: {
    home: "Hope So, αρχή της σελίδας",
    mainNav: "Κύριο μενού",
    footerNav: "Κοινωνικά και παραγγελίες",
    language: "Γλώσσα",
    versions: "Εκδόσεις σχεδίου",
  },
  jukebox: {
    spin: "Γύρισε τον δίσκο και άκουσε ένα τραγούδι",
    hint: "Γύρισέ με",
    player: "Μουσική",
    shrink: "Σμίκρυνση και παύση",
    restore: "Άνοιγμα και αναπαραγωγή",
    tap: "Πάτα ▶ στο Spotify για να παίξει",
    failed: "Το Spotify δεν φόρτωσε. Άνοιξέ το εκεί:",
  },
  nav: {
    menu: "Μενού",
    events: "Events",
    gallery: "Gallery",
    space: "Ο χώρος",
    visit: "Ώρες & χάρτης",
    order: "Παράγγειλε στη Wolt",
  },
  status: {
    openNow: "Ανοιχτά τώρα",
    closedNow: "Κλειστά τώρα",
    until: "μέχρι",
    untilCap: "Έως",
    opensAt: "ανοίγουμε στις",
    fromCap: "Από",
    today: "Σήμερα",
  },
  hero: {
    kicker: "All day bar · Περιστέρι · 09:30–02:00",
    lead: "Μια μικρή απόδραση από την καθημερινότητα. All day bar στο Περιστέρι, με καφέ και brunch από το πρωί, cocktails και δυνατή μουσική μέχρι τις 2 τα ξημερώματα.",
    ctaMenu: "Δες το μενού",
    ctaVisit: "Πώς θα έρθεις",
    ratingValue: "4,8 ★",
    ratingCaption: "271 αξιολογήσεις στο Google",
    hoursValue: "09:30–02:00",
    hoursCaption: "ανοιχτά κάθε μέρα",
    addressValue: "Σοφοκλή Βενιζέλου 26",
    addressCaption: "Περιστέρι",
    location: "Σοφοκλή Βενιζέλου 26 · Περιστέρι",
  },
  home: {
    prevSlide: "Προηγούμενη εικόνα",
    nextSlide: "Επόμενη εικόνα",
    pauseSlides: "Παύση εναλλαγής",
    playSlides: "Συνέχιση εναλλαγής",
    slides: [
      { title: "Δίσκοι, κρασιά και καλή παρέα.", cta: "Δες τι ετοιμάζουμε" },
      { title: "Καφές το πρωί, cocktails το βράδυ.", cta: "Δες το μενού" },
    ],
    contact: "Μίλα μας",
    bannerTitle: "Μια μικρή απόδραση",
    statement: "Το Hope So είναι ένα all day bar στο Περιστέρι, με καφέ από το πρωί και δυνατή μουσική μέχρι αργά.",
    aside: "Πέρνα για brunch, μείνε για ποτό. Βραδιές με δίσκους, κρασιά και φαγητό, και πάντα χώρος για την παρέα σου.",
    seeWhatsOn: "Δες τα events",
    panels: {
      whatsOn: { title: ["Τι", "παίζει"], lead: "Vinyl sets", text: "κρασιά, φαγητό και βραδιές που ανακοινώνουμε στο Instagram." },
      drinks: { title: ["Μενού", "ποτών"], lead: "Cocktails", text: "spirits, μπύρες, κρασιά, καφέδες και ροφήματα." },
      food: { title: ["Μενού", "φαγητού"], lead: "Brunch", text: "sandwiches, pizzas, dirty meals και γλυκά." },
    },
  },
  contactPage: {
    title: "Επικοινωνία",
    lead: "Για κρατήσεις, παρέες και ιδέες για βραδιές, πάρε μας τηλέφωνο ή στείλε μήνυμα στο Instagram.",
    message: "Μήνυμα στο Instagram",
  },
  stripItems: ["Καφές", "Brunch", "Cocktails", "Loud records", "Κάθε μέρα"],
  day: {
    label: "09:30 · Day",
    // [before the highlighted word, highlighted word, after]
    title: ["Καφές, ", "brunch", " και μια καλή αρχή."] as [string, string, string],
    lead: "Από τον πρωινό καφέ μέχρι το late brunch, όλη μέρα.",
  },
  night: {
    label: "Night",
    title: "Cocktails, spirits και δυνατή μουσική.",
    lead: "Όταν πέφτει το φως, το μπαρ ζωντανεύει με ποτά, δίσκους και events.",
    drinks: ["Cocktails", "Spirits", "Μπύρες & κρασιά"],
    extrasLabel: "Day n' Night",
  },
  menu: {
    kicker: "Μενού",
    note: "Συνθέσεις και τιμές όπως εμφανίζονται στη Wolt. Στο μαγαζί μπορεί να διαφέρουν.",
    atTheBar: "Για καφέδες, spirits και αναψυκτικά, ρώτησέ μας στο μπαρ.",
    jumpTo: "Κατηγορίες μενού",
    fullMenu: "Όλο το μενού στη Wolt →",
  },
  gallery: {
    title: "Gallery",
    lead: "Πιάτα, καφέδες και γωνιές του Hope So, από το Instagram μας.",
    more: "Περισσότερα στο Instagram →",
    close: "Κλείσιμο",
    prev: "Προηγούμενη φωτογραφία",
    next: "Επόμενη φωτογραφία",
  },
  eventsLink: {
    kicker: "Events & δίσκοι",
    text: "Δες τι ετοιμάζουμε στο @hopeso.ath →",
  },
  events: {
    kicker: "Events",
    title: "Δίσκοι, κρασιά και καλή παρέα.",
    body: "Στο Hope So οργανώνουμε βραδιές με μουσική από δίσκους, κρασιά και φαγητό. Δες τι ετοιμάζουμε στο Instagram.",
    cta: "@hopeso.ath →",
    thisWeek: "Αυτή την εβδομάδα",
    none: "Δεν έχουμε ανακοινώσει ακόμα τις επόμενες βραδιές. Ρίξε μια ματιά στο Instagram.",
  },
  space: {
    title: "Ο χώρος",
    lead: "Φώτα που βάφουν το βράδυ μωβ και μπλε, ράφια γεμάτα, φυτά και ξύλινα σκαμπό.",
    slots: [
      { label: "Φωτογραφία · Ο χώρος", caption: "Το δωμάτιο" },
      { label: "Φωτογραφία · Το μπαρ", caption: "Το μπαρ" },
      { label: "Φωτογραφία · Brunch", caption: "Brunch" },
    ],
  },
  rating: {
    value: "4,8",
    line: "από 271 αξιολογήσεις στο Google. Ευχαριστούμε!",
    pills: ["All day bar", "Delivery μέσω Wolt", "LGBTQ+ friendly"],
  },
  visit: {
    kicker: "Βρες μας",
    addressLines: ["Σοφοκλή Βενιζέλου 26", "Περιστέρι 121 31"],
    plusCode: "Plus code 2M4W+5Q Περιστέρι",
    directions: "Οδηγίες στο Google Maps",
    call: "Κάλεσε 210 574 2868",
    hoursTitle: "Ώρες λειτουργίας",
    holidays: "Τις γιορτές το ωράριο μπορεί να διαφέρει.",
    weekdays: ["Δευτέρα", "Τρίτη", "Τετάρτη", "Πέμπτη", "Παρασκευή", "Σάββατο", "Κυριακή"],
  },
};

/** Typing `en` as `typeof el` makes the compiler fail if a key is missing in either language. */
export type Dictionary = typeof el;

const en: Dictionary = {
  aria: {
    home: "Hope So, top of the page",
    mainNav: "Main menu",
    footerNav: "Social links and ordering",
    language: "Language",
    versions: "Design versions",
  },
  jukebox: {
    spin: "Spin the record to hear a song",
    hint: "Spin me",
    player: "Music",
    shrink: "Shrink and pause",
    restore: "Open and play",
    tap: "Tap ▶ on Spotify to play",
    failed: "Spotify did not load. Open it there:",
  },
  nav: {
    menu: "Menu",
    events: "Events",
    gallery: "Gallery",
    space: "The space",
    visit: "Hours & map",
    order: "Order on Wolt",
  },
  status: {
    openNow: "Open now",
    closedNow: "Closed now",
    until: "until",
    untilCap: "Until",
    opensAt: "opens at",
    fromCap: "From",
    today: "Today",
  },
  hero: {
    kicker: "All day bar · Peristeri · 09:30–02:00",
    lead: "A little escape from the everyday. An all-day bar in Peristeri, with coffee and brunch from the morning, cocktails and loud music until 2 a.m.",
    ctaMenu: "See the menu",
    ctaVisit: "How to find us",
    ratingValue: "4.8 ★",
    ratingCaption: "271 reviews on Google",
    hoursValue: "09:30–02:00",
    hoursCaption: "open every day",
    addressValue: "Sofokli Venizelou 26",
    addressCaption: "Peristeri",
    location: "Sofokli Venizelou 26 · Peristeri",
  },
  home: {
    prevSlide: "Previous image",
    nextSlide: "Next image",
    pauseSlides: "Pause slideshow",
    playSlides: "Play slideshow",
    slides: [
      { title: "Records, wine and good company.", cta: "See what's on" },
      { title: "Coffee by day, cocktails by night.", cta: "See the menu" },
    ],
    contact: "Hit us up",
    bannerTitle: "A little escape",
    statement: "Hope So is an all-day bar in Peristeri, with coffee from the morning and loud music until late.",
    aside: "Come for brunch, stay for a drink. Nights of vinyl, wine and food, and always room for your friends.",
    seeWhatsOn: "See what's on",
    panels: {
      whatsOn: { title: ["What's", "on"], lead: "Vinyl sets", text: "wine, food and nights announced on Instagram." },
      drinks: { title: ["Drinks", "menu"], lead: "Cocktails", text: "spirits, beers, wines, coffees and soft drinks." },
      food: { title: ["Food", "menu"], lead: "Brunch", text: "sandwiches, pizzas, dirty meals and desserts." },
    },
  },
  contactPage: {
    title: "Contact us",
    lead: "For bookings, groups and ideas for a night, give us a call or send a message on Instagram.",
    message: "Message on Instagram",
  },
  stripItems: ["Coffee", "Brunch", "Cocktails", "Loud records", "Every day"],
  day: {
    label: "09:30 · Day",
    title: ["Coffee, ", "brunch", " and a good start."],
    lead: "From the first coffee to a late brunch, all day long.",
  },
  night: {
    label: "Night",
    title: "Cocktails, spirits and loud music.",
    lead: "When the light drops, the bar comes alive with drinks, records and events.",
    drinks: ["Cocktails", "Spirits", "Beers & wines"],
    extrasLabel: "Day n' Night",
  },
  menu: {
    kicker: "Menu",
    note: "Ingredients and prices as listed on Wolt. They may differ at the bar.",
    atTheBar: "For coffees, spirits and soft drinks, ask us at the bar.",
    jumpTo: "Menu categories",
    fullMenu: "Full menu on Wolt →",
  },
  gallery: {
    title: "Gallery",
    lead: "Plates, coffees and corners of Hope So, from our Instagram.",
    more: "More on Instagram →",
    close: "Close",
    prev: "Previous photo",
    next: "Next photo",
  },
  eventsLink: {
    kicker: "Events & records",
    text: "See what we're planning at @hopeso.ath →",
  },
  events: {
    kicker: "Events",
    title: "Records, wine and good company.",
    body: "At Hope So we host nights with music from vinyl, wine and food. See what we're planning on Instagram.",
    cta: "@hopeso.ath →",
    thisWeek: "This week",
    none: "The next nights have not been announced yet. Have a look at our Instagram.",
  },
  space: {
    title: "The space",
    lead: "Lights that paint the night purple and blue, full shelves, plants and wooden stools.",
    slots: [
      { label: "Photo · The room", caption: "The room" },
      { label: "Photo · The bar", caption: "The bar" },
      { label: "Photo · Brunch", caption: "Brunch" },
    ],
  },
  rating: {
    value: "4.8",
    line: "from 271 reviews on Google. Thank you!",
    pills: ["All day bar", "Delivery via Wolt", "LGBTQ+ friendly"],
  },
  visit: {
    kicker: "Find us",
    addressLines: ["Sofokli Venizelou 26", "Peristeri 121 31"],
    plusCode: "Plus code 2M4W+5Q Peristeri",
    directions: "Directions on Google Maps",
    call: "Call 210 574 2868",
    hoursTitle: "Opening hours",
    holidays: "Hours may differ on public holidays.",
    weekdays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
  },
};

export const dictionaries: Record<Lang, Dictionary> = { el, en };

/** Picks the right string from a { el, en } pair; a plain string is the same in both. */
export function pick(value: string | Localized, lang: Lang): string {
  return typeof value === "string" ? value : value[lang];
}
