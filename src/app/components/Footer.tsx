import Image from "next/image";
import Link from "next/link";
import { FaInstagram } from "react-icons/fa";
import { ArrowUpRight, MapPin, Clock3 } from "lucide-react";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/#services" },
  { label: "Booking", href: "/booking" },
  { label: "Gallery", href: "/#gallery" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#090909] text-white">
      {/* Subtle gold glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-[#c9a227]/[0.07] blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 md:px-12">
        {/* Main footer */}
        <div className="grid grid-cols-1 gap-14 md:grid-cols-12 md:gap-10 lg:gap-16">
          {/* Brand */}
          <div className="md:col-span-5">
            <Link
              href="/"
              aria-label="Josh's Turkish Barbers homepage"
              className="inline-flex items-center gap-5"
            >
              <div className="relative shrink-0">
                <Image
                  src="/logo.jpeg"
                  alt="Josh's Turkish Barbers"
                  width={76}
                  height={76}
                  className="h-[76px] w-[76px] rounded-full border border-[#c9a227]/40 object-cover"
                />
                <div className="absolute -inset-1 rounded-full border border-[#c9a227]/10" />
              </div>

              <div>
                <span className="mb-1 block text-[9px] font-semibold uppercase tracking-[0.3em] text-[#c9a227]">
                  Belmayne · Dublin
                </span>
                <span className="font-display text-xl font-semibold leading-tight text-[#f5f0e8] sm:text-2xl">
                  Josh&apos;s Turkish
                  <br />
                  Barbers
                </span>
              </div>
            </Link>

            <p className="mt-8 max-w-sm text-sm leading-7 text-white/50">
              Modern cuts. Classic vibes. Your neighbourhood barber in Belmayne
              — bringing precision, tradition and style to every visit.
            </p>

            <Link
              href="/booking"
              className="group mt-8 inline-flex items-center gap-3 border-b border-[#c9a227]/50 pb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#f5f0e8] transition-colors hover:border-[#c9a227] hover:text-[#c9a227]"
            >
              Book your appointment
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Quick links */}
          <nav className="md:col-span-3" aria-label="Footer navigation">
            <h3 className="mb-7 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#c9a227]">
              Explore
            </h3>

            <ul className="grid grid-cols-2 gap-x-5 gap-y-4 sm:grid-cols-1">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-white/55 transition-colors duration-300 hover:text-[#f5f0e8]"
                  >
                    <span className="h-px w-0 bg-[#c9a227] transition-all duration-300 group-hover:w-4" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Visit us */}
          <div className="md:col-span-4">
            <h3 className="mb-7 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#c9a227]">
              Find us
            </h3>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#c9a227]" />

                <address className="not-italic text-sm leading-7 text-white/55">
                  43a Main Street, Belmayne
                  <br />
                  Dublin, Ireland D13 AH10
                  <br />
                  <span className="text-white/35">Next to Romayos</span>
                </address>
              </div>

              <div className="flex items-start gap-4">
                <Clock3 className="mt-1 h-4 w-4 shrink-0 text-[#c9a227]" />

                <div className="text-sm leading-7">
                  <p className="text-[#f5f0e8]">Open 7 days</p>
                  <p className="text-white/40">Walk-ins welcome</p>
                </div>
              </div>
            </div>

            {/* Social */}
            <div className="mt-8">
              <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/35">
                Follow our work
              </p>

              <a
                href="https://www.instagram.com/josh_turkishbarber_d13/?hl=en"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Josh's Turkish Barbers on Instagram"
                className="group flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/65 transition-all duration-300 hover:border-[#c9a227] hover:bg-[#c9a227] hover:text-[#090909]"
              >
                <FaInstagram className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 border-t border-white/[0.08] pt-7 sm:mt-20">
          <div className="flex flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
            <p className="text-[11px] tracking-wide text-white/30">
              © {new Date().getFullYear()} Josh&apos;s Turkish Barbers. All
              rights reserved.
            </p>

            <Link
              href="/booking"
              className="group inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/45 transition-colors hover:text-[#c9a227]"
            >
              Book an appointment
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
