"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import Lightbox from "../ui/Lightbox";

const imageList = [
  "/gallery/haircutdemo1.jpg",
  "/gallery/haircutdemo2.jpg",
  "/gallery/haircutdemo3.jpg",
  "/gallery/haircutdemo4.jpg",
  "/gallery/haircutdemo5.jpg",
  "/gallery/haircutdemo6.jpg",
];

export default function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <section className="relative overflow-hidden bg-[#101010] px-4 py-20 sm:px-6 sm:py-28 md:px-12">
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-[var(--gold)]/5 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mb-14 text-center">
          <span className="inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-[var(--gold)]">
            <span className="h-px w-8 bg-[var(--gold)]" />
            Our work
            <span className="h-px w-8 bg-[var(--gold)]" />
          </span>

          <h2 className="mt-5 font-display text-5xl font-semibold text-[var(--cream)] sm:text-6xl">
            The Gallery
          </h2>

          <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-white/50 sm:text-base">
            Precision, craftsmanship and style. Take a look at some of our work.
          </p>
        </div>

        {/* Gallery grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {imageList.map((src, index) => (
            <button
              key={src}
              type="button"
              className="group relative aspect-[4/5] overflow-hidden rounded-xl border border-white/10 bg-[#191919] text-left shadow-[0_12px_35px_rgba(0,0,0,0.25)] transition-all duration-500 hover:-translate-y-1 hover:border-[var(--gold)]/50 hover:shadow-[0_20px_45px_rgba(0,0,0,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] focus-visible:ring-offset-4 focus-visible:ring-offset-[#101010]"
              onClick={() => setLightboxIndex(index)}
              aria-label={`View gallery image ${index + 1}`}
            >
              <Image
                src={src}
                alt={`Josh's Turkish Barbers haircut example ${index + 1}`}
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />

              {/* Dark overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/5 opacity-70 transition-opacity duration-500 group-hover:opacity-100" />

              {/* Gold top accent */}
              <div className="absolute left-0 top-0 h-[2px] w-0 bg-[var(--gold)] transition-all duration-500 group-hover:w-full" />

              {/* Image number */}
              <span className="absolute left-5 top-5 font-display text-lg text-white/80">
                0{index + 1}
              </span>

              {/* View action */}
              <div className="absolute inset-x-5 bottom-5 flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/80 transition-colors duration-300 group-hover:text-[var(--gold)]">
                  Josh&apos;s Turkish Barbers
                </span>

                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-black/30 text-white backdrop-blur-sm transition-all duration-300 group-hover:border-[var(--gold)] group-hover:bg-[var(--gold)] group-hover:text-[#111111]">
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Bottom signature */}
        <div className="mt-12 flex items-center justify-center gap-4">
          <span className="h-px w-10 bg-white/15" />
          <span className="font-display text-lg italic text-white/40">
            Tradition meets modern style.
          </span>
          <span className="h-px w-10 bg-white/15" />
        </div>
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <Lightbox
          images={imageList}
          startIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </section>
  );
}
