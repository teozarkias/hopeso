import type { Localized } from "./content";

/**
 * The menu as Google's listing for Hope So showed it on 22 December 2026
 * ("provided by Wolt"). These are delivery-platform prices, so the bar should
 * confirm them for table service. Coffees, spirits and soft drinks were not
 * included in that listing.
 */
export type MenuItem = {
  /** A plain string when the name is the same in both languages. */
  name: string | Localized;
  price: number;
  description: Localized;
};

export type MenuCategory = {
  /** Used as the #anchor on the menu page. */
  id: string;
  title: Localized;
  items: MenuItem[];
};

export const menu: MenuCategory[] = [
  {
    id: "breakfast",
    title: { el: "Breakfast", en: "Breakfast" },
    items: [
      {
        name: "Brioche Omelette",
        price: 7.5,
        description: {
          el: "Ομελέτα σε brioche με crispy bacon, τυρί gouda, σχοινόπρασο και σαλάτα.",
          en: "Omelette in brioche with crispy bacon, gouda, chives and salad.",
        },
      },
      {
        name: "Croque Madame",
        price: 7,
        description: {
          el: "Προζυμένιο ψωμί, μπεσαμέλ, μουστάρδα, παστράμι, τυρί gouda, τηγανητό αυγό και σχοινόπρασο.",
          en: "Sourdough, béchamel, mustard, pastrami, gouda, a fried egg and chives.",
        },
      },
      {
        name: "Yogurt Bowl",
        price: 7.5,
        description: {
          el: "Γιαούρτι στραγγιστό με mix berries και σπόρους τσια, γκρανόλα με μαύρη σοκολάτα, φράουλες, μπανάνα, chips καρύδας και μέλι.",
          en: "Strained yogurt with mixed berries and chia seeds, dark chocolate granola, strawberries, banana, coconut chips and honey.",
        },
      },
      {
        name: "Breakfast Bowl",
        price: 8,
        description: {
          el: "Πατάτες ψητές, ντοματίνια confit, χτυπητά αυγά, χαλούμι σωτέ και φρυγανισμένο ψωμί.",
          en: "Roast potatoes, confit cherry tomatoes, scrambled eggs, sautéed halloumi and toast.",
        },
      },
      {
        name: "Avocado Toast",
        price: 7,
        description: {
          el: "Πολύσπορο ψωμί, τυρί κρέμα και αβοκάντο, 2 αυγά ποσέ και σχοινόπρασο.",
          en: "Multigrain bread, cream cheese and avocado, two poached eggs and chives.",
        },
      },
      {
        name: "Eggs Sunny",
        price: 7,
        description: {
          el: "3 τηγανητά αυγά, τηγανητές πατάτες, crispy bacon και πολύσπορο ψωμί.",
          en: "Three fried eggs, fries, crispy bacon and multigrain bread.",
        },
      },
    ],
  },
  {
    id: "sandwiches",
    title: { el: "Sandwiches", en: "Sandwiches" },
    items: [
      {
        name: "Ciabatta Caesar's",
        price: 7,
        description: {
          el: "Ciabatta με φιλέτο κοτόπουλο, iceberg, crispy bacon, flakes παρμεζάνας και caesar's sauce.",
          en: "Ciabatta with chicken fillet, iceberg lettuce, crispy bacon, parmesan flakes and Caesar sauce.",
        },
      },
      {
        name: "Focaccia Mortadella",
        price: 6.5,
        description: {
          el: "Focaccia με μορταδέλα, πέστο βασιλικού, κρέμα burrata και ντομάτα.",
          en: "Focaccia with mortadella, basil pesto, burrata cream and tomato.",
        },
      },
      {
        name: "Tuna Toast",
        price: 7,
        description: {
          el: "Προζυμένιο ψωμί με τόνο, μαγιονέζα αβοκάντο, flakes αγγουριού, κόκκινη πιπεριά και provolone dolce.",
          en: "Sourdough with tuna, avocado mayonnaise, cucumber flakes, red pepper and provolone dolce.",
        },
      },
    ],
  },
  {
    id: "desserts",
    title: { el: "Desserts", en: "Desserts" },
    items: [
      {
        name: { el: "Brookie με παγωτό βανίλια", en: "Brookie with vanilla ice cream" },
        price: 7,
        description: {
          el: "Ζουμερό brownie με τραγανή ζύμη cookie και παγωτό βανίλια.",
          en: "Gooey brownie with crisp cookie dough and vanilla ice cream.",
        },
      },
      {
        name: "Basque Cheesecake",
        price: 6.5,
        description: {
          el: "Βάσκικο cheesecake με σπιτική μαρμελάδα από κόκκινα φρούτα.",
          en: "Basque cheesecake with homemade red fruit jam.",
        },
      },
      {
        name: "Cinnamon Roll",
        price: 3.8,
        description: { el: "Χειροποίητο cinnamon roll.", en: "Handmade cinnamon roll." },
      },
    ],
  },
  {
    id: "dirty-meals",
    title: { el: "Dirty Meals", en: "Dirty Meals" },
    items: [
      {
        name: "Smash Bros",
        price: 8.5,
        description: {
          el: "Potato bun, διπλό μοσχαρίσιο μπιφτέκι, hope sauce, american cheddar, καραμελωμένο κρεμμύδι και πίκλα αγγουράκι.",
          en: "Potato bun, double beef patty, hope sauce, American cheddar, caramelised onion and pickled gherkin.",
        },
      },
      {
        name: "Butchers Burger",
        price: 10,
        description: {
          el: "Potato bun, διπλό μοσχαρίσιο μπιφτέκι, tartar sauce, american cheddar, καραμελωμένο κρεμμύδι, iceberg, τηγανητό αυγό και πίκλα αγγουράκι.",
          en: "Potato bun, double beef patty, tartar sauce, American cheddar, caramelised onion, iceberg lettuce, a fried egg and pickled gherkin.",
        },
      },
      {
        name: "Maple Chicken Burger",
        price: 8.5,
        description: {
          el: "Potato bun, κοτόπουλο πανέ, bacon jam, σιρόπι σφενδάμου, ντομάτα, iceberg και sweet chilli mayo.",
          en: "Potato bun, breaded chicken, bacon jam, maple syrup, tomato, iceberg lettuce and sweet chilli mayo.",
        },
      },
      {
        name: "Chicken Strips",
        price: 8.5,
        description: {
          el: "Φιλέτο στήθος κοτόπουλο κομμένο σε λωρίδες, παναρισμένο με πολύχρωμο πάνκο, και honey mustard sauce.",
          en: "Chicken breast strips in multicoloured panko, with honey mustard sauce.",
        },
      },
      {
        name: "French Fries",
        price: 5,
        description: {
          el: "Σερβίρονται με σκόνη παρμεζάνας, μαγιονέζα τρούφας και σχοινόπρασο.",
          en: "Served with parmesan powder, truffle mayonnaise and chives.",
        },
      },
    ],
  },
  {
    id: "pizzas",
    title: { el: "Pizzas", en: "Pizzas" },
    items: [
      {
        name: "Tartufo Pizza",
        price: 11,
        description: {
          el: "Mozzarella, parmigiano, mushrooms, truffle cream sauce και ρόκα.",
          en: "Mozzarella, parmigiano, mushrooms, truffle cream sauce and rocket.",
        },
      },
      {
        name: "Pepperoni Pizza",
        price: 10,
        description: {
          el: "San Marzano tomato sauce, mozzarella, pepperoni.",
          en: "San Marzano tomato sauce, mozzarella and pepperoni.",
        },
      },
      {
        name: "Margherita Pizza",
        price: 8.5,
        description: {
          el: "Mozzarella, parmigiano, San Marzano tomato sauce, basil, olive oil.",
          en: "Mozzarella, parmigiano, San Marzano tomato sauce, basil and olive oil.",
        },
      },
    ],
  },
  {
    id: "day-n-night",
    title: { el: "Day n' Night", en: "Day n' Night" },
    items: [
      {
        name: "Burrata Salad",
        price: 7.5,
        description: {
          el: "Φρυγανισμένο ψωμί, πέστο βασιλικού, baby ρόκα, πολύχρωμα ντοματίνια, burrata buffala και σπασμένο προσούτο.",
          en: "Toast, basil pesto, baby rocket, mixed cherry tomatoes, buffalo burrata and crumbled prosciutto.",
        },
      },
      {
        name: "Caesar's Salad",
        price: 9,
        description: {
          el: "Iceberg χοντροκομμένο, κοτόπουλο πανέ, μπέικον σωτέ, caesar's sauce και σκόνη παρμεζάνας.",
          en: "Chunky iceberg lettuce, breaded chicken, sautéed bacon, Caesar sauce and parmesan powder.",
        },
      },
    ],
  },
  {
    id: "drinks",
    title: { el: "Ροφήματα", en: "Teas & iced teas" },
    items: [
      {
        name: { el: "Τσάι Φθινοπωρινή Σονάτα", en: "Autumn Sonata tea" },
        price: 2.2,
        description: { el: "Μαύρο τσάι με φουντούκι και βανίλια.", en: "Black tea with hazelnut and vanilla." },
      },
      {
        name: { el: "Τσάι Olympus Detox Bio", en: "Olympus Detox organic tea" },
        price: 2.2,
        description: {
          el: "Μάραθος, θυμάρι, φασκόμηλο, χαμομήλι, τσάι του βουνού, φλαμούρι και μήλο.",
          en: "Fennel, thyme, sage, chamomile, Greek mountain tea, linden and apple.",
        },
      },
      {
        name: { el: "Τσάι Agra", en: "Agra tea" },
        price: 2.2,
        description: {
          el: "Ρόδι, λάιμ, μήλο, παπάγια, μάγκο και πορτοκάλι.",
          en: "Pomegranate, lime, apple, papaya, mango and orange.",
        },
      },
      {
        name: { el: "Τσάι Κόκκινη Πλατεία", en: "Red Square tea" },
        price: 2.2,
        description: { el: "Ιβίσκος, μήλο και cranberry.", en: "Hibiscus, apple and cranberry." },
      },
      {
        name: "Funky Tea Ice Tea Peach My Thirstea",
        price: 3.5,
        description: { el: "Ροδάκινο.", en: "Peach." },
      },
      {
        name: "Funky Tea Ice Tea Red Riding",
        price: 3.5,
        description: {
          el: "Τσάι του βουνού, ρόδι και κόκκινα φρούτα.",
          en: "Greek mountain tea, pomegranate and red fruits.",
        },
      },
    ],
  },
  {
    id: "beers-wines",
    title: { el: "Μπύρες & κρασιά", en: "Beers & wines" },
    items: [
      { name: "Prosecco", price: 5, description: { el: "Ποτήρι.", en: "Glass." } },
      { name: "Truffle Hunter", price: 5, description: { el: "Ποτήρι. Αφρώδης ροζέ.", en: "Glass. Sparkling rosé." } },
      {
        name: { el: "Truffle Hunter, φιάλη", en: "Truffle Hunter, bottle" },
        price: 16,
        description: { el: "Αφρώδης ροζέ.", en: "Sparkling rosé." },
      },
      {
        name: { el: "Πιτσούνι X Hope So, φιάλη 750ml", en: "Pitsouni X Hope So, 750 ml bottle" },
        price: 15,
        description: {
          el: "Μαλαγουζιά, Ροδίτης, Μοσχάτο Πατρών. Βιολογικό ελληνικό κρασί, συνεργασία του Hope So με το Οινοποιείο Δημακόπουλος.",
          en: "Malagousia, Roditis and Muscat of Patras. Organic Greek wine, a collaboration between Hope So and the Dimakopoulos winery.",
        },
      },
    ],
  },
];
