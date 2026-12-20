"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/#services" },
  { label: "Booking", href: "/#booking" },
  { label: "Gallery", href: "/#gallery" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  const headerStyle =
    scrolled || pathname !== "/"
      ? "bg-[var(--ink)]/95 backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.2)] py-3"
      : "bg-gradient-to-b from-black/50 to-transparent py-5";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        scrolled ? "border-white/10" : "border-transparent"
      } ${headerStyle}`}
    >
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8"
      >
        <Link
          href="/"
          className="group relative z-20 flex shrink-0 items-center gap-3"
          aria-label="Josh's Turkish Barbers home"
        >
          <span className="relative block h-11 w-11 overflow-hidden rounded-full ring-1 ring-[var(--gold)]/70 transition duration-300 group-hover:ring-2 sm:h-12 sm:w-12">
            <Image
              src="/logo.jpeg"
              alt=""
              fill
              sizes="48px"
              className="object-cover"
              priority
            />
          </span>

          <span className="hidden sm:block">
            <span className="block font-display text-lg font-semibold leading-tight tracking-wide text-white">
              Josh&apos;s Turkish
            </span>
            <span className="mt-0.5 block text-[9px] font-semibold uppercase tracking-[0.3em] text-[var(--gold)]">
              Barbers · Belmayne
            </span>
          </span>
        </Link>

        <div className="hidden items-center lg:flex">
          <ul className="flex items-center gap-1">
            {navLinks.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="group relative rounded-full px-3 py-2 text-[13px] font-medium tracking-wide text-white/75 transition-colors duration-200 hover:text-[var(--gold)] xl:px-4"
                >
                  {item.label}
                  <span className="absolute inset-x-4 bottom-1 h-px origin-left scale-x-0 bg-[var(--gold)] transition-transform duration-300 group-hover:scale-x-100" />
                </Link>
              </li>
            ))}
          </ul>

          <Link
            href="/booking"
            className="ml-4 inline-flex items-center gap-2 rounded-full border border-[var(--gold)] bg-[var(--gold)] px-5 py-2.5 text-sm font-semibold text-[var(--ink)] shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--gold-hover)]"
          >
            Book now
            <ArrowUpRight size={15} />
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          className="relative z-[80] rounded-full border border-white/20 p-2.5 text-white transition-colors hover:border-[var(--gold)] hover:text-[var(--gold)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--gold)] lg:hidden"
          onClick={() => setIsOpen((open) => !open)}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
        >
          {isOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </nav>

      {/* Mobile fullscreen navigation */}
      {isOpen && (
        <div
          id="mobile-navigation"
          className="fixed inset-0 z-[60] flex min-h-screen flex-col justify-center overflow-y-auto bg-[#0a0a0a] px-7 py-28 lg:hidden"
        >
          <div className="mx-auto w-full max-w-md">
            <div className="mb-10">
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c9a227]">
                Josh&apos;s Turkish Barbers
              </span>

              <div className="mt-4 h-px w-14 bg-[#c9a227]" />
            </div>

            <nav aria-label="Mobile navigation">
              <ul className="flex flex-col">
                {navLinks.map((item, index) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className="flex items-center justify-between border-b border-white/15 py-4 font-display text-3xl transition-colors duration-200 hover:text-[#c9a227]"
                      style={{ color: "#f5f0e8", opacity: 1 }}
                    >
                      <span>{item.label}</span>
                      <span className="text-xs tracking-widest text-[#c9a227]/70">
                        0{index + 1}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <Link
              href="/booking"
              onClick={() => setIsOpen(false)}
              className="mt-9 flex w-full items-center justify-center gap-3 rounded-full bg-[#c9a227] px-6 py-4 text-sm font-bold text-[#0a0a0a] transition-colors hover:bg-[#b8921f]"
            >
              Book your appointment
              <ArrowUpRight size={17} />
            </Link>

            <p className="mt-8 text-center text-[10px] uppercase tracking-[0.25em] text-white/40">
              Belmayne · Dublin
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
