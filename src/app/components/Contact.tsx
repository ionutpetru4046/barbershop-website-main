"use client";

import { useState } from "react";
import { Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Message sent! We'll get back to you soon.");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#101010] px-4 py-20 sm:px-6 sm:py-28 md:px-12"
    >
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[var(--gold)]/5 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mb-14 text-center">
          <span className="inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-[var(--gold)]">
            <span className="h-px w-8 bg-[var(--gold)]" />
            Get in touch
            <span className="h-px w-8 bg-[var(--gold)]" />
          </span>

          <h2 className="mt-5 font-display text-5xl font-semibold text-[var(--cream)] sm:text-6xl">
            Let&apos;s Talk.
          </h2>

          <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-white/50 sm:text-base">
            Have a question or need more information? We&apos;d love to hear
            from you.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2 lg:gap-10">
          {/* Contact form and details */}
          <div className="rounded-2xl border border-white/10 bg-[#191919] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.25)] sm:p-9 lg:p-10">
            <div className="mb-8">
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--gold)]">
                Send us a message
              </span>

              <h3 className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl">
                We&apos;re here for you.
              </h3>

              <p className="mt-3 text-sm leading-6 text-white/50">
                Questions or want to book? Get in touch and we&apos;ll be happy
                to help.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.16em] text-white/60"
                >
                  Your name
                </label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={form.name}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-white/10 bg-[#101010] px-4 py-3.5 text-sm text-white outline-none transition-all duration-300 placeholder:text-white/25 focus:border-[var(--gold)]/70 focus:ring-1 focus:ring-[var(--gold)]/30"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.16em] text-white/60"
                >
                  Your email
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={form.email}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-white/10 bg-[#101010] px-4 py-3.5 text-sm text-white outline-none transition-all duration-300 placeholder:text-white/25 focus:border-[var(--gold)]/70 focus:ring-1 focus:ring-[var(--gold)]/30"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.16em] text-white/60"
                >
                  Your message
                </label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="How can we help you?"
                  value={form.message}
                  onChange={handleChange}
                  rows={5}
                  className="w-full resize-none rounded-xl border border-white/10 bg-[#101010] px-4 py-3.5 text-sm text-white outline-none transition-all duration-300 placeholder:text-white/25 focus:border-[var(--gold)]/70 focus:ring-1 focus:ring-[var(--gold)]/30"
                  required
                />
              </div>

              <button
                type="submit"
                className="group inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-full bg-[var(--gold)] px-7 py-3 text-xs font-bold uppercase tracking-[0.15em] text-[#111111] transition-all duration-300 hover:bg-[var(--cream)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[#191919] sm:w-auto"
              >
                Send message
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </button>
            </form>

            {/* Contact details */}
            <div className="mt-10 border-t border-white/10 pt-8">
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--gold)]">
                Visit our barbershop
              </span>

              <ul className="mt-6 space-y-5">
                <li className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--gold)]/25 bg-[var(--gold)]/10">
                    <MapPin className="h-4 w-4 text-[var(--gold)]" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">
                      Our location
                    </p>
                    <p className="mt-1 text-sm leading-6 text-white/50">
                      43a Main Street, Belmayne, Dublin D13 AH10
                    </p>
                    <p className="mt-1 text-xs text-white/35">
                      Next to Romayos · Radiance Hair and Beauty
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--gold)]/25 bg-[var(--gold)]/10">
                    <Phone className="h-4 w-4 text-[var(--gold)]" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">
                      Walk-ins welcome
                    </p>
                    <p className="mt-1 text-sm text-white/50">
                      Open 7 days a week
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--gold)]/25 bg-[var(--gold)]/10">
                    <Mail className="h-4 w-4 text-[var(--gold)]" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">
                      Send us a message
                    </p>
                    <p className="mt-1 text-sm text-white/50">
                      Use the contact form above
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Google Maps */}
          <div className="group relative min-h-[420px] overflow-hidden rounded-2xl border border-white/10 bg-[#191919] shadow-[0_20px_60px_rgba(0,0,0,0.3)] lg:min-h-0">
            <div className="absolute left-5 top-5 z-10 rounded-xl border border-white/10 bg-[#101010]/90 px-5 py-3 backdrop-blur-md">
              <span className="block text-[9px] font-semibold uppercase tracking-[0.2em] text-[var(--gold)]">
                Find us
              </span>
              <span className="mt-1 block text-sm font-medium text-white">
                Belmayne, Dublin
              </span>
            </div>

            <iframe
              src="https://www.google.com/maps/embed?pb=!4v1753029818439!6m8!1m7!1scMdOTH0W7LRjpsdACN7DVQ!2m2!1d53.35825188033954!2d-6.254883884615186!3f145.12629982936903!4f-13.609449192005613!5f0.7820865974627469"
              width="100%"
              height="100%"
              style={{ minHeight: "420px", border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Josh's Turkish Barbers location on Google Maps"
              className="absolute inset-0 h-full w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
