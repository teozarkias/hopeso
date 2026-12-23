/**
 * Facts about the venue that do not depend on the language.
 * Anything a visitor reads in a sentence lives in lib/content.ts instead.
 */
export const SITE = {
  name: "Hope So",
  instagramHandle: "@hopeso.ath",
  instagramUrl: "https://www.instagram.com/hopeso.ath/",
  woltUrl: "https://wolt.com/en/grc/athens/restaurant/hope-so",
  phoneDisplay: "210 574 2868",
  phoneHref: "tel:+302105742868",
  plusCode: "2M4W+5Q",
  geo: { lat: 38.0054103, lng: 23.6969374 },
  timeZone: "Europe/Athens",
  rating: { value: 4.8, count: 271 },
} as const;

export const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${SITE.geo.lat},${SITE.geo.lng}`;

export const TAGLINE = ["Good drinks.", "Loud records.", "Big dreams."] as const;

/**
 * Opening hours, taken from the Google Maps listing.
 * Index 0 is Monday ... index 6 is Sunday. The bar opens at the same time every
 * day and closes after midnight, so a closing time belongs to the *previous*
 * calendar day when it is read in the early morning.
 *
 * TODO(owner): Instagram's bio says "9:30AM-2PM". We assume that is a typo for
 * 2AM, but please confirm with the bar (especially Friday).
 */
export const OPENING_TIME = "09:30";
export const CLOSING_TIMES = ["02:00", "02:00", "02:00", "02:00", "02:00", "02:30", "02:00"] as const;
