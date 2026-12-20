"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function AboutUs() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[var(--cream)] px-4 py-20 sm:px-6 sm:py-28 md:px-12"
      data-aos="fade-up"
    >
      {/* Subtle background detail */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-10 h-80 w-80 rounded-full bg-[var(--gold)]/5 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2 lg:gap-20">
        {/* Image */}
        <div className="group relative">
          <div className="absolute -bottom-4 -right-4 h-full w-full rounded-2xl border border-[var(--gold)]/40" />

          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#1c1c1c] shadow-[0_20px_55px_rgba(0,0,0,0.18)]">
            <Image
              src="/barbershop.jpg"
              alt="Inside Josh's Turkish Barbers"
              fill
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />

            <div className="absolute bottom-5 left-5 rounded-full border border-white/20 bg-black/45 px-4 py-2 backdrop-blur-md">
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--cream)]">
                Belmayne · Dublin
              </span>
            </div>
          </div>

          {/* Experience badge */}
          <div className="absolute -left-3 -top-5 flex h-24 w-24 flex-col items-center justify-center rounded-full border border-[var(--gold)]/60 bg-[#151515] text-center shadow-xl sm:-left-5 sm:h-28 sm:w-28">
            <span className="font-display text-3xl font-semibold leading-none text-[var(--gold)] sm:text-4xl">
              2010
            </span>
            <span className="mt-1 text-[8px] font-medium uppercase tracking-[0.16em] text-white/70 sm:text-[9px]">
              Established
            </span>
          </div>
        </div>

        {/* Story */}
        <div className="relative pt-3 md:pt-0">
          <span className="inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.28em] text-[var(--gold-hover)]">
            <span className="h-px w-8 bg-[var(--gold)]" />
            The Josh&apos;s Experience
          </span>

          <h2 className="mt-5 font-display text-5xl font-semibold leading-[1.05] tracking-tight text-[var(--ink)] sm:text-6xl lg:text-7xl">
            More Than
            <br />
            Just a{" "}
            <span className="italic text-[var(--gold-hover)]">Haircut.</span>
          </h2>

          <p className="mt-7 text-base leading-8 text-[#625b53]">
            At Josh&apos;s Turkish Barbers, a haircut is more than a service —
            it&apos;s an experience. What started as a neighbourhood spot has
            become a Belmayne favourite for precision, style, and genuine care.
          </p>

          <p className="mt-5 text-base leading-8 text-[#625b53]">
            Our team blends traditional Turkish barbering with modern trends.
            Whether you want a classic cut, a bold skin fade, or a relaxing hot
            towel shave, you&apos;re treated like family.
          </p>

          {/* Signature detail */}
          <div className="mt-8 flex items-center gap-4">
            <div className="h-px w-12 bg-[var(--gold)]" />
            <span className="font-display text-xl italic text-[var(--ink)]">
              Tradition meets modern style.
            </span>
          </div>

          <Link
            href="/booking"
            className="group mt-9 inline-flex min-h-12 items-center gap-4 rounded-full bg-[#111111] px-7 py-3 text-xs font-bold uppercase tracking-[0.13em] text-[var(--cream)] transition-all duration-300 hover:bg-[var(--gold)] hover:text-[#111111] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] focus-visible:ring-offset-2"
          >
            Book an appointment
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
