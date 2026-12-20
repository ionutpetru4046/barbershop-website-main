import Link from "next/link";

type ServiceCardProps = {
  title: string;
  description: string;
  price: string;
  serviceType: "haircut" | "kids" | "skinfade" | "color" | "shave" | "full";
};

const backgroundImages: Record<ServiceCardProps["serviceType"], string> = {
  haircut: "/haircut1.png",
  kids: "/haircut2.png",
  skinfade: "/haircut3.png",
  color: "/haircut4.png",
  shave: "/haircut5.png",
  full: "/haircut6.png",
};

export default function ServiceCard({
  title,
  description,
  price,
  serviceType,
}: ServiceCardProps) {
  return (
    <article className="group relative isolate flex min-h-[360px] flex-col justify-end overflow-hidden rounded-2xl border border-white/10 bg-[#151515] shadow-[0_12px_35px_rgba(0,0,0,0.25)] transition-all duration-500 hover:-translate-y-1 hover:border-[var(--gold)]/50 hover:shadow-[0_20px_45px_rgba(0,0,0,0.4)] sm:min-h-[380px]">
      {/* Background image */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-110"
        style={{
          backgroundImage: `url("${backgroundImages[serviceType]}")`,
        }}
      />

      {/* Cinematic dark overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-[#090909] via-[#090909]/75 to-[#090909]/10 transition-opacity duration-500 group-hover:from-[#090909]/95 group-hover:via-[#090909]/65"
      />

      {/* Subtle gold accent */}
      <div
        aria-hidden="true"
        className="absolute left-0 top-0 h-[2px] w-0 bg-[var(--gold)] transition-all duration-500 group-hover:w-full"
      />

      {/* Price */}
      <div className="absolute right-5 top-5">
        <span className="inline-flex items-center rounded-full border border-[var(--gold)]/50 bg-[#111111]/85 px-4 py-2 font-display text-lg font-semibold text-[var(--gold)] shadow-lg backdrop-blur-md">
          {price}
        </span>
      </div>

      {/* Card content */}
      <div className="relative z-10 p-6 sm:p-7">
        <div className="mb-4 h-[2px] w-10 bg-[var(--gold)] transition-all duration-500 group-hover:w-16" />

        <h3 className="mb-3 font-display text-3xl font-semibold leading-tight text-white transition-colors duration-300 group-hover:text-[var(--gold)] sm:text-4xl">
          {title}
        </h3>

        <p className="mb-7 max-w-sm text-sm leading-6 text-white/70 sm:text-[15px]">
          {description}
        </p>

        <div className="flex items-center justify-between gap-4">
          <Link
            href="/booking"
            aria-label={`Book ${title}`}
            className="inline-flex min-h-11 items-center gap-3 rounded-full border border-[var(--gold)] bg-[var(--gold)] px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#111111] transition-all duration-300 hover:bg-transparent hover:text-[var(--gold)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111111]"
          >
            Book now
            <span
              aria-hidden="true"
              className="text-base transition-transform duration-300 group-hover:translate-x-1"
            >
              →
            </span>
          </Link>

          <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/40">
            Josh&apos;s Turkish Barbers
          </span>
        </div>
      </div>

      {/* Bottom gold detail */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 right-0 h-[2px] w-20 bg-gradient-to-l from-[var(--gold)] to-transparent opacity-70"
      />
    </article>
  );
}
