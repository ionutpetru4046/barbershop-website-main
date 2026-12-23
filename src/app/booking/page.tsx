import Navbar from "../components/Navbar";
import BookingForm from "../components/BookingForm";
import Footer from "../components/Footer";

export default function BookingPage() {
  return (
    <>
      <Navbar />

      <main className="relative isolate min-h-screen overflow-hidden bg-[#101010] px-4 pb-24 pt-32 sm:px-6 sm:pt-36">
        {/* Background glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-20 -z-10 h-96 w-96 -translate-x-1/2 rounded-full bg-[#c9a227]/10 blur-[120px]"
        />

        <div className="relative mx-auto max-w-xl">
          <div className="rounded-2xl border border-[#c9a227]/20 bg-[#f5f0e8] p-6 shadow-[0_25px_80px_rgba(0,0,0,0.35)] sm:p-10 md:p-12">
            <BookingForm />
          </div>

          <p className="mt-8 text-center text-xs tracking-[0.18em] text-white/40">
            JOSH&apos;S TURKISH BARBERS · BELMAYNE, DUBLIN
          </p>
        </div>
      </main>

      <Footer />
    </>
  );
}
