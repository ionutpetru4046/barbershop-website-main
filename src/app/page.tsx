"use client";

import Navbar from "./components/Navbar";
import ScrollWrapper from "./components/ScrollWrapper";
import ServiceCard from "./components/ServiceCard";
import Footer from "./components/Footer";
import Contact from "./components/Contact";
import Link from "next/link";
import Gallery from "./components/Gallery";
import AboutUs from "./components/About";
import { ArrowRight, MapPin, Clock } from "lucide-react";

export default function Home() {
  return (
    <>
      <Navbar />

      <ScrollWrapper>
        <main className="bg-[var(--background)] text-[var(--foreground)]">
          {/* Hero */}

          {/* Hero */}
          <section
            className="relative isolate flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[var(--ink)] px-5 pb-24 pt-32 text-center sm:px-8"
            aria-label="Josh's Turkish Barbers"
          >
            {/* Background video */}
            <video
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              aria-hidden="true"
              className="absolute inset-0 -z-20 h-full w-full object-cover"
            >
              <source src="/baerber-pole-background.mp4" type="video/mp4" />
            </video>

            {/* Cinematic overlays */}
            <div className="absolute inset-0 -z-10 bg-[var(--ink)]/55" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[var(--ink)]/65 via-transparent to-[var(--ink)]/95" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[var(--ink)]/35 via-transparent to-[var(--ink)]/35" />

            {/* Hero content */}
            <div className="relative z-10 mx-auto w-full max-w-5xl animate-fade-in-up">
              <div className="mb-8 flex items-center justify-center gap-4">
                <span className="h-px w-9 bg-[var(--gold)]/70" />
                <span className="text-xs font-medium uppercase tracking-[0.3em] text-[var(--gold)] sm:text-sm">
                  Belmayne · Dublin
                </span>
                <span className="h-px w-9 bg-[var(--gold)]/70" />
              </div>

              <h1 className="font-display text-6xl font-semibold leading-[0.95] tracking-tight text-white sm:text-7xl md:text-8xl lg:text-9xl">
                Josh&apos;s Turkish
                <span className="mt-2 block text-[var(--gold)]">Barbers</span>
              </h1>

              <div className="mx-auto my-8 h-px w-16 bg-[var(--gold)]/70" />

              <p className="mx-auto mb-10 max-w-xl text-base font-light leading-relaxed text-white/75 sm:text-lg md:text-xl">
                Precision cuts, traditional hot towel shaves, and a welcome
                you&apos;ll feel the moment you walk in.
              </p>

              <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link
                  href="/booking"
                  className="btn-primary min-w-48 justify-center"
                >
                  Book your style
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <a
                  href="#services"
                  className="btn-outline min-w-48 justify-center"
                >
                  Explore services
                </a>
              </div>

              {/* Trust details */}
              <div className="mt-14 flex flex-col items-center justify-center gap-4 text-xs uppercase tracking-[0.16em] text-white/65 sm:flex-row sm:gap-9 sm:text-sm">
                <span className="inline-flex items-center gap-2">
                  <Clock className="h-4 w-4 text-[var(--gold)]" />
                  Open 7 days a week
                </span>

                <span className="hidden h-4 w-px bg-white/25 sm:block" />

                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[var(--gold)]" />
                  Walk-ins welcome
                </span>
              </div>
            </div>

            {/* Scroll indicator */}
            <a
              href="#services"
              className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-white/45 transition-colors duration-300 hover:text-[var(--gold)]"
              aria-label="Scroll to services"
            >
              Discover
              <span className="h-10 w-px bg-gradient-to-b from-[var(--gold)] to-transparent" />
            </a>
          </section>

          {/* Services */}
          <section
            id="services"
            data-aos="fade-up"
            className="py-20 sm:py-28 px-4 sm:px-6 md:px-12 bg-white"
            aria-labelledby="services-heading"
          >
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-14">
                <span className="section-label">What we offer</span>
                <h2
                  id="services-heading"
                  className="scroll-offset font-display text-4xl sm:text-5xl font-semibold text-[var(--ink)]"
                >
                  Our Services
                </h2>
                <p className="mt-4 text-[var(--muted)] max-w-lg mx-auto">
                  From classic scissor cuts to sharp skin fades — every service
                  is tailored to you.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                <ServiceCard
                  title="Classic Haircut"
                  description="A clean, sharp look with scissors and clippers."
                  price="€25"
                  serviceType="haircut"
                />
                <ServiceCard
                  title="Beard Trim"
                  description="Line-up, trim, and shave for any beard style."
                  price="€15"
                  serviceType="shave"
                />
                <ServiceCard
                  title="Full Package"
                  description="Haircut, beard trim, and hot towel treatment."
                  price="€40"
                  serviceType="color"
                />
                <ServiceCard
                  title="Skin Fade"
                  description="Modern skin fade for a sharp and fresh look."
                  price="€30"
                  serviceType="skinfade"
                />
                <ServiceCard
                  title="Kids Cut"
                  description="Stylish, quick, and comfortable haircuts for kids."
                  price="€20"
                  serviceType="kids"
                />
                <ServiceCard
                  title="Hot Towel Shave"
                  description="Traditional straight razor shave with hot towel finish."
                  price="€20"
                  serviceType="shave"
                />
              </div>
            </div>
          </section>

          {/* Booking CTA */}
          <section
            id="booking"
            className="relative py-20 sm:py-28 px-4 sm:px-6 md:px-12 overflow-hidden"
            aria-label="Booking section"
          >
            <div className="absolute inset-0 bg-[var(--charcoal)]" />
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_top_right,_var(--gold)_0%,_transparent_50%)]" />

            <div className="relative max-w-3xl mx-auto text-center">
              <span className="section-label">Reserve your chair</span>
              <h2 className="font-display text-4xl sm:text-5xl font-semibold text-white mb-4">
                Book Your Appointment
              </h2>
              <p className="text-white/70 mb-10 leading-relaxed">
                Ready for your next look? Pick a time online or drop in — we
                take walk-ins every day of the week.
              </p>
              <Link href="/booking" className="btn-primary">
                Book now
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </section>

          {/* Gallery */}
          <section
            id="gallery"
            aria-label="Gallery section"
            className="py-20 sm:py-28 px-4 sm:px-6 md:px-12 bg-[var(--cream)]"
          >
            <Gallery />
          </section>
        </main>

        <AboutUs />
        <Contact />
        <Footer />
      </ScrollWrapper>
    </>
  );
}
