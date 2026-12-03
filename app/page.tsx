"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Building2,
  Check,
  ChevronDown,
  Clock3,
  MapPin,
  Menu,
  MessageCircle,
  Navigation,
  Search,
  ShieldCheck,
  Sparkles,
  Store,
  X,
} from "lucide-react";

const WHATSAPP_NUMBER = "254715024923";

const packages = [
  {
    name: "Apartment & Estate Pin",
    price: "KES 2,500",
    period: "One-time service",
    description: "Help visitors, tenants and delivery riders find the right gate.",
    icon: Building2,
    features: [
      "Accurate main entrance pin placement",
      "Access roads and nearby junction guidance",
      "Clear entrance identification",
      "Ideal for apartments and gated estates",
    ],
  },
  {
    name: "Business & Office Boost",
    price: "KES 4,500",
    period: "One-time setup",
    description: "Build a stronger, more discoverable Google presence for your business.",
    icon: Store,
    popular: true,
    features: [
      "Google Business Profile setup support",
      "Business details and category optimization",
      "Opening hours and contact details",
      "Call and direction information",
    ],
  },
  {
    name: "Monthly Visibility Care",
    price: "KES 3,000",
    period: "Per month",
    description: "Keep your business information fresh and well maintained.",
    icon: Sparkles,
    features: [
      "Regular profile information updates",
      "Photo and offer updates",
      "Review response support",
      "Ongoing map accuracy checks",
    ],
  },
];

const steps = [
  {
    number: "01",
    title: "Tell us about your location",
    description: "Share your apartment, estate or business name and the area where it is located.",
    icon: MessageCircle,
  },
  {
    number: "02",
    title: "We review the details",
    description: "We discuss the right service and the information needed to map your location accurately.",
    icon: Search,
  },
  {
    number: "03",
    title: "Make it easier to find you",
    description: "We help improve your map location or eligible business profile and guide you on the next steps.",
    icon: Navigation,
  },
];

const faqs = [
  {
    question: "Can residential apartments have a Google Maps pin?",
    answer:
      "Yes. Residential apartments and estates can be represented as mapped places or landmarks to help visitors and delivery riders find the correct entrance. A full Google Business Profile has separate eligibility requirements, which we can help you understand.",
  },
  {
    question: "How long does the process take?",
    answer:
      "Timing depends on the type of service and Google's review or verification process. We will explain the expected steps and any likely waiting time before work begins. Google controls approval and publication timelines.",
  },
  {
    question: "Do I need a website?",
    answer:
      "No. A website is not required to have a location on Google Maps or to enquire about our services.",
  },
  {
    question: "Which areas do you serve?",
    answer:
      "We provide on-site support across Ruiru, Kamakis, Kahawa Sukari, Thika Road, Kiambu and Nairobi. Remote guidance is also available across Kenya.",
  },
  {
    question: "How do I get started?",
    answer:
      "Choose the service that best fits your needs and send us a WhatsApp enquiry. We will ask a few simple questions and guide you through the next steps.",
  },
];

type BookingForm = {
  name: string;
  phone: string;
  place: string;
  area: string;
};

const whatsappLink = (message: string) =>
  "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState(packages[1].name);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [mapPlaceName, setMapPlaceName] = useState("");
  const [mapArea, setMapArea] = useState("");
  const [form, setForm] = useState<BookingForm>({
    name: "",
    phone: "",
    place: "",
    area: "",
  });

  function goToBooking(packageName?: string) {
    if (packageName) setSelectedPackage(packageName);
    setMenuOpen(false);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  }

  function submitBooking(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = [
      "Hello Pin Mtaani!",
      "",
      "I would like to enquire about your location mapping service.",
      "Name: " + form.name,
      "Phone: " + form.phone,
      "Apartment / Business: " + form.place,
      "Area / Town: " + form.area,
      "Service: " + selectedPackage,
      "",
      "Please guide me on the next steps.",
    ].join("\n");
    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
  }

  function searchGoogleMaps(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const query = [mapPlaceName.trim(), mapArea.trim()].filter(Boolean).join(", ");
    if (!query) return;
    window.open(
      "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(query),
      "_blank",
      "noopener,noreferrer"
    );
  }

  function requestLocationMapping() {
    const message = [
      "Hello Pin Mtaani!",
      "",
      "I would like help checking or mapping this location.",
      "Apartment / Estate / Business: " + (mapPlaceName.trim() || "Not provided"),
      "Area / Town: " + (mapArea.trim() || "Not provided"),
      "",
      "Please guide me on the next steps.",
    ].join("\n");
    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
  }

  return (
    <main className="min-h-screen overflow-hidden bg-white text-slate-900">
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex min-h-[68px] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <a href="#home" className="flex min-w-0 items-center gap-2.5" aria-label="Pin Mtaani home">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center text-emerald-600">
              <MapPin size={34} strokeWidth={3} fill="currentColor" className="text-emerald-600 [&>circle]:fill-white" />
            </span>
            <span className="min-w-0 leading-tight">
              <span className="block text-[17px] font-extrabold tracking-tight text-slate-900">Pin Mtaani</span>
              <span className="mt-0.5 block text-[10px] font-medium text-slate-500">pinmtaani.co.ke</span>
            </span>
          </a>

          <nav className="hidden items-center gap-7 text-sm font-semibold text-slate-600 lg:flex">
            <a className="transition hover:text-emerald-700" href="#services">Services</a>
            <a className="transition hover:text-emerald-700" href="#proof">Proof</a>
            <a className="transition hover:text-emerald-700" href="#how-it-works">How it Works</a>
            <a className="transition hover:text-emerald-700" href="#faq">FAQ</a>
          </nav>

          <div className="ml-auto flex shrink-0 items-center gap-2">
            <button onClick={() => goToBooking()} className="rounded-lg bg-emerald-600 px-3.5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-700 sm:px-5 sm:text-sm">
              Book Pin
            </button>
            <button type="button" onClick={() => setMenuOpen(!menuOpen)} className="rounded-lg p-2 text-slate-700 transition hover:bg-slate-100 lg:hidden" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}>
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <div className="border-t border-slate-100 bg-white px-5 py-4 shadow-lg lg:hidden">
            <nav className="flex flex-col gap-1 text-sm font-semibold text-slate-700">
              {[[ "Services", "#services" ], [ "Proof", "#proof" ], [ "How it Works", "#how-it-works" ], [ "FAQ", "#faq" ]].map(([label, href]) => (
                <a key={href} href={href} onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-3 hover:bg-emerald-50 hover:text-emerald-700">{label}</a>
              ))}
              <button onClick={() => goToBooking()} className="mt-2 rounded-lg bg-emerald-600 px-5 py-3 font-bold text-white">Book Pin</button>
            </nav>
          </div>
        )}
      </header>

      <section id="home" className="relative overflow-hidden bg-gradient-to-b from-white via-white to-emerald-50/70">
        <div className="mx-auto grid max-w-7xl items-center gap-7 px-4 pb-9 pt-7 sm:px-6 sm:pb-14 sm:pt-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12 lg:px-8 lg:py-16">
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-[11px] font-semibold text-emerald-800 sm:mb-5 sm:text-xs">
              <MapPin size={13} fill="currentColor" />
              Serving Ruiru, Nairobi &amp; Kiambu
            </div>
            <h1 className="max-w-[620px] text-[32px] font-extrabold leading-[1.13] tracking-[-1.25px] text-slate-950 sm:text-4xl sm:tracking-[-1.8px] lg:text-[48px]">
              Get Your Apartment or Business on Google Maps
            </h1>
            <p className="mt-3 max-w-xl text-[14px] leading-[1.7] text-slate-700 sm:mt-4 sm:text-base">
              Accurate gate pinning &amp; local SEO so delivery riders, taxis, and clients find your exact doorstep without getting lost.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 sm:mt-6">
              <a href={whatsappLink("Hello Pin Mtaani! I would like to book a Google Maps pin for my apartment or business.")} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-[13px] font-bold text-white shadow-lg shadow-emerald-700/15 transition hover:-translate-y-0.5 hover:bg-emerald-700 sm:px-5">
                <MessageCircle size={17} /> Book via WhatsApp
              </a>
              <a href="#pricing" className="inline-flex items-center gap-1.5 text-[13px] font-bold text-emerald-800 transition hover:text-emerald-950">
                View Packages <ArrowRight size={16} />
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[620px] lg:mt-1">
            <div className="overflow-hidden rounded-[22px] border border-slate-200 bg-white p-2.5 shadow-[0_18px_45px_rgba(15,23,42,0.12)] sm:p-3">
              <div className="relative overflow-hidden rounded-[15px] bg-emerald-50">
                <img src="/images/image_37484281.jpg" alt="Illustration showing an apartment gate accurately pinned on a map" className="h-[205px] w-full object-cover object-[78%_center] sm:h-[285px] lg:h-[330px]" />
                <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-100 bg-white/95 px-3 py-2 text-[10px] font-bold text-slate-800 shadow-md sm:left-4 sm:top-4 sm:text-xs">
                  <BadgeCheck size={15} className="text-emerald-600" /> Gate Pinned: Sunrise Gardens Apartments
                </div>
              </div>
              <p className="px-2 pb-1 pt-3 text-center text-[11px] font-medium text-slate-600 sm:text-xs">No more lost riders • Verified entrance</p>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="bg-slate-50 px-5 py-16 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-11 max-w-2xl text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-emerald-700">What we help with</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">Make your place easier to discover</h2>
            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
              Practical location and visibility support for the places people need to reach.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <div className="grid h-48 place-items-center bg-emerald-50 p-6">
                <div className="relative flex h-32 w-full max-w-sm items-center justify-center overflow-hidden rounded-2xl border border-emerald-100 bg-white">
                  <div className="absolute inset-0 opacity-60" style={{ backgroundImage: "linear-gradient(30deg, transparent 46%, #d1fae5 47%, #d1fae5 50%, transparent 51%), linear-gradient(120deg, transparent 46%, #d1fae5 47%, #d1fae5 50%, transparent 51%)", backgroundSize: "54px 54px" }} />
                  <div className="relative flex items-center gap-3 rounded-2xl border border-slate-100 bg-white px-5 py-3 shadow-lg">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-600 text-white"><Building2 size={23} /></span>
                    <span><span className="block text-sm font-extrabold text-slate-900">Apartment entrance</span><span className="block text-xs text-slate-500">Help visitors reach the right gate</span></span>
                  </div>
                  <MapPin className="absolute right-8 top-5 text-emerald-600" size={25} />
                </div>
              </div>
              <div className="p-7 sm:p-8">
                <p className="text-xs font-extrabold uppercase tracking-widest text-emerald-700">For property managers</p>
                <h3 className="mt-2 text-xl font-extrabold text-slate-950">Apartments & residential estates</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">Help tenants, guests, taxis and delivery riders identify the correct entrance instead of getting stranded at the wrong junction.</p>
                <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
                  {["Main gate and entrance pin support", "Access roads and nearby junctions", "Clearer directions for deliveries and visitors"].map((item) => <li key={item} className="flex gap-2"><Check size={17} className="mt-0.5 shrink-0 text-emerald-600" />{item}</li>)}
                </ul>
                <button onClick={() => goToBooking(packages[0].name)} className="mt-7 inline-flex items-center gap-2 text-sm font-extrabold text-emerald-700 hover:text-emerald-800">Enquire about apartment pinning <ArrowRight size={17} /></button>
              </div>
            </article>

            <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <div className="grid h-48 place-items-center bg-sky-50 p-6">
                <div className="relative flex h-32 w-full max-w-sm items-center justify-center overflow-hidden rounded-2xl border border-sky-100 bg-white">
                  <div className="absolute inset-0 opacity-60" style={{ backgroundImage: "linear-gradient(30deg, transparent 46%, #dbeafe 47%, #dbeafe 50%, transparent 51%), linear-gradient(120deg, transparent 46%, #dbeafe 47%, #dbeafe 50%, transparent 51%)", backgroundSize: "54px 54px" }} />
                  <div className="relative flex items-center gap-3 rounded-2xl border border-slate-100 bg-white px-5 py-3 shadow-lg">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-900 text-white"><Store size={23} /></span>
                    <span><span className="block text-sm font-extrabold text-slate-900">Local business</span><span className="block text-xs text-slate-500">Be easier for customers to find</span></span>
                  </div>
                  <MapPin className="absolute right-8 top-5 text-sky-600" size={25} />
                </div>
              </div>
              <div className="p-7 sm:p-8">
                <p className="text-xs font-extrabold uppercase tracking-widest text-sky-700">For business owners</p>
                <h3 className="mt-2 text-xl font-extrabold text-slate-950">Businesses, offices & services</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">Give nearby customers useful information so they can discover your business, view directions and contact you more easily.</p>
                <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
                  {["Google Business Profile setup support", "Business details and category guidance", "Contact, opening hours and location information"].map((item) => <li key={item} className="flex gap-2"><Check size={17} className="mt-0.5 shrink-0 text-emerald-600" />{item}</li>)}
                </ul>
                <button onClick={() => goToBooking(packages[1].name)} className="mt-7 inline-flex items-center gap-2 text-sm font-extrabold text-emerald-700 hover:text-emerald-800">Enquire about business visibility <ArrowRight size={17} /></button>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section id="map-check" className="bg-white px-5 py-16 sm:py-20 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-9 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/50 sm:p-9 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:p-12">
          <div>
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700"><Search size={23} /></span>
            <p className="mt-5 text-xs font-extrabold uppercase tracking-[0.18em] text-emerald-700">Free Google Maps search</p>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">Can people find your place?</h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">Search for your apartment, estate or business. If the place is difficult to find or the entrance pin is inaccurate, we can help you with the next steps.</p>
          </div>
          <div>
            <form onSubmit={searchGoogleMaps} className="grid gap-4 sm:grid-cols-2">
              <label className="block text-xs font-bold text-slate-700 sm:col-span-2">
                Apartment, estate or business name
                <input required value={mapPlaceName} onChange={(event) => setMapPlaceName(event.target.value)} placeholder="e.g. Greenview Apartments" className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm font-normal text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-50" />
              </label>
              <label className="block text-xs font-bold text-slate-700 sm:col-span-2">
                Area or town
                <input required value={mapArea} onChange={(event) => setMapArea(event.target.value)} placeholder="e.g. Ruiru, Kiambu" className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm font-normal text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-50" />
              </label>
              <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-900 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-slate-800 sm:col-span-2">
                <Search size={17} /> Search on Google Maps <ArrowUpRight size={17} />
              </button>
            </form>
            <div className="mt-4 flex flex-col gap-3 rounded-2xl bg-emerald-50 p-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs leading-5 text-slate-700">Can't find the right place, or is the entrance pin incorrect?</p>
              <button onClick={requestLocationMapping} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-emerald-600 px-4 py-3 text-xs font-extrabold text-white transition hover:bg-emerald-700"><MessageCircle size={16} /> Request help</button>
            </div>
            <p className="mt-3 text-[10px] leading-5 text-slate-400">This opens Google Maps search. It does not automatically confirm whether a listing exists.</p>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="bg-slate-950 px-5 py-16 text-white sm:py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-emerald-400">Simple from start to finish</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Getting started is easy</h2>
            <p className="mt-4 text-sm leading-7 text-slate-300">You don't need to figure everything out on your own. We'll guide you through the process.</p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {steps.map((step) => {
              const StepIcon = step.icon;
              return (
                <article key={step.number} className="relative rounded-3xl border border-white/10 bg-white/[0.05] p-7">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-extrabold tracking-widest text-emerald-400">{step.number}</span>
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-400/10 text-emerald-300"><StepIcon size={23} /></span>
                  </div>
                  <h3 className="mt-7 text-lg font-extrabold">{step.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-300">{step.description}</p>
                </article>
              );
            })}
          </div>
          <div className="mt-9 text-center">
            <button onClick={() => goToBooking()} className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-7 py-4 text-sm font-extrabold text-white transition hover:bg-emerald-400">Let's get started <ArrowRight size={18} /></button>
          </div>
        </div>
      </section>

      <section id="pricing" className="bg-slate-50 px-5 py-16 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-emerald-700">Straightforward pricing</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">Choose the support you need</h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">Clear packages to help your property or business become easier to find.</p>
          </div>
          <div className="grid items-stretch gap-6 lg:grid-cols-3">
            {packages.map((item) => {
              const PackageIcon = item.icon;
              return (
                <article key={item.name} className={"relative flex flex-col rounded-3xl border bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl " + (item.popular ? "border-emerald-500 ring-2 ring-emerald-500/15" : "border-slate-200")}>
                  {item.popular && <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-emerald-600 px-4 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-white">Most popular</span>}
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700"><PackageIcon size={23} /></span>
                  <h3 className="mt-5 text-lg font-extrabold text-slate-950">{item.name}</h3>
                  <p className="mt-2 min-h-[48px] text-sm leading-6 text-slate-600">{item.description}</p>
                  <p className="mt-6 text-3xl font-extrabold tracking-tight text-slate-950">{item.price}</p>
                  <p className="mt-1 text-xs font-semibold text-slate-500">{item.period}</p>
                  <div className="my-6 h-px bg-slate-100" />
                  <ul className="flex-1 space-y-3">
                    {item.features.map((feature) => <li key={feature} className="flex gap-2.5 text-sm leading-6 text-slate-700"><Check size={17} className="mt-0.5 shrink-0 text-emerald-600" />{feature}</li>)}
                  </ul>
                  <button onClick={() => goToBooking(item.name)} className={"mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-extrabold transition " + (item.popular ? "bg-emerald-600 text-white hover:bg-emerald-700" : "border border-slate-200 bg-white text-slate-900 hover:border-emerald-500 hover:text-emerald-700")}>
                    Choose this package <ArrowRight size={17} />
                  </button>
                </article>
              );
            })}
          </div>
          <p className="mt-7 text-center text-xs leading-6 text-slate-500">Not sure which package is right? Send us a message and we'll help you choose.</p>
        </div>
      </section>

      <section id="contact" className="bg-white px-5 py-16 sm:py-20 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-emerald-700">Let's talk about your location</p>
            <h2 className="mt-3 max-w-lg text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">Ready to help people find you?</h2>
            <p className="mt-4 max-w-lg text-sm leading-7 text-slate-600">Tell us a little about your apartment, estate or business. We'll get back to you on WhatsApp and explain the best next step.</p>
            <div className="mt-7 space-y-4">
              <div className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700"><MessageCircle size={19} /></span><span><span className="block text-xs font-bold text-slate-900">WhatsApp enquiries</span><span className="text-xs text-slate-500">Quick, direct assistance</span></span></div>
              <div className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700"><Clock3 size={19} /></span><span><span className="block text-xs font-bold text-slate-900">Friendly guidance</span><span className="text-xs text-slate-500">We'll explain the process before you proceed</span></span></div>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-xl shadow-slate-200/50 sm:p-8">
            <div className="mb-6">
              <h3 className="text-xl font-extrabold text-slate-950">Request a call or WhatsApp follow-up</h3>
              <p className="mt-1 text-xs leading-6 text-slate-500">Fill in the details below. Your message will open in WhatsApp for you to send.</p>
            </div>
            <form onSubmit={submitBooking} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-xs font-bold text-slate-700">Your name
                  <input required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Enter your name" className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm font-normal outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-50" />
                </label>
                <label className="block text-xs font-bold text-slate-700">Phone number
                  <input required type="tel" value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} placeholder="e.g. 0712 345 678" className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm font-normal outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-50" />
                </label>
              </div>
              <label className="block text-xs font-bold text-slate-700">Apartment, estate or business name
                <input required value={form.place} onChange={(event) => setForm({ ...form, place: event.target.value })} placeholder="Enter the place name" className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm font-normal outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-50" />
              </label>
              <label className="block text-xs font-bold text-slate-700">Area or town
                <input required value={form.area} onChange={(event) => setForm({ ...form, area: event.target.value })} placeholder="e.g. Ruiru, Nairobi" className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm font-normal outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-50" />
              </label>
              <label className="block text-xs font-bold text-slate-700">Service you're interested in
                <span className="relative mt-2 block">
                  <select value={selectedPackage} onChange={(event) => setSelectedPackage(event.target.value)} className="w-full appearance-none rounded-xl border border-slate-200 bg-white px-4 py-3.5 pr-10 text-sm font-normal outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-50">
                    {packages.map((item) => <option key={item.name} value={item.name}>{item.name}</option>)}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" size={17} />
                </span>
              </label>
              <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 py-4 text-sm font-extrabold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-700"><MessageCircle size={18} /> Continue to WhatsApp <ArrowUpRight size={17} /></button>
              <p className="text-center text-[10px] leading-5 text-slate-400">No payment is made through this form. It simply prepares your enquiry in WhatsApp.</p>
            </form>
          </div>
        </div>
      </section>

      <section id="faq" className="bg-slate-50 px-5 py-16 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <div className="mb-10 text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-emerald-700">A few helpful answers</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">Frequently asked questions</h2>
          </div>
          <div className="divide-y divide-slate-200 rounded-3xl border border-slate-200 bg-white px-5 sm:px-7">
            {faqs.map((faq, index) => (
              <div key={faq.question}>
                <button onClick={() => setOpenFaq(openFaq === index ? null : index)} className="flex w-full items-center justify-between gap-5 py-5 text-left text-sm font-extrabold text-slate-900 sm:text-base" aria-expanded={openFaq === index}>
                  {faq.question}
                  <ChevronDown className={"shrink-0 text-emerald-700 transition " + (openFaq === index ? "rotate-180" : "")} size={19} />
                </button>
                {openFaq === index && <p className="max-w-2xl pb-5 pr-6 text-sm leading-7 text-slate-600">{faq.answer}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-emerald-700 px-5 py-12 text-white sm:py-14">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-emerald-100">Your place deserves to be found</p>
            <h2 className="mt-2 max-w-2xl text-2xl font-extrabold tracking-tight sm:text-3xl">Let's make finding you easier.</h2>
            <p className="mt-2 text-sm text-emerald-100">Talk to Pin Mtaani about your location today.</p>
          </div>
          <a href={whatsappLink("Hello Pin Mtaani! I would like to enquire about your services.")} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-4 text-sm font-extrabold text-emerald-800 transition hover:bg-emerald-50"><MessageCircle size={18} /> Chat with us <ArrowUpRight size={17} /></a>
        </div>
      </section>

      <footer className="bg-slate-950 px-5 py-10 text-white lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-7 sm:flex-row sm:items-center">
          <a href="#home" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600"><MapPin size={22} /></span>
            <span><span className="block text-base font-extrabold">Pin Mtaani</span><span className="block text-[10px] text-slate-400">Be easy to find.</span></span>
          </a>
          <div className="flex flex-wrap gap-x-6 gap-y-3 text-xs font-semibold text-slate-300">
            <a href="#services" className="hover:text-emerald-300">Services</a>
            <a href="#pricing" className="hover:text-emerald-300">Pricing</a>
            <a href="#faq" className="hover:text-emerald-300">FAQs</a>
            <a href="tel:0715024923" className="hover:text-emerald-300">0715 024 923</a>
          </div>
        </div>
        <div className="mx-auto mt-8 max-w-7xl border-t border-white/10 pt-5 text-center text-[10px] text-slate-500">
          © {new Date().getFullYear()} Pin Mtaani. All rights reserved.
        </div>
      </footer>

      <a
        href={whatsappLink("Hello Pin Mtaani! I would like to enquire about your location mapping services.")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Pin Mtaani on WhatsApp"
        className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#16a34a] text-white shadow-2xl shadow-emerald-900/30 transition hover:scale-105 hover:bg-green-600"
      >
        <MessageCircle size={26} />
      </a>
    </main>
  );
}
