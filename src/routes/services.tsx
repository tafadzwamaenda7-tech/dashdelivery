import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import {
  SiteChrome,
  SolidIcon,
  SOLID_ICON_PATHS,
  StarIcon,
  WHATSAPP_LINK,
  WaIcon,
  ChevronRightIcon,
  waLink,
} from "@/components/site-chrome";
import { pageSeo, SITE_TITLE } from "@/lib/seo";

const HERO_IMAGE = "/imagee.jpg";
const HERO_IMAGE_ALT = "Victoria Falls Delivery Service";

export const Route = createFileRoute("/services")({
  head: () => ({
    ...pageSeo({
      path: "/services",
      title: SITE_TITLE,
      ogTitle: "Services | Dash Delivery ZW",
      description:
        "Grocery delivery, airport transfers, bill and payment runs, document delivery, pharmacy runs and custom errands across Victoria Falls.",
      ogDescription:
        "Fast, reliable personal delivery for residents, visitors and businesses in Victoria Falls.",
      image: { src: HERO_IMAGE, alt: HERO_IMAGE_ALT, width: 600, height: 611 },
    }),
  }),
  component: ServicesPage,
});

const OFFERS = [
  {
    image: "/images/services/grocery-delivery.jpg",
    imageAlt: "Fresh produce arranged in a grocery store",
    title: "Grocery Delivery",
    description: "Fresh groceries delivered to your door",
  },
  {
    image: "/images/services/airport-transfers.jpg",
    imageAlt: "Airplane wing above the clouds during a flight",
    title: "Airport & Pick-Up",
    description: "Reliable airport transfers and luggage",
  },
  {
    image: "/images/services/bill-errand-runs.jpg",
    imageAlt: "Bills and payment documents arranged with a calculator",
    title: "Bill & Payment Runs",
    description: "Handle bills and payments efficiently",
  },
  {
    image: "/images/services/document-package-delivery.jpg",
    imageAlt: "Packages organized in a delivery warehouse",
    title: "Document Delivery",
    description: "Secure document and package delivery",
  },
  {
    image: "/images/services/pharmacy-medical-runs.jpg",
    imageAlt: "Packaged medicines ready for pharmacy delivery",
    title: "Pharmacy & Medical",
    description: "Urgent medicine and health essentials",
  },
];

const PRICING = [
  {
    icon: "🛒",
    title: "Grocery Delivery",
    description: "Shop and deliver groceries directly to your home.",
    price: "$3",
    features: ["Personal shopping", "Fresh produce", "Same-day delivery"],
  },
  {
    icon: "✈️",
    title: "Airport & Pick-Up / Drop-Off",
    description: "Pick up and drop off visitors, luggage, or personal items.",
    price: "$15",
    features: ["Airport transfers", "Luggage handling", "Meet & greet"],
  },
  {
    icon: "🏦",
    title: "Bill & Payment Runs",
    description: "Handle utility payments, bank errands, and other essential tasks.",
    price: "$4",
    features: ["Utility payments", "Bank deposits", "Document submission"],
  },
  {
    icon: "📦",
    title: "Document Delivery",
    description: "Fast and secure delivery of important documents or packages.",
    price: "$4",
    features: ["Confidential handling", "Express delivery", "Tracking available"],
  },
  {
    icon: "💊",
    title: "Pharmacy & Medical Runs",
    description: "Pick up medicines and health essentials promptly.",
    price: "$5",
    features: ["Urgent pickup", "Prescription delivery", "Medical supplies"],
  },
];

const WORKFLOW = [
  { title: "Submit Request", description: "Message us on WhatsApp with your delivery needs." },
  {
    title: "Receive Quote & Confirm Time",
    description: "We provide exact pricing and schedule your delivery.",
  },
  {
    title: "Task Handled Personally",
    description: "Our team handles your items with professional care.",
  },
  {
    title: "Completion & Optional Feedback",
    description: "Delivery confirmed with your satisfaction guaranteed.",
  },
];

const EXAMPLES = [
  {
    image: "/images/services/grocery-delivery.jpg",
    imageAlt: "Customer shopping for groceries at a local store",
    title: "Weekly Groceries",
    description: "Fresh produce and essentials delivered to local families",
  },
  {
    image: "/images/services/airport-transfers.jpg",
    imageAlt: "Traveller with luggage arriving at an airport terminal",
    title: "Airport Transfers",
    description: "Seamless pickup and drop-off for visitors",
  },
  {
    image: "/images/services/document-package-delivery.jpg",
    imageAlt: "Professional handling business documents and packages",
    title: "Business Documents",
    description: "Important papers delivered securely and on time",
  },
];

const BUNDLES = [
  {
    image: "/images/bundles/weekly-local-package.jpg",
    imageAlt: "A grocery bag with fruit and household staples delivered at a home",
    title: "Weekly Local Package",
    description: "Grocery + pharmacy + errands",
    price: "$25/week",
  },
  {
    image: "/images/bundles/tourist-essentials.jpg",
    imageAlt: "Suitcases in a hotel room, ready for a visitor's stay",
    title: "Tourist Essentials",
    description: "Pre-arrival package setup",
    price: "$50 one-time",
  },
  {
    image: "/images/bundles/business-bulk.jpg",
    imageAlt: "Courier staff organizing parcels and paperwork in a dispatch workspace",
    title: "Business Bulk",
    description: "Corporate delivery solutions",
    price: "$200/month",
  },
];

const scrollToOffers = () => {
  document.getElementById("services-offered")?.scrollIntoView({ behavior: "smooth" });
};

function HeroDecoration() {
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 300" fill="none">
      <defs>
        <linearGradient id="waterfall" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: "rgb(26, 60, 47)", stopOpacity: 0.05 }} />
          <stop offset="50%" style={{ stopColor: "rgb(212, 175, 55)", stopOpacity: 0.1 }} />
          <stop offset="100%" style={{ stopColor: "rgb(26, 60, 47)", stopOpacity: 0.05 }} />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#waterfall)" />
      <path
        d="M50 150 Q200 100 350 150"
        stroke="#d4af37"
        strokeWidth="3"
        fill="none"
        opacity="0.3"
        strokeDasharray="10,5"
      >
        <animate
          attributeName="stroke-dashoffset"
          from="0"
          to="-15"
          dur="2s"
          repeatCount="indefinite"
        />
      </path>
      <g>
        <rect x="45" y="135" width="20" height="15" rx="2" fill="#d4af37" opacity="0.8">
          <animateMotion dur="4s" repeatCount="indefinite">
            <mpath href="#deliveryPath" />
          </animateMotion>
        </rect>
        <path id="deliveryPath" d="M50 150 Q200 100 350 150" stroke="none" fill="none" />
      </g>
      <g transform="translate(200, 120)">
        <circle cx="0" cy="0" r="25" fill="#1a3c2f" opacity="0.1" />
        <path
          d="M-10 5 L10 5 M-8 0 L8 0 M-5 -5 L5 -5"
          stroke="#1a3c2f"
          strokeWidth="2"
          opacity="0.6"
        />
        <circle cx="-8" cy="8" r="3" fill="#1a3c2f" opacity="0.6" />
        <circle cx="8" cy="8" r="3" fill="#1a3c2f" opacity="0.6" />
      </g>
      <g transform="translate(80, 80)">
        <circle cx="0" cy="0" r="15" fill="#d4af37" opacity="0.2" />
        <text x="0" y="5" textAnchor="middle" fontSize="20">
          🛒
        </text>
      </g>
      <g transform="translate(200, 60)">
        <circle cx="0" cy="0" r="15" fill="#d4af37" opacity="0.2" />
        <text x="0" y="5" textAnchor="middle" fontSize="20">
          📦
        </text>
      </g>
      <g transform="translate(320, 80)">
        <circle cx="0" cy="0" r="15" fill="#d4af37" opacity="0.2" />
        <text x="0" y="5" textAnchor="middle" fontSize="20">
          🏠
        </text>
      </g>
    </svg>
  );
}

function Hero() {
  // `scroll-animate` and `visible` are inert hooks kept so the DOM reads like the production markup.
  // `HERO_IMAGE_ALT` is not shared with the other pages because dashdelivery.co.zw labels each hero
  // its own way — do not unify the three strings.
  return (
    <section
      id="hero-section"
      className="relative min-h-screen flex items-center overflow-hidden scroll-animate visible"
    >
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/40"></div>
        <img src={HERO_IMAGE} alt={HERO_IMAGE_ALT} className="w-full h-full object-cover" />
      </div>
      <div className="w-full lg:w-1/2 relative z-10">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-12 h-px bg-[#d4af37]"></span>
              <span className="text-[#d4af37] font-bold uppercase tracking-widest text-sm">
                Professional Services
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Our Delivery &amp; <span className="text-[#d4af37]">Errand Services</span> in Victoria
              Falls
            </h1>
            <p className="text-lg md:text-xl text-white/95 mb-8 leading-relaxed">
              Fast, reliable personal delivery for residents, visitors, and businesses. From
              groceries to documents and urgent errands — all handled personally by Dash Delivery.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] hover:bg-[#128C7E] text-white px-8 py-4 rounded-full font-bold transition-all transform hover:scale-105 active:scale-95 shadow-xl inline-flex items-center justify-center gap-3"
              >
                <WaIcon size={20} variant="alt" />
                Request a Service
              </a>
              <button
                type="button"
                onClick={scrollToOffers}
                className="border-2 border-white text-white hover:bg-white hover:text-[#1a3c2f] px-8 py-4 rounded-full font-bold transition-all transform hover:scale-105 active:scale-95 inline-flex items-center justify-center gap-3"
              >
                <ChevronRightIcon size={20} />
                See All Services
              </button>
            </div>
            <div className="flex items-center gap-8 text-sm text-white/80">
              <div className="flex items-center gap-2">
                <SolidIcon d={SOLID_ICON_PATHS.star} size={16} />
                <span>Personal Service</span>
              </div>
              <div className="flex items-center gap-2">
                <SolidIcon d={SOLID_ICON_PATHS.checkCircle} size={16} />
                <span>Reliable</span>
              </div>
              <div className="flex items-center gap-2">
                <SolidIcon d={SOLID_ICON_PATHS.dollar} size={16} />
                <span>Fair Pricing</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Tailwind v3 never generated a `.z-5` rule, so on the live page this decoration sits at
          z-index:auto; v4 does generate it, giving z-index:5. Both place it above the backdrop
          (z-0) and below the copy (z-10), so the stacking reads the same either way. */}
      <div className="hidden lg:block absolute top-0 right-0 w-1/2 h-full z-5">
        <div className="relative h-full">
          <HeroDecoration />
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 z-20">
        <svg className="w-full h-20" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,60 C300,120 900,0 1200,60 L1200,120 L0,120 Z" fill="#fdfaf3" />
        </svg>
      </div>
    </section>
  );
}

function OfferCard({ offer, className }: { offer: (typeof OFFERS)[number]; className: string }) {
  return (
    <div className={className}>
      <div className="bg-[#fdfaf3] rounded-2xl border border-[#d4af37]/10 hover:shadow-lg transition-all duration-300 hover:scale-105 hover:border-[#d4af37]/30 group cursor-pointer overflow-hidden">
        <div className="aspect-video w-full overflow-hidden">
          <img
            src={offer.image}
            alt={offer.imageAlt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-center"
          />
        </div>
        <div className="p-8">
          <h3 className="text-xl font-bold text-[#1a3c2f] mb-3 text-center">{offer.title}</h3>
          <p className="text-gray-600 text-center mb-4">{offer.description}</p>
          <a
            href={waLink(`Hi Dash Delivery! I need ${offer.title.toLowerCase()}. Can you help me?`)}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white px-4 py-2 rounded-full font-semibold transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-md flex items-center justify-center gap-2 text-sm"
          >
            <WaIcon size={16} />
            Order {offer.title}
          </a>
        </div>
      </div>
    </div>
  );
}

function OfferMarqueeCard({ offer }: { offer: (typeof OFFERS)[number] }) {
  return (
    <div className="flex-shrink-0 w-80 mx-4">
      <div className="bg-[#fdfaf3] rounded-2xl border border-[#d4af37]/10 hover:shadow-lg transition-all duration-300 hover:scale-105 hover:border-[#d4af37]/30 group cursor-pointer overflow-hidden">
        <div className="aspect-video w-full overflow-hidden">
          <img
            src={offer.image}
            alt={offer.imageAlt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-center"
          />
        </div>
        <div className="p-8">
          <h3 className="text-xl font-bold text-[#1a3c2f] mb-3 text-center">{offer.title}</h3>
          <p className="text-gray-600 text-center">{offer.description}</p>
        </div>
      </div>
    </div>
  );
}

const CAROUSEL_TICK_MS = 4000;
const CAROUSEL_SLIDE_MS = 700;

function ServicesOffered() {
  // The mobile track renders OFFERS twice so the slide past the last card lands on a copy
  // of the first one; jumping back from there happens without a transition, which keeps the
  // loop running forward instead of rewinding through every card.
  const [index, setIndex] = useState(0);
  const [animated, setAnimated] = useState(true);

  useEffect(() => {
    const id = setInterval(() => {
      setAnimated(true);
      setIndex((prev) => prev + 1);
    }, CAROUSEL_TICK_MS);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (index !== OFFERS.length) return;
    const timeout = setTimeout(() => {
      setAnimated(false);
      setIndex(0);
    }, CAROUSEL_SLIDE_MS);
    return () => clearTimeout(timeout);
  }, [index]);

  return (
    <section id="services-offered" className="py-20 bg-white overflow-hidden scroll-animate">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#1a3c2f] mb-4">
            Services We <span className="text-[#d4af37]">Offer</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive delivery and errand solutions for all your needs
          </p>
        </div>

        <div className="hidden lg:block">
          <div className="relative">
            <div className="flex animate-scroll-x">
              {OFFERS.map((offer) => (
                <OfferCard key={offer.title} offer={offer} className="flex-shrink-0 w-80 mx-4" />
              ))}
              {OFFERS.map((offer) => (
                <OfferMarqueeCard key={`loop-${offer.title}`} offer={offer} />
              ))}
            </div>
          </div>
        </div>

        <div className="lg:hidden">
          <div className="relative">
            <div className="overflow-hidden">
              <div
                className="flex carousel-transform"
                style={{
                  transform: `translateX(${-index * 100}%)`,
                  transition: animated ? `transform ${CAROUSEL_SLIDE_MS}ms ease-out` : "none",
                }}
              >
                {/* Inlined rather than reusing OfferCard: the live mobile card has no hover-scale
                    or group effects and its button is taller and unsized (py-3, no text-sm), so
                    keeping both variants literal is what preserves the match. */}
                {[...OFFERS, ...OFFERS].map((offer, i) => (
                  <div key={`${offer.title}-${i}`} className="w-full flex-shrink-0 px-4">
                    <div className="bg-[#fdfaf3] rounded-2xl border border-[#d4af37]/10 overflow-hidden">
                      <div className="aspect-video w-full overflow-hidden">
                        <img
                          src={offer.image}
                          alt={offer.imageAlt}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover object-center"
                        />
                      </div>
                      <div className="p-8">
                        <h3 className="text-xl font-bold text-[#1a3c2f] mb-3 text-center">
                          {offer.title}
                        </h3>
                        <p className="text-gray-600 text-center mb-4">{offer.description}</p>
                        <a
                          href={waLink(
                            `Hi Dash Delivery! I need ${offer.title.toLowerCase()}. Can you help me?`,
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white px-4 py-3 rounded-full font-semibold transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-md flex items-center justify-center gap-2"
                        >
                          <WaIcon size={16} />
                          Order {offer.title}
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section className="py-20 bg-[#fdfaf3]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#1a3c2f] mb-4">
            Transparent &amp; <span className="text-[#d4af37]">Fair Pricing</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Every task is personally handled by Dash Delivery. Clear pricing, no hidden fees — for
            residents, visitors, and businesses.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {PRICING.map((item) => (
            <div
              key={item.title}
              className="bg-white p-8 rounded-2xl border border-[#d4af37]/10 hover:shadow-lg transition-all duration-300 hover:scale-105 group"
            >
              <div className="text-4xl mb-4 text-center group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-[#1a3c2f] mb-3 text-center">{item.title}</h3>
              <p className="text-gray-600 mb-6 text-center">{item.description}</p>
              <div className="text-center mb-6">
                <p className="text-sm text-gray-500 mb-1">Starting from</p>
                <p className="text-3xl font-bold text-[#d4af37]">
                  {item.price}
                  <span className="text-lg text-gray-600 font-normal">/task</span>
                </p>
              </div>
              <div className="space-y-2 mb-6">
                {item.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-2">
                    <StarIcon size={16} />
                    <span className="text-sm text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="text-center">
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#25D366] hover:bg-[#128C7E] text-white px-8 py-4 rounded-full font-bold transition-all transform hover:scale-105 active:scale-95 shadow-xl inline-flex items-center justify-center gap-3"
          >
            <WaIcon size={20} variant="alt" />
            Request a Service
          </a>
        </div>
      </div>
    </section>
  );
}

function Workflow() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#1a3c2f] mb-4">
            How Our <span className="text-[#d4af37]">Service Works</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            A simple, professional workflow designed for your convenience
          </p>
        </div>
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#d4af37] via-[#d4af37]/50 to-transparent"></div>
            <div className="space-y-16">
              {WORKFLOW.map((step, index) => (
                <div key={step.title} className="relative flex items-center gap-8">
                  <div className="flex-shrink-0 w-16 h-16 bg-[#d4af37] text-white rounded-full flex items-center justify-center text-xl font-bold shadow-lg z-10">
                    {index + 1}
                  </div>
                  <div className="flex-1 bg-[#fdfaf3] p-6 rounded-2xl shadow-sm border border-[#d4af37]/10">
                    <h3 className="text-xl font-bold text-[#1a3c2f] mb-2">{step.title}</h3>
                    <p className="text-gray-600">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Examples() {
  return (
    <section className="py-20 bg-[#fdfaf3]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#1a3c2f] mb-4">
            Real <span className="text-[#d4af37]">Examples</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            See how we help customers every day
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {EXAMPLES.map((example) => (
            <div key={example.title} className="relative group">
              <div className="overflow-hidden bg-white rounded-2xl shadow-sm border border-[#d4af37]/10 hover:shadow-lg transition-all duration-300 hover:scale-105">
                <div className="aspect-video w-full overflow-hidden">
                  <img
                    src={example.image}
                    alt={example.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <div className="p-8">
                  <h3 className="text-lg font-bold text-[#1a3c2f] mb-2 text-center">
                    {example.title}
                  </h3>
                  <p className="text-gray-600 text-center">{example.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Bundles() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#1a3c2f] mb-4">
            Service <span className="text-[#d4af37]">Bundles</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Save more with our recurring and combined service packages
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {BUNDLES.map((bundle) => (
            <div
              key={bundle.title}
              className="bg-[#fdfaf3] p-8 rounded-2xl border border-[#d4af37]/10 hover:shadow-lg transition-all duration-300 hover:scale-105"
            >
              <img
                src={bundle.image}
                alt={bundle.imageAlt}
                loading="lazy"
                decoding="async"
                className="mb-6 aspect-video w-full rounded-xl object-cover object-center"
              />
              <h3 className="text-xl font-bold text-[#1a3c2f] mb-2 text-center">{bundle.title}</h3>
              <p className="text-gray-600 mb-4 text-center">{bundle.description}</p>
              <div className="text-center mb-4">
                <p className="text-2xl font-bold text-[#d4af37]">{bundle.price}</p>
              </div>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white px-6 py-3 rounded-full font-bold transition-all transform hover:scale-105 active:scale-95 shadow-md inline-flex items-center justify-center gap-2"
              >
                Request This Bundle
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CallToAction() {
  return (
    <section className="py-16 bg-gradient-to-r from-[#1a3c2f] to-[#1a3c2f]/80 text-white">
      <div className="container mx-auto px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready when you are</h2>
          <p className="text-xl mb-8 opacity-90">
            Same-day delivery. Just message us what you need.
          </p>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#25D366] hover:bg-[#128C7E] text-white px-8 py-4 rounded-full font-bold transition-all transform hover:scale-105 active:scale-95 shadow-xl inline-flex items-center justify-center gap-3"
          >
            <WaIcon size={20} variant="alt" />
            Message Us
          </a>
        </div>
      </div>
    </section>
  );
}

function ServicesPage() {
  return (
    <SiteChrome>
      <Hero />
      <ServicesOffered />
      <Pricing />
      <Workflow />
      <Examples />
      <Bundles />
      <CallToAction />
    </SiteChrome>
  );
}
