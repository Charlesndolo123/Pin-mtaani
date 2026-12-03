
"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import {
  MapPin,
  Search,
  CheckCircle2,
  ArrowRight,
  Menu,
  X,
  MessageCircle,
  ShieldCheck,
  TrendingUp,
  ChevronDown,
  ChevronUp,
  Phone,
  Globe,
  Clock,
  Zap,
  Navigation,
  Building2,
} from "lucide-react";

const WHATSAPP_NUMBER = "254715024923";

const packages = [
  {
    name: "Apartment & Estate Pin",
    price: "KES 2,500",
    period: "One-Off",
    description: "Accurate location pinning for apartments and residential estates.",
    features: [
      "Exact main gate and entrance pin placement",
      "Access road and junction mapping",
      "Clear exterior and gate photos uploaded",
      "Ideal for apartments, courts and gated estates",
    ],
  },
  {
    name: "Business & Office Boost",
    price: "KES 4,500",
    period: "One-Off",
    description: "A professional Google Business Profile for eligible businesses.",
    popular: true,
    features: [
      "Google Business Profile setup and verification support",
      "Business category, hours and service optimization",
      "Direct Call and WhatsApp integration",
      "Ideal for offices, clinics, pharmacies and salons",
    ],
  },
  {
    name: "Monthly Visibility Care",
    price: "KES 3,000",
    period: "Per Month",
    description: "Ongoing support to keep your business profile updated.",
    features: [
      "Weekly photo and offer updates",
      "Customer review management and professional replies",
      "Local search visibility monitoring",
      "Map accuracy monitoring",
    ],
  },
];

const faqs = [
  {
    question: "Can residential apartments have a Google Maps pin?",
    answer:
      "Yes. Purely residential apartments can be added as mapped places or landmarks with accurate gate pins and access roads to help riders and visitors find the entrance. Properties with an on-site management or leasing office, or eligible ground-floor shops, may qualify for a full Google Business Profile.",
  },
  {
    question: "How long does it take for the pin or profile to go live?",
    answer:
      "Map pins typically take 24–72 hours. Full Google Business Profile verification may take 3–7 days, depending on Google's review and verification process. These are typical estimates, not guaranteed timelines.",
  },
  {
    question: "Do I need a website to appear on Google Maps?",
    answer:
      "No. A website is not required to appear on Google Maps. However, if you have a website, we can help connect it to your eligible business profile.",
  },
  {
    question: "Which areas do you cover?",
    answer:
      "We offer on-site visits across Ruiru, Kamakis, Kahawa Sukari, Thika Road, Kiambu and Nairobi. Remote verification support is also available countrywide across Kenya.",
  },
];

const whatsappMessage =
  "Habari Pin Mtaani! I would like to get my apartment or business pinned on Google Maps.";

type BookingForm = {
  name: string;
  phone: string;
  business: string;
  location: string;
};

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [selectedPackage, setSelectedPackage] = useState(
    packages[1].name
  );

  const [mapPlaceName, setMapPlaceName] = useState("");
  const [mapArea, setMapArea] = useState("");

  const [form, setForm] = useState<BookingForm>({
    name: "",
    phone: "",
    business: "",
    location: "",
  });

  function submitBooking(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const message = [
      "Hello Pin Mtaani!",
      "",
      "I would like to book your Google Maps pinning service.",
      "",
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Apartment / Business: ${form.business}`,
      `Estate / Area: ${form.location}`,
      `Selected Package: ${selectedPackage}`,
      "",
      "Please guide me on the next steps.",
    ].join("\n");

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank", "noopener,noreferrer");
  }

  function searchGoogleMaps() {
    const query = [mapPlaceName.trim(), mapArea.trim()].filter(Boolean).join(", ");
    if (!query) return;

    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
    window.open(mapsUrl, "_blank", "noopener,noreferrer");
  }

  function requestLocationMapping() {
    const message = [
      "Habari Pin Mtaani!",
      "",
      "I searched for my location on Google Maps and would like help checking or mapping it.",
      `Apartment / Estate / Business: ${mapPlaceName.trim() || "Not provided"}`,
      `Area / Town: ${mapArea.trim() || "Not provided"}`,
      "",
      "Please guide me on the next steps.",
    ].join("\n");

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  function scrollToBooking(packageName?: string) {
    if (packageName) {
      setSelectedPackage(packageName);
    }

    document.getElementById("book")?.scrollIntoView({
      behavior: "smooth",
    });
  }

  return (
    <main className="min-h-screen overflow-x-hidden bg-white text-slate-900">

      {/* NAVIGATION */}

      <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">

          <a href="#home" className="flex items-center gap-2">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-600 text-white">
              <MapPin size={27} />
            </span>

            <span>
              <span className="block text-xl font-extrabold tracking-tight">
                Pin Mtaani
              </span>
              <span className="text-xs text-slate-500">
                pinmtaani.co.ke
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-7 text-sm font-semibold md:flex">
            <a href="#services" className="hover:text-emerald-600">Services</a>
            <a href="#proof" className="hover:text-emerald-600">Proof</a>
            <a href="#how-it-works" className="hover:text-emerald-600">How It Works</a>
            <a href="#faq" className="hover:text-emerald-600">FAQ</a>
          </nav>

          <button
            onClick={() => scrollToBooking()}
            className="hidden rounded-full bg-emerald-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-emerald-700 md:block"
          >
            Book Pin
          </button>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg border border-slate-200 p-2 md:hidden"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {menuOpen && (
          <div className="space-y-4 border-t bg-white px-6 py-5 md:hidden">
            {[
              ["Services", "#services"],
              ["Proof", "#proof"],
              ["How It Works", "#how-it-works"],
              ["FAQ", "#faq"],
            ].map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="block font-semibold"
              >
                {label}
              </a>
            ))}

            <button
              onClick={() => {
                setMenuOpen(false);
                scrollToBooking();
              }}
              className="w-full rounded-full bg-emerald-600 py-3 font-bold text-white"
            >
              Book Pin
            </button>
          </div>
        )}
      </header>

      {/* HERO */}

      <section id="home" className="bg-slate-50">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:py-24">

          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-800">
              <MapPin size={16} />
              Serving Ruiru, Nairobi & Kiambu
            </div>

            <h1 className="text-4xl font-black leading-tight tracking-tight text-slate-900 md:text-6xl">
              Get Your Apartment or Business on{" "}
              <span className="text-emerald-600">Google Maps.</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              Accurate gate pinning and local SEO so delivery riders,
              taxis and clients find your exact doorstep without getting lost.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">

              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-7 py-4 font-bold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-700"
              >
                <MessageCircle size={20} />
                Book via WhatsApp
              </a>

              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-4 font-bold text-slate-800 transition hover:border-emerald-500 hover:text-emerald-700"
              >
                View Packages <ArrowRight size={18} />
              </a>

            </div>

            <div className="mt-8 flex flex-wrap gap-5 text-sm font-medium text-slate-600">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="text-emerald-600" size={18} />
                Accurate gate locations
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="text-emerald-600" size={18} />
                Kenya-wide support
              </span>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-3 shadow-xl shadow-slate-200/60">
            <img
              src="/images/before-after-pin.png"
              alt="Before and after apartment entrance Google Maps pinning"
              className="h-auto w-full rounded-2xl object-contain"
            />

            <div className="flex items-center gap-3 px-4 py-5">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                <Navigation size={23} />
              </span>
              <div>
                <p className="font-bold text-slate-900">
                  No more lost riders
                </p>
                <p className="text-sm text-slate-500">
                  Verified entrance and access roads mapped.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* FREE GOOGLE MAPS SEARCH */}

      <section id="map-check" className="bg-white px-5 py-20">
        <div className="mx-auto max-w-4xl">
          <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xl shadow-slate-200/50 md:p-10">
            <div className="mx-auto mb-8 max-w-2xl text-center">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                <Search size={28} />
              </span>
              <p className="mt-5 font-bold uppercase tracking-widest text-emerald-600">
                Free Google Maps Check
              </p>
              <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900 md:text-4xl">
                Is Your Location on Google Maps?
              </h2>
              <p className="mt-4 leading-7 text-slate-600">
                Search for your apartment, estate or business on Google Maps.
                Check whether the place and its entrance are easy to find.
              </p>
            </div>

            <form
              onSubmit={(event) => {
                event.preventDefault();
                searchGoogleMaps();
              }}
              className="space-y-5"
            >
              <div>
                <label htmlFor="map-place-name" className="mb-2 block text-sm font-bold text-slate-800">
                  Apartment, estate or business name
                </label>
                <input
                  id="map-place-name"
                  type="text"
                  required
                  value={mapPlaceName}
                  onChange={(event) => setMapPlaceName(event.target.value)}
                  placeholder="e.g. Greenview Apartments"
                  className="w-full rounded-xl border border-slate-200 px-4 py-4 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                />
              </div>

              <div>
                <label htmlFor="map-area" className="mb-2 block text-sm font-bold text-slate-800">
                  Area, town or estate
                </label>
                <input
                  id="map-area"
                  type="text"
                  required
                  value={mapArea}
                  onChange={(event) => setMapArea(event.target.value)}
                  placeholder="e.g. Ruiru, Kiambu"
                  className="w-full rounded-xl border border-slate-200 px-4 py-4 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-3 rounded-full bg-emerald-600 px-6 py-4 font-bold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-700"
              >
                <Search size={20} />
                Search on Google Maps
                <ArrowRight size={19} />
              </button>
            </form>

            <div className="mt-6 rounded-2xl bg-slate-50 p-5">
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 shrink-0 text-emerald-600" size={22} />
                <div>
                  <p className="font-bold text-slate-900">
                    Can't find your location or is the entrance pin incorrect?
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Google Maps search may show different names or spellings.
                    If you cannot find the right place, or the pin points to the
                    wrong gate, contact Pin Mtaani for assistance.
                  </p>
                  <button
                    type="button"
                    onClick={requestLocationMapping}
                    className="mt-4 inline-flex items-center gap-2 font-bold text-emerald-700 transition hover:text-emerald-800"
                  >
                    <MessageCircle size={19} />
                    Request Location Mapping
                    <ArrowRight size={17} />
                  </button>
                </div>
              </div>
            </div>

            <p className="mt-5 text-center text-xs leading-5 text-slate-400">
              Free to use. This opens Google Maps search; it does not automatically
              verify whether a listing exists.
            </p>
          </div>
        </div>
      </section>

      {/* PROOF */}

      <section id="proof" className="mx-auto max-w-7xl px-5 py-20">

        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="font-bold uppercase tracking-widest text-emerald-600">
            Why Pin Mtaani
          </p>

          <h2 className="mt-3 text-3xl font-black md:text-4xl">
            Helping People Find the Right Doorstep
          </h2>

          <p className="mt-5 leading-7 text-slate-600">
            From residential gates to business premises, accurate location
            information makes finding you easier.
          </p>
        </div>

        <div className="grid items-center gap-10 md:grid-cols-2">

          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-3 shadow-lg">
            <img
              src="/images/before-after-pin.png"
              alt="Apartment and residential estate entrance pinning example"
              className="h-auto w-full rounded-2xl object-contain"
            />
          </div>

          <div>
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
              <Building2 size={29} />
            </div>

            <h3 className="text-2xl font-black">
              Apartments, Gates & Residential Estates
            </h3>

            <p className="mt-5 leading-8 text-slate-600">
              Help Uber, Bolt and Glovo riders, visiting tenants and
              delivery drivers find the correct gate instead of stopping
              at the wrong junction or entrance.
            </p>

            <ul className="mt-6 space-y-3">
              {[
                "Accurate main gate location",
                "Access roads and nearby junctions",
                "Clear entrance identification",
                "Easier directions for visitors and deliveries",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="shrink-0 text-emerald-600" size={19} />
                  <span className="text-slate-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

        <div className="mt-20 grid items-center gap-10 md:grid-cols-2">

          <div className="order-2 md:order-1">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
              <Globe size={29} />
            </div>

            <h3 className="text-2xl font-black">
              Local Businesses, Clinics, Salons & Offices
            </h3>

            <p className="mt-5 leading-8 text-slate-600">
              Help customers discover your business through accurate
              Google Business Profile information and useful contact
              options.
            </p>

            <ul className="mt-6 space-y-4">
              {[
                ["Call", "Customers can contact your business directly."],
                ["Directions", "Visitors can navigate to your location."],
                ["WhatsApp", "Eligible profiles can offer direct messaging."],
              ].map(([title, description]) => (
                <li key={title} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-1 shrink-0 text-emerald-600" size={19} />
                  <span>
                    <strong>{title}:</strong>{" "}
                    <span className="text-slate-600">{description}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="order-1 overflow-hidden rounded-3xl border border-slate-200 bg-white p-3 shadow-lg md:order-2">
            <img
              src="/images/business-profile-demo.png"
              alt="Demonstration of a verified Google Maps business profile"
              className="h-auto w-full rounded-2xl object-contain"
            />
          </div>

        </div>
      </section>

      {/* PACKAGES */}

      <section id="services" className="bg-slate-50 py-24">

        <div className="mx-auto max-w-7xl px-5">

          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="font-bold uppercase tracking-widest text-emerald-600">
              Our Packages
            </p>

            <h2 className="mt-3 text-3xl font-black md:text-4xl">
              Simple, Transparent Pricing
            </h2>

            <p className="mt-5 leading-7 text-slate-600">
              Choose a package that matches your property or business needs.
            </p>
          </div>

          <div className="grid items-stretch gap-7 md:grid-cols-3">

            {packages.map((pkg) => (
              <div
                key={pkg.name}
                className={`relative flex flex-col rounded-3xl border bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl ${
                  pkg.popular
                    ? "border-emerald-500 ring-2 ring-emerald-100"
                    : "border-slate-200"
                }`}
              >

                {pkg.popular && (
                  <span className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-emerald-600 px-5 py-2 text-xs font-black text-white">
                    MOST POPULAR
                  </span>
                )}

                <h3 className="text-xl font-black">{pkg.name}</h3>

                <p className="mt-3 min-h-14 text-sm leading-6 text-slate-500">
                  {pkg.description}
                </p>

                <div className="my-7 border-y border-slate-100 py-6">
                  <p className="text-3xl font-black text-emerald-700">
                    {pkg.price}
                  </p>
                  <p className="mt-1 text-sm text-slate-500">{pkg.period}</p>
                </div>

                <ul className="flex-1 space-y-4">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm">
                      <CheckCircle2
                        size={19}
                        className="mt-0.5 shrink-0 text-emerald-600"
                      />
                      <span className="leading-6 text-slate-600">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => scrollToBooking(pkg.name)}
                  className={`mt-9 w-full rounded-full py-4 font-bold transition ${
                    pkg.popular
                      ? "bg-emerald-600 text-white hover:bg-emerald-700"
                      : "border border-emerald-600 text-emerald-700 hover:bg-emerald-50"
                  }`}
                >
                  Get Started <ArrowRight className="ml-2 inline" size={18} />
                </button>

              </div>
            ))}

          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}

      <section id="how-it-works" className="mx-auto max-w-7xl px-5 py-24">

        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="font-bold uppercase tracking-widest text-emerald-600">
            Easy Process
          </p>

          <h2 className="mt-3 text-3xl font-black md:text-4xl">
            How It Works
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-3">

          {[
            {
              number: "01",
              title: "Share Your Location",
              description:
                "Send your current location pin and property or business name via WhatsApp.",
              icon: <MapPin size={29} />,
            },
            {
              number: "02",
              title: "Verification & Mapping",
              description:
                "We assess the location, map the entrance and access routes, and prepare clear signage or gate photos.",
              icon: <ShieldCheck size={29} />,
            },
            {
              number: "03",
              title: "Go Live & Get Found",
              description:
                "Once published and approved, riders, clients and tenants can navigate more easily to your doorstep.",
              icon: <Navigation size={29} />,
            },
          ].map((step) => (
            <div
              key={step.number}
              className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <span className="text-4xl font-black text-emerald-100">
                  {step.number}
                </span>
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                  {step.icon}
                </span>
              </div>

              <h3 className="mt-7 text-xl font-black">{step.title}</h3>

              <p className="mt-4 leading-7 text-slate-600">
                {step.description}
              </p>
            </div>
          ))}

        </div>
      </section>

      {/* BOOKING */}

      <section id="book" className="bg-emerald-50 py-24">

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:grid-cols-2">

          <div>
            <p className="font-bold uppercase tracking-widest text-emerald-700">
              Let's Get Started
            </p>

            <h2 className="mt-3 text-3xl font-black md:text-5xl">
              Ready to Put Your Location on the Map?
            </h2>

            <p className="mt-6 max-w-lg leading-8 text-slate-600">
              Tell us about your apartment or business. Complete the
              booking form and send your details directly to our WhatsApp.
              We will guide you through the next steps.
            </p>

            <div className="mt-9 space-y-5">

              <div className="flex items-center gap-4">
                <span className="rounded-xl bg-white p-3 text-emerald-700 shadow-sm">
                  <MessageCircle size={24} />
                </span>
                <div>
                  <p className="font-bold">Direct WhatsApp booking</p>
                  <p className="text-sm text-slate-500">
                    Send your enquiry straight to our team.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <span className="rounded-xl bg-white p-3 text-emerald-700 shadow-sm">
                  <Phone size={24} />
                </span>
                <div>
                  <p className="font-bold">0715 024 923</p>
                  <p className="text-sm text-slate-500">
                    Call or WhatsApp Pin Mtaani.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <span className="rounded-xl bg-white p-3 text-emerald-700 shadow-sm">
                  <MapPin size={24} />
                </span>
                <div>
                  <p className="font-bold">Serving Kenya</p>
                  <p className="text-sm text-slate-500">
                    Ruiru, Nairobi, Kiambu and beyond.
                  </p>
                </div>
              </div>

            </div>
          </div>

          <form
            onSubmit={submitBooking}
            className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xl md:p-9"
          >

            <h3 className="text-2xl font-black">
              Book Your Pin
            </h3>

            <p className="mb-7 mt-2 text-sm text-slate-500">
              Fill in your details to continue on WhatsApp.
            </p>

            <div className="space-y-5">

              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-bold">
                  Your Name
                </label>
                <input
                  id="name"
                  required
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  placeholder="Enter your full name"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                />
              </div>

              <div>
                <label htmlFor="phone" className="mb-2 block text-sm font-bold">
                  Phone Number
                </label>
                <input
                  id="phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  value={form.phone}
                  onChange={(e) =>
                    setForm({ ...form, phone: e.target.value })
                  }
                  placeholder="07XX XXX XXX"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                />
              </div>

              <div>
                <label htmlFor="business" className="mb-2 block text-sm font-bold">
                  Apartment or Business Name
                </label>
                <input
                  id="business"
                  required
                  value={form.business}
                  onChange={(e) =>
                    setForm({ ...form, business: e.target.value })
                  }
                  placeholder="Enter apartment or business name"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                />
              </div>

              <div>
                <label htmlFor="location" className="mb-2 block text-sm font-bold">
                  Estate / Area
                </label>
                <input
                  id="location"
                  required
                  value={form.location}
                  onChange={(e) =>
                    setForm({ ...form, location: e.target.value })
                  }
                  placeholder="Ruiru, Kamakis, Kahawa Sukari..."
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                />
              </div>

              <div>
                <label htmlFor="package" className="mb-2 block text-sm font-bold">
                  Select Package
                </label>
                <select
                  id="package"
                  value={selectedPackage}
                  onChange={(e) => setSelectedPackage(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-emerald-500"
                >
                  {packages.map((pkg) => (
                    <option key={pkg.name} value={pkg.name}>
                      {pkg.name} ({pkg.price}{pkg.period === "Per Month" ? "/mo" : ""})
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-3 rounded-full bg-emerald-600 py-4 font-bold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-700"
              >
                <MessageCircle size={21} />
                Send Booking on WhatsApp
              </button>

              <p className="text-center text-xs leading-5 text-slate-400">
                Pay conveniently via M-PESA upon confirmation.
              </p>

            </div>
          </form>

        </div>
      </section>

      {/* FAQ */}

      <section id="faq" className="mx-auto max-w-4xl px-5 py-24">

        <div className="mb-12 text-center">
          <p className="font-bold uppercase tracking-widest text-emerald-600">
            Have Questions?
          </p>

          <h2 className="mt-3 text-3xl font-black md:text-4xl">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-4">

          {faqs.map((faq, index) => (
            <div
              key={faq.question}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
            >

              <button
                type="button"
                aria-expanded={openFaq === index}
                onClick={() =>
                  setOpenFaq(openFaq === index ? null : index)
                }
                className="flex w-full items-center justify-between gap-5 p-6 text-left font-bold"
              >
                {faq.question}

                {openFaq === index ? (
                  <ChevronUp className="shrink-0 text-emerald-600" />
                ) : (
                  <ChevronDown className="shrink-0 text-emerald-600" />
                )}
              </button>

              {openFaq === index && (
                <div className="border-t border-slate-100 bg-slate-50 px-6 py-5 leading-7 text-slate-600">
                  {faq.answer}
                </div>
              )}

            </div>
          ))}

        </div>
      </section>

      {/* FINAL CTA */}

      <section className="bg-emerald-700 px-5 py-20 text-center text-white">

        <h2 className="text-3xl font-black md:text-4xl">
          Make Your Location Easier to Find.
        </h2>

        <p className="mx-auto mt-5 max-w-2xl leading-7 text-emerald-50">
          Give your customers, visitors and delivery riders a better way
          to find your apartment or business.
        </p>

        <button
          onClick={() => scrollToBooking()}
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-bold text-emerald-800 transition hover:bg-emerald-50"
        >
          Book Your Pin <ArrowRight size={19} />
        </button>

      </section>

      {/* FOOTER */}

      <footer className="bg-slate-950 px-5 py-14 text-white">

        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">

          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-600">
                <MapPin size={25} />
              </span>
              <span className="text-2xl font-black">Pin Mtaani</span>
            </div>

            <p className="mt-5 max-w-sm leading-7 text-slate-400">
              Professional Google Maps pinning and local SEO services
              helping apartments and businesses become easier to find
              across Kenya.
            </p>

            <p className="mt-3 text-sm text-slate-500">
              pinmtaani.co.ke
            </p>
          </div>

          <div>
            <h4 className="font-bold">Quick Links</h4>

            <div className="mt-5 space-y-3 text-sm text-slate-400">
              <a href="#home" className="block hover:text-emerald-400">Home</a>
              <a href="#services" className="block hover:text-emerald-400">Services & Packages</a>
              <a href="#proof" className="block hover:text-emerald-400">Our Work</a>
              <a href="#how-it-works" className="block hover:text-emerald-400">How It Works</a>
              <a href="#faq" className="block hover:text-emerald-400">FAQs</a>
            </div>
          </div>

          <div>
            <h4 className="font-bold">Coverage & Contact</h4>

            <p className="mt-5 leading-7 text-slate-400">
              Ruiru • Kiambu • Nairobi
            </p>

            <p className="mt-3 text-slate-400">
              Serving customers across Kenya.
            </p>

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 font-bold text-emerald-400 hover:text-emerald-300"
            >
              <MessageCircle size={19} />
              0715 024 923
            </a>

            <p className="mt-3">
              <a
                href="tel:+254715024923"
                className="text-sm text-slate-400 hover:text-white"
              >
                <Phone className="mr-2 inline" size={15} />
                Call us
              </a>
            </p>
          </div>

        </div>

        <div className="mx-auto mt-12 max-w-7xl border-t border-white/10 pt-7 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} Pin Mtaani. All rights reserved.
        </div>

      </footer>

      {/* FLOATING WHATSAPP */}

      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact Pin Mtaani on WhatsApp"
        className="fixed bottom-6 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-600 text-white shadow-2xl transition hover:scale-110 hover:bg-emerald-700"
      >
        <MessageCircle size={29} />
      </a>

    </main>
  );
}
