/**
 * ─────────────────────────────────────────────────────────────
 *  SIVA LODGE — ALL WEBSITE CONTENT LIVES IN THIS FILE
 * ─────────────────────────────────────────────────────────────
 *  Everything marked  TODO  is placeholder content.
 *  Replace it with the lodge's real details before going live.
 *
 *  Photos: put image files in  /public/images/  and set the
 *  `images` / `image` / `src` fields below to e.g. "/images/room-ac.jpg".
 *  Until a photo is set, a neat placeholder box is shown instead.
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  name: "SIVA LODGE",
  tagline: "Clean, comfortable rooms near Palani Hill Temple", // TODO: confirm tagline
  description:
    "Siva Lodge in Adivaram, Palani offers AC and non-AC rooms for 2, 3 and 4 guests plus a group stay hall, just 100 m from Palani Bus Stand and 300 m from Palani Hill Temple. 24-hour reception, room service and spacious car parking.",
  url: "https://www.sivalodge.com", // the lodge's existing domain (sivalodge.com)

  phone: "+91 91508 99554", // mobile, from sivalodge.com
  phoneHref: "+919150899554",
  landline: "+91 4545 242535",
  landlineHref: "+914545242535",
  whatsapp: "919150899554", // TODO: confirm this mobile number is on WhatsApp
  email: "sivalodge11.11@gmail.com", // official email

  address: {
    line1: "1, Bharathi Nagar",
    line2: "Near Tirupur Lodge, Adivaram",
    city: "Palani",
    state: "Tamil Nadu",
    pincode: "624601",
  },

  /**
   * TODO: Google Maps → search the lodge → Share → "Embed a map" → copy
   * only the https://www.google.com/maps/embed?... link into mapEmbedUrl.
   * mapLink is the normal "Share → Copy link" URL (opens directions).
   */
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3923.6758697524992!2d77.51463257481336!3d10.447274689682047!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba9de626cbc2b49%3A0x4d76d06b65f1a471!2sSiva%20Lodge!5e0!3m2!1sen!2sin!4v1796995273047!5m2!1sen!2sin",
  // Opens the same "Siva Lodge" Google Maps place as the embed above
  mapLink: "https://maps.google.com/?cid=5581877947862721649",

  checkIn: "12:00 PM",
  checkOut: "11:00 AM",

} as const;

/**
 * Home page banner slideshow (auto-plays, swipeable). Add or remove slides freely.
 * `credit` is required for the Wikimedia Commons temple photos (CC BY-SA licence): keep it with the photo.
 */
export type HeroSlide = {
  image?: string;
  credit?: { text: string; href: string };
  eyebrow: string;
  title: string;
  text: string;
};

// Hero photos only (public/images/hero-*.jpg). Slide 1, the aerial view of Palani Hill, shows first.
export const heroSlides: HeroSlide[] = [
  {
    image: "/images/hero-palani-hill-aerial.jpg",
    eyebrow: "Welcome to Siva Lodge",
    title: "Stay steps away from Palani Hill Temple",
    text: "300 m from the temple and 100 m from Palani Bus Stand, with the railway station and rope car within 5 minutes.",
  },
  {
    image: "/images/hero-temple-sunset.jpg",
    eyebrow: "Arulmigu Dhandayuthapani Swamy Temple",
    title: "Darshan at Palani, then rest close by",
    text: "Walk back from the hill temple to a clean, quiet room just 300 m away.",
  },
  {
    image: "/images/hero-lodge-front.jpg",
    eyebrow: "Adivaram, Palani",
    title: "Easy to find, easy to reach",
    text: "Just 100 m from Palani Bus Stand, with spacious car parking inside the lodge.",
  },
  {
    image: "/images/hero-reception.jpg",
    eyebrow: "Open 24 hours",
    title: "Our reception never closes",
    text: "Late train or early bus? Someone is always at the desk to help, day or night.",
  },
  {
    image: "/images/hero-room-family.jpg",
    eyebrow: "Family rooms",
    title: "Room for the whole family",
    text: "Rooms for 2, 3 or 4 guests, with an LED TV, hot & cold water and 24-hour room service.",
  },
  {
    image: "/images/hero-room-twin.jpg",
    eyebrow: "AC rooms",
    title: "Cool comfort after the climb",
    text: "Air conditioning, fresh linen, hot & cold water and a well-furnished bathroom.",
  },
  {
    image: "/images/hero-room-double.jpg",
    eyebrow: "Rooms for every budget",
    title: "Clean, simple rooms at an honest price",
    text: "AC and non-AC rooms, ideal for a short temple visit or a longer stay.",
  },
];

/**
 * Home page "Prime Location in Palani" list.
 * Distances are by road from the lodge's Google Maps pin, measured on OpenStreetMap (Dec 2026),
 * rounded. `note` is the time on foot, or by auto/car when it's too far to walk comfortably.
 */
export type NearbyPlace = { name: string; distance: string; note: string };

export const nearbyPlaces: NearbyPlace[] = [
  { name: "Palani Bus Stand", distance: "270 m", note: "4 min walk" },
  { name: "Thiru Aavinankudi Temple (foot of the hill)", distance: "430 m", note: "6 min walk" },
  { name: "Steps Entrance (Padi Paadhai)", distance: "800 m", note: "11 min walk" },
  { name: "Winch Station", distance: "1.1 km", note: "15 min walk" },
  { name: "Palani Railway Station", distance: "1.5 km", note: "3 min by auto" },
  { name: "Rope Car Station", distance: "1.9 km", note: "3 min by auto" },
];

/** "Book Now" popup. Guests who book direct (enquiry form, WhatsApp or phone) get this discount. */
export const directBookingDiscount = 10; // percent

export type BookingPlatform = { name: string; href: string; color: string; initial: string };

export const bookingPlatforms: BookingPlatform[] = [
  { name: "Booking.com", href: "https://www.booking.com/hotel/in/siva-lodge-palani.html", color: "#003580", initial: "B" },
  // TODO: replace with Siva Lodge's own MakeMyTrip page (couldn't find it; this is the Palani hotels list)
  { name: "MakeMyTrip", href: "https://www.makemytrip.com/hotels/palani-hotels.html", color: "#e7362f", initial: "M" },
  { name: "Agoda", href: "https://www.agoda.com/siva-lodge/hotel/palani-in.html", color: "#2067da", initial: "A" },
  // TODO: replace with Siva Lodge's own Goibibo page (couldn't find it; this is the Palani hotels list)
  { name: "Goibibo", href: "https://www.goibibo.com/hotels/hotels-in-palani-ct/", color: "#ec5b24", initial: "G" },
];

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/rooms", label: "Rooms" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
] as const;

export type Room = {
  slug: string;
  name: string;
  price: number; // per night, in rupees
  guests: number;
  bed: string;
  ac: boolean;
  description: string;
  features: string[];
  /** Room photos, e.g. ["/images/deluxe-1.jpg", "/images/deluxe-2.jpg"]. Several photos = swipe slider. */
  images?: string[];
};

const acFeatures = [
  "Air conditioning",
  "LED TV with satellite",
  "Direct-dial phone",
  "Well-furnished bathroom",
  "Hot & cold water",
  "24-hour room service",
  "Laundry service",
  "Wake-up call",
];
const nonAcFeatures = [
  "Direct-dial phone",
  "Well-furnished bathroom",
  "Hot & cold water",
  "24-hour room service",
  "Laundry service",
  "Wake-up call",
];

/**
 * Room categories from sivalodge.com/rooms.htm.
 * Room prices are the real rates. TODO: the Group Stay Hall price is still a placeholder.
 * TODO: confirm which features the non-AC rooms have (e.g. TV, fan).
 */
export const rooms: Room[] = [
  {
    slug: "2-bed-non-ac",
    images: ["/images/room-2-bed-non-ac.jpg"],
    name: "2 Bed Non-AC Room",
    price: 1299,
    guests: 2,
    bed: "2 beds",
    ac: false,
    description: "A simple, clean room for two. Great value for a short temple visit.",
    features: nonAcFeatures,
  },
  {
    slug: "3-bed-non-ac",
    images: ["/images/room-3-bed-non-ac.jpg"],
    name: "3 Bed Non-AC Room",
    price: 1799,
    guests: 3,
    bed: "3 beds",
    ac: false,
    description: "Room for three, ideal for small families and friends travelling together.",
    features: nonAcFeatures,
  },
  {
    slug: "4-bed-non-ac",
    images: ["/images/room-4-bed-non-ac.jpg"],
    name: "4 Bed Non-AC Room",
    price: 2199,
    guests: 4,
    bed: "4 beds",
    ac: false,
    description: "A roomy non-AC option for families of four.",
    features: nonAcFeatures,
  },
  {
    slug: "2-bed-ac",
    // Uses the 2 Bed Non-AC photo for now. TODO: replace with a real 2 Bed AC room photo
    images: ["/images/room-2-bed-non-ac.jpg"],
    name: "2 Bed AC Room",
    price: 1799,
    guests: 2,
    bed: "2 beds",
    ac: true,
    description: "Air-conditioned comfort for couples and solo travellers.",
    features: acFeatures,
  },
  {
    slug: "3-bed-ac",
    images: ["/images/room-3-bed-ac.jpg"],
    name: "3 Bed AC Room",
    price: 2199,
    guests: 3,
    bed: "3 beds",
    ac: true,
    description: "A cool, comfortable room for three after a long day at the temple.",
    features: acFeatures,
  },
  {
    slug: "4-bed-ac",
    images: ["/images/room-4-bed-ac.jpg"],
    name: "4 Bed AC Room",
    price: 2599,
    guests: 4,
    bed: "4 beds",
    ac: true,
    description: "Our spacious AC family room, with space for the whole family.",
    features: acFeatures,
  },
  {
    slug: "group-stay-hall",
    images: ["/images/group-stay-hall.jpg"],
    name: "Group Stay Hall",
    price: 3000, // TODO
    guests: 10, // TODO: confirm the hall's real capacity
    bed: "Shared hall", // TODO: confirm bedding (cots / mattresses)
    ac: false, // TODO: confirm
    description: "A large hall for pilgrim groups and padayatra parties travelling together.",
    features: ["Hot & cold water", "Spacious car parking", "24-hour reception", "Laundry service"],
  },
];

export type AmenityIcon =
  | "reception"
  | "water"
  | "parking"
  | "service"
  | "laundry"
  | "doctor"
  | "travel"
  | "locker";

// From sivalodge.com/facilities.htm
export const amenities: { icon: AmenityIcon; title: string; text: string }[] = [
  { icon: "reception", title: "24-Hour Reception", text: "Someone is always at the desk, day or night." },
  { icon: "water", title: "Hot & Cold Water", text: "Hot and cold water in every bathroom." },
  { icon: "parking", title: "Spacious Car Parking", text: "Plenty of room for cars, vans and two-wheelers." },
  { icon: "service", title: "24-Hour Room Service", text: "Tea, coffee and essentials brought to your door." },
  { icon: "laundry", title: "Laundry Service", text: "Get your clothes washed and pressed during your stay." },
  { icon: "doctor", title: "Doctor on Call", text: "A doctor can be called to the lodge if you need one." },
  { icon: "travel", title: "Travel Desk", text: "Help with taxis, buses and trips to Kodaikanal and nearby temples." },
  { icon: "locker", title: "Safety Locker", text: "Keep your valuables safe while you visit the temple." },
];

// front-2 and reception-front are new photos of the lodge; the rest are from sivalodge.com/photo-gallery.htm (800×531).
export const gallery: { src?: string; alt: string; caption: string }[] = [
  { src: "/images/front-2.jpg", alt: "Front view of Siva Lodge with its green building and signboard", caption: "Siva Lodge, Adivaram" },
  { src: "/images/reception-front.jpg", alt: "Reception and guest lounge at the front of Siva Lodge", caption: "Reception" },
  { src: "/images/reception.jpg", alt: "Reception desk at Siva Lodge", caption: "Reception desk" },
  { src: "/images/palani-hill.jpg", alt: "Palani Hill with the Murugan temple on top", caption: "Palani Hill Temple, 300 m away" },
  { src: "/images/temple-view.jpg", alt: "View of Palani Hill Temple from Siva Lodge", caption: "Temple view from the lodge" },
  { src: "/images/corridor.jpg", alt: "Open courtyard and room corridors", caption: "Courtyard & corridors" },
  { src: "/images/room-4-bed-ac.jpg", alt: "4 Bed AC Room", caption: "4 Bed AC Room" },
  { src: "/images/room-3-bed-ac.jpg", alt: "3 Bed AC Room", caption: "3 Bed AC Room" },
  { src: "/images/room-4-bed-non-ac.jpg", alt: "4 Bed Non-AC Room", caption: "4 Bed Non-AC Room" },
  { src: "/images/room-3-bed-non-ac.jpg", alt: "3 Bed Non-AC Room", caption: "3 Bed Non-AC Room" },
  { src: "/images/room-2-bed-non-ac.jpg", alt: "2 Bed Non-AC Room", caption: "2 Bed Non-AC Room" },
  { src: "/images/group-stay-hall.jpg", alt: "Group Stay Hall", caption: "Group Stay Hall" },
  { src: "/images/reception-2.jpg", alt: "Reception lobby", caption: "Lobby" },
  { src: "/images/parking-3.jpg", alt: "Guest cars parked inside the lodge", caption: "Spacious car parking" },
  { src: "/images/parking.jpg", alt: "Car parking area", caption: "Car parking" },
  { src: "/images/parking-2.jpg", alt: "Another view of the car parking", caption: "Parking area" },
  { src: "/images/solar.jpg", alt: "Rooftop solar water heaters", caption: "Solar hot water" },
  { src: "/images/generator.jpg", alt: "Generator sets for power backup", caption: "Generator power backup" },
];

// TODO: check these match the lodge's actual policies
export const faqs: { q: string; a: string }[] = [
  {
    q: "What are the check-in and check-out times?",
    a: `Check-in is from ${site.checkIn} and check-out is by ${site.checkOut}. Early check-in or late check-out depends on availability, so just ask.`,
  },
  {
    q: "How far is the lodge from the temple?",
    a: "Siva Lodge is about 300 m from Palani Hill Temple and 100 m from Palani Bus Stand. The railway station and rope car are within 5 minutes.",
  },
  {
    q: "What documents do I need at check-in?",
    a: "Every adult guest needs a valid government photo ID such as an Aadhaar card, passport, driving licence or voter ID.",
  },
  {
    q: "How do I book a room?",
    a: "Send an enquiry using the form on this page, call us, or message us on WhatsApp. We'll confirm availability and the tariff.",
  },
  {
    q: "Is parking available?",
    a: "Yes, we have spacious car parking for guests' cars, vans and two-wheelers.",
  },
  {
    q: "Do you have rooms for large groups?",
    a: "Yes. Along with 4-bed rooms, we have a group stay hall for pilgrim groups. Call us with your group size.",
  },
];

export function formatPrice(rupees: number) {
  return `₹${rupees.toLocaleString("en-IN")}`;
}

export function whatsappLink(text?: string) {
  const base = `https://wa.me/${site.whatsapp}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export const fullAddress = [
  site.address.line1,
  site.address.line2,
  site.address.city,
  `${site.address.state} ${site.address.pincode}`,
].join(", ");
