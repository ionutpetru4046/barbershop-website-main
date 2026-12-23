"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Calendar, CheckCircle2 } from "lucide-react";

export default function BookingForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [confirmedName, setConfirmedName] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !email || !date || !time) {
      return;
    }

    setConfirmedName(name);
    setSubmitted(true);
    setName("");
    setEmail("");
    setDate("");
    setTime("");
    setMessage("");
  };

  if (submitted) {
    return (
      <div className="py-8 text-center">
        <div className="mx-auto mb-7 flex h-20 w-20 items-center justify-center rounded-full border border-[#c9a227]/30 bg-[#c9a227]/10">
          <CheckCircle2 className="h-10 w-10 text-[#a98519]" />
        </div>

        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#a98519]">
          Appointment request
        </span>

        <h2 className="mt-4 font-display text-4xl font-semibold text-[#141414]">
          Thank You!
        </h2>

        <p className="mx-auto mb-8 mt-4 max-w-sm leading-7 text-[#6b6560]">
          Thanks, {confirmedName}! Your request has been received in this
          preview. The booking system still needs to be connected before
          appointments can actually be submitted.
        </p>

        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#141414] px-8 py-4 text-sm font-semibold text-[#f5f0e8] transition hover:bg-[#c9a227] hover:text-[#141414]"
        >
          Back to home
          <ArrowLeft className="h-4 w-4 rotate-180" />
        </Link>
      </div>
    );
  }

  const inputClass =
    "w-full rounded-lg border border-[#ded5c7] bg-white/70 px-4 py-3.5 text-sm text-[#141414] outline-none transition placeholder:text-[#999087] focus:border-[#c9a227] focus:ring-2 focus:ring-[#c9a227]/15";

  const labelClass =
    "mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-[#514a42]";

  return (
    <>
      <div className="mb-9 text-center">
        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#a98519]">
          Appointments
        </span>

        <h2 className="mt-4 font-display text-4xl font-semibold text-[#141414] sm:text-5xl">
          Book Your Visit
        </h2>

        <div className="mx-auto mt-5 h-px w-16 bg-[#c9a227]" />

        <p className="mx-auto mt-5 max-w-sm text-sm leading-6 text-[#6b6560]">
          Reserve your time in the chair. Fill in your details and your
          preferred appointment time.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="booking-name" className={labelClass}>
            Full name
          </label>
          <input
            id="booking-name"
            type="text"
            placeholder="John Smith"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={inputClass}
            autoComplete="name"
            required
          />
        </div>

        <div>
          <label htmlFor="booking-email" className={labelClass}>
            Email address
          </label>
          <input
            id="booking-email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClass}
            autoComplete="email"
            required
          />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="booking-date" className={labelClass}>
              Preferred date
            </label>
            <input
              id="booking-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className={inputClass}
              required
            />
          </div>

          <div>
            <label htmlFor="booking-time" className={labelClass}>
              Preferred time
            </label>
            <input
              id="booking-time"
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className={inputClass}
              required
            />
          </div>
        </div>

        <div>
          <label htmlFor="booking-notes" className={labelClass}>
            Additional notes{" "}
            <span className="font-normal normal-case tracking-normal text-[#999087]">
              (optional)
            </span>
          </label>

          <textarea
            id="booking-notes"
            placeholder="Preferred service or special requests..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className={`${inputClass} resize-none`}
            rows={4}
          />
        </div>

        <button
          type="submit"
          className="mt-3 inline-flex w-full items-center justify-center gap-3 rounded-lg bg-[#141414] px-6 py-4 text-sm font-semibold uppercase tracking-[0.12em] text-[#f5f0e8] transition duration-300 hover:bg-[#c9a227] hover:text-[#141414] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a227] focus-visible:ring-offset-2"
        >
          <Calendar className="h-4 w-4" />
          Request appointment
        </button>
      </form>

      <div className="mt-8 border-t border-[#ded5c7] pt-6 text-center">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-[#6b6560] transition hover:text-[#a98519]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to home
        </Link>
      </div>
    </>
  );
}
