export function SectionHeading({
  eyebrow,
  title,
  text,
  center = true,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  center?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && <p className={`eyebrow ${center ? "eyebrow-center" : ""}`}>{eyebrow}</p>}
      <h2 className="mt-4 font-display text-4xl leading-tight font-semibold text-ink sm:text-5xl">{title}</h2>
      <Ornament center={center} />
      {text && <p className="mt-5 leading-relaxed text-muted">{text}</p>}
    </div>
  );
}

/** Small gold divider: line ◆ line */
export function Ornament({ center = true, light = false }: { center?: boolean; light?: boolean }) {
  const line = light ? "bg-accent/60" : "bg-accent";
  return (
    <span className={`mt-5 flex items-center gap-2 ${center ? "justify-center" : ""}`} aria-hidden>
      <span className={`h-px w-10 ${line}`} />
      <span className="size-1.5 rotate-45 bg-accent" />
      <span className={`h-px w-10 ${line}`} />
    </span>
  );
}

export function PageHero({ title, text }: { title: string; text?: string }) {
  return (
    <section className="relative overflow-hidden border-b border-accent/30 bg-primary text-cream">
      {/* soft gold glow + fine diagonal texture */}
      <div className="pointer-events-none absolute -top-32 right-0 size-[28rem] rounded-full bg-accent/10 blur-3xl" aria-hidden />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:repeating-linear-gradient(45deg,#c9a24d_0_1px,transparent_1px_14px)]"
        aria-hidden
      />
      <div className="relative mx-auto max-w-6xl px-4 py-16 text-center sm:px-6 sm:py-20">
        <p className="eyebrow eyebrow-center animate-rise text-accent">Siva Lodge · Palani</p>
        <h1 className="mt-4 animate-rise font-display text-5xl font-semibold [animation-delay:100ms] sm:text-6xl">{title}</h1>
        <Ornament light />
        {text && <p className="mx-auto mt-5 max-w-2xl animate-rise text-cream/75 [animation-delay:200ms]">{text}</p>}
      </div>
    </section>
  );
}
