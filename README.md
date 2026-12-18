# Siva Lodge Website

Next.js 16 (App Router) + TypeScript + Tailwind CSS v4.

Pages: **Home**, **Rooms & Tariff**, **Gallery**, **Contact & Booking** (enquiry form + FAQ),
plus a floating WhatsApp / call button on every page, `sitemap.xml` and `robots.txt`.

## Sliders & animation

| Where | What |
| --- | --- |
| Home – banner | Auto-playing slideshow (6 s), crossfade + slow zoom, swipe, arrows, dots with progress, pause button |
| Home – rooms, gallery | Swipeable, looping carousels that auto-slide |
| Rooms page | Each room card has a swipeable photo slider |
| Gallery page | Tap a photo → full-screen viewer: swipe, ← → keys, Esc to close |
| Everywhere | Sections fade/slide in on scroll, numbers count up, pages fade between each other, hover effects, pulsing WhatsApp button |

Slideshows pause while hovered, while keyboard-focused, when off-screen, and when the visitor
presses Pause. Visitors who turn on "reduce motion" on their device get no auto-play and no animation.
Content is never hidden if JavaScript fails to load.

- Slider code: [`src/components/carousel/`](src/components/carousel/) (built on [Embla Carousel](https://www.embla-carousel.com/))
- Banner slides: `heroSlides` in `src/data/site.ts`
- Room photos: `images: ["/images/…", …]` on each room in `src/data/site.ts`
- Scroll animation: add `data-reveal="up"` (or `left`, `right`, `zoom`) to any element;
  stagger with `style={delay(150)}` from `src/lib/motion.ts`

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Edit the content

**All text, prices, phone numbers, rooms, amenities and FAQs are in [`src/data/site.ts`](src/data/site.ts).**
Search that file for `TODO` — every placeholder is marked.

### Photos

1. Put image files in `public/images/` (e.g. `public/images/room-deluxe.jpg`).
2. In `src/data/site.ts`, set the path, e.g. `images: ["/images/room-deluxe-1.jpg", "/images/room-deluxe-2.jpg"]` on a room,
   `src: "/images/front.jpg"` on a gallery item, or `image` on each `heroSlides` entry for the home page banner.

Until a photo is set, a neat placeholder box is shown.

### Google Map

Google Maps → find the lodge → **Share → Embed a map** → copy just the `https://www.google.com/maps/embed?...`
URL into `mapEmbedUrl`. Put the normal share link into `mapLink`.

## Enquiry form → email

Copy `.env.example` to `.env.local` and fill in an SMTP account (a Gmail **App password** works).
Enquiries are then emailed to `ENQUIRY_TO`.

Without these settings, the form still validates the guest's details and then asks them to
**send the enquiry on WhatsApp** (pre-filled message) — nothing is silently lost. The server log
also prints every enquiry that was not emailed.

On your hosting provider (Vercel, etc.) add the same `SMTP_*` / `ENQUIRY_TO` environment variables.

## Note: Next.js version is pinned to 16.5.0

This PC has Windows **Smart App Control** turned on, which blocked the compiler binary shipped with
Next.js 16.5.1 ("An Application Control policy has blocked this file"). 16.5.0 is allowed, so
`next` and `eslint-config-next` are pinned to exactly `16.5.0`. Before upgrading later, check that
`npm run build` still works on this machine.
