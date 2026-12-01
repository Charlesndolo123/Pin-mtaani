
"use client";

import { useState } from "react";
import {
  MapPin,
  MapPinned,
  Building2,
  BriefcaseBusiness,
  TrendingUp,
  Check,
  ArrowRight,
  Menu,
  X,
  MessageCircle,
  Phone,
  ShieldCheck,
  Clock,
  ChevronDown,
  Navigation,
} from "lucide-react";

const WHATSAPP = "254715024923";

const packages = [
  {
    id: "apartment",
    name: "Apartment & Estate Pin",
    price: "KES 2,500",
    frequency: "One-Off",
    icon: MapPinned,
    description: "Make your apartment entrance easy to find.",
    features: [
      "Exact main gate / entrance pin placement",
      "Access road and junction mapping",
      "Clear exterior and gate photos uploaded",
      "Ideal for apartments, courts and gated estates",
    ],
  },
  {
    id: "business",
    name: "Business & Office Boost",
    price: "KES 4,500",
    frequency: "One-Off",
    icon: Building2,
    description: "Give your business a stronger presence on Google.",
    popular: true,
    features: [
      "Google Business Profile setup and verification support",
      "Business category, hours and service optimization",
      "Direct Call and WhatsApp integration",
      "Ideal for offices, clinics, pharmacies and salons",
    ],
  },
  {
    id: "monthly",
    name: "Monthly Visibility Care",
    price: "KES 3,000",
    frequency: "Per month",
    icon: TrendingUp,
    description: "Keep your online business presence updated.",
    features: [
      "Weekly photo and offer updates",
      "Customer review management and professional replies",
      "Local search ranking monitoring",
      "Google Maps accuracy monitoring",
    ],
  },
];

const faqs = [
  {
    question: "Can residential apartments have a Google Maps pin?",
    answer:
      "Yes. Purely residential apartments can be added as mapped places or landmarks with accurate entrance pins and access roads, helping delivery riders and visitors find the correct gate. Properties with an on-site management or leasing office, or eligible ground-floor shops, may qualify for a full Google Business Profile, subject to Google's guidelines.",
  },
  {
    question: "How long does it take for the pin or profile to go live?",
    answer:
      "Map pin work typically takes 24–72 hours. Full Google Business Profile verification can take approximately 3–7 days, depending on Google's review and verification process. These are estimates, not guaranteed timelines.",
  },
  {
    question: "Do I need a website to appear on Google Maps?",
    answer:
      "No. You do not need a website to appear on Google Maps. However, if you already have a website, we can help connect it to your eligible Google Business Profile.",
  },
  {
    question: "Which areas do you cover?",
    answer:
      "We offer on-site visits across Ruiru, Kamakis, Kahawa Sukari, Thika Road, Kiambu and Nairobi. Remote support is also available across Kenya, depending on the service required.",
  },
];

export default function Home() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState("apartment");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
    setMobileMenu(false);
  };

  const selectPackage = (id: string) => {
    setSelectedPackage(id);
    scrollTo("book");
  };

  const submitBooking = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);

    const name = String(data.get("name") ?? "");
    const phone = String(data.get("phone") ?? "");
    const property = String(data.get("property") ?? "");
    const area = String(data.get("area") ?? "");
    const packageId = String(data.get("package") ?? "");

    const chosenPackage = packages.find(
      (item) => item.id === packageId
    );

    const message = [
      "HABARI PIN MTAANI!",
      "",
      "I would like to book your Google Maps pinning service.",
      "",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Apartment / Business: ${property}`,
      `Estate / Area: ${area}`,
      `Selected Package: ${chosenPackage?.name ?? packageId}`,
      `Price: ${chosenPackage?.price ?? "To be confirmed"}`,
      "",
      "Please guide me through the next steps.",
    ].join("\n");

    const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <main>
      {/* NAVIGATION */}
      <header className="site-header">
        <div className="container nav-container">
          <a href="#" className="brand">
            <span className="brand-icon">
              <MapPin size={27} fill="currentColor" />
            </span>
            <span className="brand-text">
              <strong>Pin Mtaani</strong>
              <small>pinmtaani.co.ke</small>
            </span>
          </a>

          <nav className={`desktop-nav ${mobileMenu ? "mobile-open" : ""}`}>
            <a href="#services" onClick={() => setMobileMenu(false)}>Services</a>
            <a href="#proof" onClick={() => setMobileMenu(false)}>Proof</a>
            <a href="#how-it-works" onClick={() => setMobileMenu(false)}>How It Works</a>
            <a href="#faq" onClick={() => setMobileMenu(false)}>FAQ</a>
          </nav>

          <div className="nav-actions">
            <button
              className="button button-primary nav-book"
              onClick={() => scrollTo("book")}
            >
              Book Pin <ArrowRight size={16} />
            </button>

            <button
              className="menu-toggle"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenu}
              onClick={() => setMobileMenu(!mobileMenu)}
            >
              {mobileMenu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-content">
            <div className="location-badge">
              <MapPin size={15} />
              Serving Ruiru, Nairobi & Kiambu
            </div>

            <h1>
              Get Your Apartment or Business on{" "}
              <span>Google Maps</span>
            </h1>

            <p className="hero-description">
              Accurate gate pinning & local SEO so delivery riders,
              taxis, and clients find your exact doorstep without
              getting lost.
            </p>

            <div className="hero-buttons">
              <a
                href="https://wa.me/254715024923?text=Habari%20Pin%20Mtaani!%20I%20would%20like%20to%20get%20my%20apartment%20or%20business%20pinned%20on%20Google%20Maps."
                target="_blank"
                rel="noopener noreferrer"
                className="button button-primary"
              >
                <MessageCircle size={19} />
                Book via WhatsApp
              </a>

              <button
                onClick={() => scrollTo("services")}
                className="button button-outline"
              >
                View Packages <ArrowRight size={17} />
              </button>
            </div>

            <div className="hero-trust">
              <span><Check size={15} /> Accurate locations</span>
              <span><Check size={15} /> Easy navigation</span>
              <span><Check size={15} /> Local expertise</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="image-card">
              <img
                src="/images/before-after-pin.png"
                alt="Before and after comparison showing how Pin Mtaani helps riders find the correct apartment gate."
              />
              <div className="image-caption">
                <MapPin size={21} />
                <div>
                  <strong>No more lost riders</strong>
                  <span>Verified entrance & access roads mapped.</span>
                </div>
                <ShieldCheck size={25} />
              </div>
            </div>
            <div className="floating-label">
              <span className="floating-icon"><Check size={18} /></span>
              Accurate entrance pinning
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="trust-strip">
        <div className="container trust-grid">
          <div><MapPinned /><span>Accurate Gate Pins</span></div>
          <div><Navigation /><span>Access Road Mapping</span></div>
          <div><Building2 /><span>Business Visibility</span></div>
          <div><ShieldCheck /><span>Professional Support</span></div>
        </div>
      </section>

      {/* PROOF */}
      <section className="section proof-section" id="proof">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">WHY PIN MTAANI?</span>
            <h2>Make it easier for people to find you.</h2>
            <p>
              The right location makes every visit, delivery and
              customer journey easier.
            </p>
          </div>

          <div className="proof-grid">
            <article className="proof-card">
              <div className="proof-image">
                <img
                  src="/images/before-after-pin.png"
                  alt="Apartment entrance before and after accurate Google Maps pinning."
                />
              </div>
              <div className="proof-body">
                <span className="proof-number">01 / RESIDENTIAL</span>
                <h3>Apartments, Gates & Residential Estates</h3>
                <p>
                  Stop wrong-junction delays and help visitors,
                  tenants and delivery riders reach the correct entrance.
                </p>
                <ul className="check-list">
                  <li><Check /> Accurate apartment gate locations</li>
                  <li><Check /> Easier Uber and Bolt navigation</li>
                  <li><Check /> Better Glovo and delivery access</li>
                  <li><Check /> Clear access roads and landmarks</li>
                </ul>
              </div>
            </article>

            <article className="proof-card">
              <div className="proof-image">
                <img
                  src="/images/business-profile-demo.png"
                  alt="Demonstration of a Google Maps business profile for Mtaa Care Pharmacy and Clinic."
                />
              </div>
              <div className="proof-body">
                <span className="proof-number">02 / BUSINESS</span>
                <h3>Local Businesses, Clinics & Offices</h3>
                <p>
                  Help customers discover your business through
                  Google Search and Google Maps.
                </p>
                <ul className="check-list">
                  <li><Check /> Direct Call buttons</li>
                  <li><Check /> Google Maps Directions</li>
                  <li><Check /> WhatsApp click-to-chat</li>
                  <li><Check /> Business information optimization</li>
                </ul>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section services-section" id="services">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">OUR SERVICES</span>
            <h2>Simple packages. Better visibility.</h2>
            <p>
              Choose the service that matches your apartment,
              estate or business needs.
            </p>
          </div>

          <div className="pricing-grid">
            {packages.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.id}
                  className={`pricing-card ${item.popular ? "popular-card" : ""}`}
                >
                  {item.popular && (
                    <div className="popular-badge">MOST POPULAR</div>
                  )}

                  <div className="package-icon"><Icon size={26} /></div>

                  <h3>{item.name}</h3>
                  <p className="package-description">{item.description}</p>

                  <div className="price">
                    {item.price}
                    <span>{item.frequency}</span>
                  </div>

                  <div className="package-divider" />

                  <ul className="check-list package-features">
                    {item.features.map((feature) => (
                      <li key={feature}><Check /> {feature}</li>
                    ))}
                  </ul>

                  <button
                    className={`button ${item.popular ? "button-primary" : "button-outline"} package-button`}
                    onClick={() => selectPackage(item.id)}
                  >
                    Get Started <ArrowRight size={17} />
                  </button>
                </article>
              );
            })}
          </div>
          <p className="pricing-note">
            All prices are in Kenyan Shillings (KES). Confirm service
            eligibility and details before payment.
          </p>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section process-section" id="how-it-works">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">HOW IT WORKS</span>
            <h2>Get pinned in three simple steps.</h2>
            <p>We make getting your location on the map straightforward.</p>
          </div>

          <div className="process-grid">
            <article className="process-card">
              <div className="step-number">01</div>
              <div className="process-icon"><MessageCircle /></div>
              <h3>Share Your Location</h3>
              <p>
                Send your current location pin and your property
                or business name through WhatsApp.
              </p>
            </article>

            <article className="process-card">
              <div className="step-number">02</div>
              <div className="process-icon"><MapPinned /></div>
              <h3>Verification & Mapping</h3>
              <p>
                We identify the correct entrance, map access routes
                and prepare clear gate or signage photos.
              </p>
            </article>

            <article className="process-card">
              <div className="step-number">03</div>
              <div className="process-icon"><Navigation /></div>
              <h3>Go Live & Get Found</h3>
              <p>
                Once published and available, visitors, clients
                and delivery riders can navigate to your location.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* BOOKING FORM */}
      <section className="section booking-section" id="book">
        <div className="container booking-grid">
          <div className="booking-content">
            <span className="eyebrow">LET'S GET YOU PINNED</span>
            <h2>Your location deserves to be found.</h2>
            <p>
              Tell us about your apartment or business. Submit
              your booking and our team will continue the conversation
              with you on WhatsApp.
            </p>

            <div className="booking-benefit">
              <span><Check /></span>
              <div>
                <strong>Simple booking process</strong>
                <p>Share your details in just a few steps.</p>
              </div>
            </div>

            <div className="booking-benefit">
              <span><ShieldCheck /></span>
              <div>
                <strong>Clear service information</strong>
                <p>Confirm the service and payment before proceeding.</p>
              </div>
            </div>

            <div className="booking-benefit">
              <span><Clock /></span>
              <div>
                <strong>Personal assistance</strong>
                <p>Speak directly with our team.</p>
              </div>
            </div>
          </div>

          <div className="booking-card">
            <div className="form-heading">
              <h3>Book Your Pin</h3>
              <p>Fill in your details to get started.</p>
            </div>

            <form onSubmit={submitBooking}>
              <label htmlFor="name">Your Name</label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Enter your full name"
                required
              />

              <label htmlFor="phone">Phone Number</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="07XX XXX XXX"
                pattern="[0-9+ ()-]{9,16}"
                required
              />

              <label htmlFor="property">Apartment or Business Name</label>
              <input
                id="property"
                name="property"
                type="text"
                placeholder="Enter property or business name"
                required
              />

              <label htmlFor="area">Estate / Area</label>
              <input
                id="area"
                name="area"
                type="text"
                placeholder="e.g. Ruiru, Kamakis, Kiambu"
                required
              />

              <label htmlFor="package">Select Package</label>
              <div className="select-wrapper">
                <select
                  id="package"
                  name="package"
                  value={selectedPackage}
                  onChange={(event) => setSelectedPackage(event.target.value)}
                  required
                >
                  {packages.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name} ({item.price}{item.id === "monthly" ? "/mo" : ""})
                    </option>
                  ))}
                </select>
                <ChevronDown size={18} />
              </div>

              <button type="submit" className="button button-primary submit-button">
                <MessageCircle size={19} />
                Send Booking on WhatsApp
              </button>

              <p className="payment-note">
                <ShieldCheck size={15} />
                Pay conveniently via M-PESA upon confirmation.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section faq-section" id="faq">
        <div className="container faq-container">
          <div className="section-heading">
            <span className="eyebrow">GOT QUESTIONS?</span>
            <h2>Frequently asked questions.</h2>
            <p>Everything you need to know before booking.</p>
          </div>

          <div className="faq-list">
            {faqs.map((faq, index) => (
              <article className="faq-item" key={faq.question}>
                <button
                  className="faq-question"
                  aria-expanded={openFaq === index}
                  onClick={() =>
                    setOpenFaq(openFaq === index ? null : index)
                  }
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={openFaq === index ? "faq-chevron active" : "faq-chevron"}
                    size={21}
                  />
                </button>

                {openFaq === index && (
                  <div className="faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="final-cta">
        <div className="container final-cta-content">
          <div>
            <span className="eyebrow">YOUR LOCATION. YOUR VISIBILITY.</span>
            <h2>Stop sending directions. Start sharing your pin.</h2>
            <p>Let people find the right entrance the first time.</p>
          </div>
          <a
            href="https://wa.me/254715024923?text=Habari%20Pin%20Mtaani!%20I%20want%20to%20get%20started."
            target="_blank"
            rel="noopener noreferrer"
            className="button button-white"
          >
            Talk to Us <ArrowRight size={18} />
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <a href="#" className="brand footer-logo">
              <span className="brand-icon">
                <MapPin size={26} fill="currentColor" />
              </span>
              <span className="brand-text">
                <strong>Pin Mtaani</strong>
                <small>pinmtaani.co.ke</small>
              </span>
            </a>
            <p>
              Professional Google Maps pinning and Local SEO services
              helping people and businesses get found across Kenya.
            </p>
          </div>

          <div className="footer-column">
            <h4>Quick Links</h4>
            <a href="#services">Our Services</a>
            <a href="#proof">Our Work</a>
            <a href="#how-it-works">How It Works</a>
            <a href="#faq">FAQs</a>
          </div>

          <div className="footer-column">
            <h4>Coverage Areas</h4>
            <span>Ruiru</span>
            <span>Kiambu</span>
            <span>Nairobi</span>
            <span>Across Kenya</span>
          </div>

          <div className="footer-column">
            <h4>Contact Us</h4>
            <a href="tel:+254715024923">
              <Phone size={16} /> 0715 024 923
            </a>
            <a
              href="https://wa.me/254715024923"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={16} /> WhatsApp Us
            </a>
          </div>
        </div>

        <div className="container footer-bottom">
          <p>© {new Date().getFullYear()} Pin Mtaani. All rights reserved.</p>
          <span>Made for better connections across Kenya.</span>
        </div>
      </footer>

      {/* FLOATING WHATSAPP */}
      <a
        href="https://wa.me/254715024923?text=Habari%20Pin%20Mtaani!%20I%20need%20help%20with%20Google%20Maps%20pinning."
        target="_blank"
        rel="noopener noreferrer"
        className="floating-whatsapp"
        aria-label="Contact Pin Mtaani on WhatsApp"
      >
        <MessageCircle size={27} />
      </a>
    </main>
  );
}
