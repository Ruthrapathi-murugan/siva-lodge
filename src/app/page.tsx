import Link from "next/link";
import { ArrowRight, Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { amenities, fullAddress, gallery, heroSlides, nearbyPlaces, rooms, site, whatsappLink } from "@/data/site";
import { AmenityIcon } from "@/components/AmenityIcon";
import { Photo } from "@/components/Photo";
import { RoomCard } from "@/components/RoomCard";
import { BookNowButton } from "@/components/booking/BookingModal";
import { SectionHeading } from "@/components/SectionHeading";
import { HeroSlider } from "@/components/carousel/HeroSlider";
import { Carousel } from "@/components/carousel/Carousel";
import { CountUp } from "@/components/motion/CountUp";
import { PageTransition } from "@/components/motion/PageTransition";
import { delay } from "@/lib/motion";

export default function HomePage() {
  const lowestPrice = Math.min(...rooms.map((r) => r.price));
  // Largest regular room (the group stay hall is counted separately)
  const maxGuests = Math.max(...rooms.filter((r) => r.slug !== "group-stay-hall").map((r) => r.guests));

  const stats = [
    { value: rooms.length, label: "Room types" },
    { value: 24, label: "Hour reception", suffix: "/7" },
    { value: maxGuests, label: "Guests in our family room" },
    { value: lowestPrice, label: "Rooms from, per night", prefix: "₹" },
  ];

  return (
    <PageTransition>
      <h1 className="sr-only">
        {site.name} — {site.tagline}
      </h1>

      {/* Hero slideshow: auto-plays, swipe, arrows, dots, pause */}
      <HeroSlider slides={heroSlides} lowestPrice={lowestPrice} />

      {/* Quick info */}
      <section className="border-b border-sand-dark/70 bg-white">
        <div className="mx-auto grid max-w-6xl gap-4 px-4 py-7 text-sm text-ink/80 sm:grid-cols-3 sm:px-6">
          <p data-reveal="up" className="flex items-center gap-3">
            <Clock className="size-5 shrink-0 text-accent-dark" aria-hidden />
            <span>
              <strong>Check-in</strong> {site.checkIn} · <strong>Check-out</strong> {site.checkOut}
            </span>
          </p>
          <p data-reveal="up" style={delay(100)} className="flex items-center gap-3">
            <Phone className="size-5 shrink-0 text-accent-dark" aria-hidden />
            <span>
              <strong>24-hour reception</strong> · {site.phone}
            </span>
          </p>
          <p data-reveal="up" style={delay(200)} className="flex items-center gap-3">
            <MapPin className="size-5 shrink-0 text-accent-dark" aria-hidden />
            <span>{fullAddress}</span>
          </p>
        </div>
      </section>

      {/* Rooms carousel */}
      <section className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
        <div data-reveal="up">
          <SectionHeading
            eyebrow="Our rooms"
            title="Comfortable rooms for every budget"
            text="AC and non-AC rooms for couples, families and groups — all with attached bathrooms and hot water."
          />
        </div>
        <div data-reveal="up" style={delay(150)} className="mt-12">
          <Carousel label="Our rooms">
            {rooms.map((room) => (
              <RoomCard key={room.slug} room={room} />
            ))}
          </Carousel>
        </div>
        <div className="mt-12 text-center">
          <Link href="/rooms" className="group btn btn-outline">
            See all room details
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
        </div>
      </section>

      {/* Animated numbers */}
      <section className="relative overflow-hidden border-y border-accent/30 bg-primary text-cream">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:repeating-linear-gradient(45deg,#c9a24d_0_1px,transparent_1px_14px)]"
          aria-hidden
        />
        <div className="relative mx-auto grid max-w-6xl grid-cols-2 gap-8 px-4 py-16 sm:px-6 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div key={s.label} data-reveal="up" style={delay(i * 100)} className="text-center">
              <p className="font-display text-5xl font-semibold text-accent sm:text-6xl">
                {s.prefix}
                <CountUp to={s.value} />
                {s.suffix}
              </p>
              <span className="mx-auto mt-3 block h-px w-8 bg-accent/50" aria-hidden />
              <p className="mt-3 text-[11px] font-semibold tracking-[0.2em] text-cream/70 uppercase">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Amenities */}
      <section className="bg-sand">
        <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
          <div data-reveal="up">
            <SectionHeading eyebrow="Why stay with us" title="Everything you need for a restful stay" />
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {amenities.map((a, i) => (
              <div
                key={a.title}
                data-reveal="up"
                style={delay((i % 4) * 100)}
                className="group rounded-2xl border border-sand-dark/70 bg-white p-7 text-center transition duration-500 hover:-translate-y-1 hover:border-accent/60 hover:shadow-[0_24px_50px_-30px] hover:shadow-ink/40"
              >
                <span className="mx-auto grid size-14 place-items-center rounded-full border border-accent/60 text-accent-dark transition duration-500 group-hover:border-primary group-hover:bg-primary group-hover:text-accent">
                  <AmenityIcon name={a.icon} className="size-6" />
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold text-ink">{a.title}</h3>
                <p className="mt-1 text-sm text-muted">{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Prime location: photo + nearby places with distances */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-24 sm:px-6 lg:grid-cols-2 lg:gap-16">
        <div data-reveal="up" className="group">
          <Photo
            src="/images/hero-palani-hill-aerial.jpg"
            alt="Aerial view of Palani Hill and the Dhandayuthapani Swamy Temple"
            className="aspect-[16/10] rounded-2xl shadow-[0_30px_60px_-30px] shadow-ink/50"
            sizes="(min-width: 1024px) 560px, 100vw"
          />
        </div>
        <div data-reveal="up" style={delay(150)}>
          <SectionHeading
            center={false}
            eyebrow="Location"
            title="Prime Location in Palani"
            text="Siva Lodge is in Adivaram, at the foot of Palani Hill, close to the temple and the bus stand. An easy, comfortable base for pilgrims and travellers."
          />
          <ul className="mt-8">
            {nearbyPlaces.map((p) => (
              <li key={p.name} className="flex items-baseline justify-between gap-4 border-b border-sand-dark/70 py-4">
                <span className="font-medium text-ink">{p.name}</span>
                <span className="shrink-0 text-right">
                  <span className="block font-semibold text-accent-dark">{p.distance}</span>
                  <span className="block text-xs text-muted">{p.note}</span>
                </span>
              </li>
            ))}
          </ul>
          <a href={site.mapLink} target="_blank" rel="noreferrer" className="group btn btn-outline mt-8">
            <MapPin className="size-4" aria-hidden /> Get directions
          </a>
        </div>
      </section>

      {/* Gallery carousel */}
      <section className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
        <div data-reveal="up">
          <SectionHeading eyebrow="Gallery" title="Take a look around" />
        </div>
        <div data-reveal="up" style={delay(150)} className="mt-12">
          <Carousel label="Photo gallery" autoplayDelay={3500} slideClassName="basis-[70%] sm:basis-1/3 lg:basis-1/4">
            {gallery.map((item) => (
              <Link key={item.caption} href="/gallery" className="group block">
                <Photo
                  src={item.src}
                  alt={item.alt}
                  className="aspect-[3/4] rounded-2xl"
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 70vw"
                />
                <span className="mt-3 block font-display text-lg text-ink/80 transition group-hover:text-primary">{item.caption}</span>
              </Link>
            ))}
          </Carousel>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
        <div
          data-reveal="zoom"
          className="relative overflow-hidden rounded-3xl border border-accent/40 bg-primary px-6 py-16 text-center text-cream sm:px-12"
        >
          {/* slow-moving glow */}
          <div className="pointer-events-none absolute -top-24 -right-24 size-72 animate-pulse rounded-full bg-accent/20 blur-3xl" aria-hidden />
          <div className="pointer-events-none absolute -bottom-24 -left-24 size-72 animate-pulse rounded-full bg-accent/10 blur-3xl [animation-delay:1s]" aria-hidden />

          <p className="eyebrow eyebrow-center relative text-accent">Reservations</p>
          <h2 className="relative mt-4 font-display text-4xl font-semibold sm:text-5xl">Planning a visit?</h2>
          <p className="relative mx-auto mt-4 max-w-xl text-cream/75">
            Tell us your dates and we&apos;ll confirm availability right away. Call, WhatsApp or send an enquiry.
          </p>
          <div className="relative mt-9 flex flex-wrap justify-center gap-3">
            <BookNowButton className="btn btn-gold">
              Book Now
            </BookNowButton>
            <a
              href={whatsappLink(`Hi ${site.name}, I'd like to enquire about a room.`)}
              target="_blank"
              rel="noreferrer"
              className="btn btn-whatsapp"
            >
              <MessageCircle className="size-4" aria-hidden /> WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
