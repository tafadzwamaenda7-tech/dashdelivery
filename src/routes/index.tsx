import { createFileRoute, useNavigate } from "@tanstack/react-router";

import {
  ArrowRightIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  SolidIcon,
  SOLID_ICON_PATHS,
  StarIcon,
  SiteChrome,
  WHATSAPP_LINK,
  WaIcon,
} from "@/components/site-chrome";
import { localBusinessLd, pageSeo, SITE_TITLE } from "@/lib/seo";

const HERO_IMAGE = "/0ff5745afb39635c4a9de146da52ccf9.jpg";
const HERO_IMAGE_ALT = "Victoria Falls";

export const Route = createFileRoute("/")({
  head: () => ({
    ...pageSeo({
      path: "/",
      title: SITE_TITLE,
      ogTitle: SITE_TITLE,
      description:
        "Fast & reliable deliveries in Victoria Falls. Food, groceries, parcels and errands delivered daily from just $3. Get a quote on WhatsApp in minutes.",
      ogDescription:
        "Food, groceries, parcels and errands delivered daily across Victoria Falls from just $3.",
      image: { src: HERO_IMAGE, alt: HERO_IMAGE_ALT, width: 736, height: 981 },
    }),
    scripts: [{ type: "application/ld+json", children: JSON.stringify(localBusinessLd) }],
  }),
  component: HomePage,
});

/** Audience labels the site stamps on its testimonial and service cards, each with its own colour. */
type AudienceTag = "Local" | "Tourist" | "Business";

interface Testimonial {
  icon: string;
  tag: AudienceTag;
  /** Quote split around `accent`, which renders as a link to /services. */
  before: string;
  accent: string;
  after: string;
}

interface ServiceOffer {
  icon: string;
  tag: AudienceTag;
  title: string;
  description: string;
  features: string[];
}

const TESTIMONIALS: Testimonial[] = [
  {
    icon: "🦓",
    tag: "Tourist",
    before: "Dash Delivery helped us get ",
    accent: "groceries and essentials",
    after: " right to our lodge — fast and reliable!",
  },
  {
    icon: "🏡",
    tag: "Local",
    before: "We save hours every week by letting ",
    accent: "Dash Delivery handle errands",
    after: ". Always on time and professional.",
  },
  {
    icon: "🏢",
    tag: "Business",
    before: "Our documents and supplies arrive safely and on time — ",
    accent: "Dash Delivery is our go-to runner",
    after: " for Victoria Falls business.",
  },
];

const BENEFITS = [
  {
    icon: SOLID_ICON_PATHS.mapPin,
    title: "Local Expertise",
    description: "We understand the city and its needs",
  },
  {
    icon: SOLID_ICON_PATHS.refresh,
    title: "Fast & Reliable",
    description: "Tasks handled efficiently, on time",
  },
  {
    icon: SOLID_ICON_PATHS.dollar,
    title: "Transparent Pricing",
    description: "Clear rates starting from $3 per delivery",
  },
  {
    icon: SOLID_ICON_PATHS.star,
    title: "Personal Touch",
    description: "Every delivery handled personally by us",
  },
];

const SERVICES: ServiceOffer[] = [
  {
    icon: "🛒",
    tag: "Local",
    title: "Grocery Delivery",
    description: "Fresh groceries and household essentials delivered to your door.",
    features: [
      "Personal shopping service",
      "Fresh produce selection",
      "Same-day delivery available",
      "Special dietary requests accommodated",
    ],
  },
  {
    icon: "✈️",
    tag: "Tourist",
    title: "Airport & Transfers",
    description:
      "Reliable airport pickups, transfers, and luggage handling. Premium service with professional meet & greet.",
    features: [
      "Meet & greet service",
      "Luggage assistance",
      "Hotel transfers",
      "Flight coordination",
    ],
  },
  {
    icon: "🏦",
    tag: "Local",
    title: "Bill & Errand Runs",
    description: "Handle payments, documents, and essential daily tasks.",
    features: [
      "Utility bill payments",
      "Bank deposits & withdrawals",
      "Document submissions",
      "Package collections",
    ],
  },
  {
    icon: "📦",
    tag: "Business",
    title: "Document & Package Delivery",
    description: "Secure, fast delivery of important items and documents.",
    features: [
      "Confidential handling",
      "Express delivery options",
      "Tracking available",
      "Corporate accounts",
    ],
  },
  {
    icon: "💊",
    tag: "Local",
    title: "Pharmacy & Medical Runs",
    description: "Prompt pickup of medicines and health essentials.",
    features: [
      "Prescription delivery",
      "Medical supplies pickup",
      "Urgent requests handled",
      "24/7 emergency support",
    ],
  },
  {
    icon: "⭐",
    tag: "Tourist",
    title: "Custom Requests",
    description: "Personalized services tailored to your specific needs.",
    features: [
      "Special requests accommodated",
      "Flexible scheduling",
      "Personalized service",
      "Multi-stop coordination",
    ],
  },
];

const TAG_STYLES: Record<AudienceTag, string> = {
  Local: "bg-green-50 text-green-700 border-green-100",
  Tourist: "bg-blue-50 text-blue-700 border-blue-100",
  Business: "bg-amber-50 text-amber-700 border-amber-100",
};

const STEPS = [
  {
    number: "01",
    title: "Submit Request",
    description: "Message us on WhatsApp with your requirements",
  },
  {
    number: "02",
    title: "Instant Quote",
    description: "Receive a transparent price and time estimate for your task.",
  },
  {
    number: "03",
    title: "Swift Delivery",
    description: "Relax as your task is handled professionally and personally.",
  },
];

const FAQS = [
  {
    question: "Can you deliver to all areas of Victoria Falls?",
    answer:
      "Yes, we cover the main town and surrounding suburbs. If you're unsure about your specific location, just message us on WhatsApp and we'll confirm availability.",
  },
  {
    question: "How fast can I get a delivery?",
    answer:
      "Standard deliveries are completed daily; urgent tasks can be handled immediately upon request. Contact us on WhatsApp with your specific needs and timing.",
  },
  {
    question: "Are there additional fees?",
    answer:
      "No hidden charges — pricing starts from $3, fully transparent. We'll always quote you the exact price before proceeding with any delivery.",
  },
  {
    question: "What types of items do you deliver?",
    answer:
      "We handle groceries, parcels, documents, pharmacy items, bill payments, and various errands. If you have specific requirements, just ask — we're flexible and here to help.",
  },
  {
    question: "How do I pay for deliveries?",
    answer:
      "We accept cash, mobile money transfers, and bank transfers. Payment arrangements are discussed and confirmed before each delivery for your convenience.",
  },
];

function Hero() {
  const navigate = useNavigate();

  return (
    <section className="relative h-screen md:h-[80vh] flex items-center justify-start overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full z-0">
        <img src={HERO_IMAGE} alt={HERO_IMAGE_ALT} className="w-full h-full object-cover" />
      </div>
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-[rgba(26,60,47,0.7)] to-[rgba(26,60,47,0.4)] z-10"></div>
      <div className="absolute top-0 left-0 w-full h-full z-10 pointer-events-none">
        {/* The live page tags these decorative blobs `mist-particle`, but its stylesheet has no
            rule for that name — every visible effect comes from the Tailwind utilities beside it.
            We keep the class so the markup still reads like dashdelivery.co.zw; the same applies
            to `bg-dashed` below and to `scroll-animate` and `carousel-transform` on /services.
            Removing them changes nothing on screen. */}
        <div className="mist-particle absolute top-20 left-10 w-32 h-32 bg-white/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="mist-particle absolute top-40 right-20 w-48 h-48 bg-white/3 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="mist-particle absolute bottom-20 left-1/3 w-40 h-40 bg-white/4 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>
      <div className="relative z-20 container mx-auto px-6 text-white max-w-4xl">
        <div className="space-y-4 md:space-y-6">
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight">
            Fast &amp; Reliable <span className="text-[#d4af37]">Deliveries</span> in Victoria Falls
          </h1>
          <p className="text-base md:text-lg text-white/95 leading-relaxed max-w-2xl">
            Food, groceries, parcels, and errands —{" "}
            <strong>delivered daily and personally handled by us</strong>, starting from just{" "}
            <strong className="text-[#d4af37]">$3 per delivery</strong>. Whether you&apos;re a
            resident or visiting, we make sure your essentials reach you on time.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 pt-2 md:pt-4">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] hover:bg-[#128C7E] text-white px-6 md:px-8 py-3 md:py-4 rounded-full font-bold transition-all transform hover:scale-105 active:scale-95 shadow-xl inline-flex items-center justify-center gap-2 md:gap-3 text-sm md:text-base"
            >
              <WaIcon size={20} variant="alt" />
              Book Your Delivery
            </a>
            <button
              type="button"
              onClick={() => {
                void navigate({ to: "/services" });
                // The scroll target lives on the route we are jumping to, so it cannot be read in
                // this tick. One frame lets the navigation commit the new page, the second lets the
                // browser lay it out before scrollIntoView measures it.
                requestAnimationFrame(() => {
                  requestAnimationFrame(() => {
                    document
                      .getElementById("services-offered")
                      ?.scrollIntoView({ behavior: "smooth" });
                  });
                });
              }}
              className="bg-white/10 backdrop-blur-md hover:bg-white/20 text-white px-6 md:px-8 py-3 md:py-4 rounded-full font-bold transition-all transform hover:scale-105 active:scale-95 border border-white/30 inline-flex items-center justify-center gap-2 md:gap-3 text-sm md:text-base"
            >
              <ChevronRightIcon size={20} />
              View Services
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#1a3c2f] mb-4">
            Trusted by Victoria Falls{" "}
            <span className="text-[#d4af37]">Residents &amp; Visitors</span>
          </h2>
          <p className="text-gray-600 text-lg">Real experiences from our valued clients</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial) => (
            <div
              key={testimonial.tag}
              className="bg-[#fdfaf3] p-8 rounded-2xl border border-[#d4af37]/10 hover:shadow-lg transition-all"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">{testimonial.icon}</span>
                <span className="text-[#d4af37] font-bold uppercase tracking-widest text-sm">
                  {testimonial.tag}
                </span>
              </div>
              <p className="text-[#1a3c2f] italic mb-4">
                &quot;{testimonial.before}
                {/* Plain <a> rather than the router's <Link>, in both this quote and the "Request
                    this service" link below: dashdelivery.co.zw renders bare anchors here, so
                    clicking reloads the document instead of swapping routes. */}
                <a className="text-[#d4af37] hover:underline" href="/services">
                  {testimonial.accent}
                </a>
                {testimonial.after}&quot;
              </p>
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, index) => (
                  <StarIcon key={index} size={16} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyChoose() {
  return (
    <section className="py-20 bg-[#fdfaf3]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#1a3c2f] mb-4">
            Why Victoria Falls <span className="text-[#d4af37]">Chooses</span> Dash Delivery
          </h2>
          <p className="text-gray-600 text-lg">Benefits that make a difference</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {BENEFITS.map((benefit) => (
            <div key={benefit.title} className="text-center">
              <div className="w-16 h-16 bg-[#d4af37]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <SolidIcon d={benefit.icon} size={32} />
              </div>
              <h3 className="font-bold text-[#1a3c2f] mb-2">{benefit.title}</h3>
              <p className="text-gray-600 text-sm">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="py-24 bg-white relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#1a3c2f] mb-4">
            Tailored Services for <span className="text-[#d4af37]">Victoria Falls</span>
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto">
            Whether you live here or are just visiting, I understand the local landscape to provide
            exactly what you need.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <div
              key={service.title}
              className="group bg-[#fdfaf3] p-10 rounded-[2rem] border border-[#1a3c2f]/5 hover:border-[#d4af37]/30 transition-all duration-500 hover:shadow-2xl flex flex-col h-full relative overflow-hidden"
            >
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#d4af37]/5 rounded-full transition-transform group-hover:scale-150"></div>
              <div className="mb-8 flex items-center justify-between">
                <span className="text-5xl">{service.icon}</span>
                <span
                  className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border ${TAG_STYLES[service.tag]}`}
                >
                  {service.tag}
                </span>
              </div>
              <h3 className="text-2xl font-bold text-[#1a3c2f] mb-4 group-hover:text-[#d4af37] transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-600 mb-8 leading-relaxed">{service.description}</p>
              <ul className="space-y-4 mt-auto">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-gray-700">
                    <CheckIcon className="w-5 h-5 text-[#d4af37] flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              <div className="mt-10 pt-8 border-t border-[#1a3c2f]/5">
                <a
                  className="flex items-center gap-2 text-[#1a3c2f] font-bold text-sm group/link"
                  href="/services"
                >
                  Request this service
                  <ArrowRightIcon className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className="py-24 bg-[#fdfaf3]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-[#1a3c2f] mb-4">
            How it <span className="text-[#d4af37]">Works</span>
          </h2>
          <p className="text-gray-600">Three simple steps to reclaiming your time.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-12 relative">
          {/* The line behind the three steps: 1px tall and tinted by bg-[#d4af37]/20. `bg-dashed`
              is the inert live hook described in Hero above, so it renders solid on both sites. */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-px bg-dashed bg-[#d4af37]/20 -z-10"></div>
          {STEPS.map((step) => (
            <div
              key={step.number}
              className="bg-white p-8 rounded-3xl shadow-sm border border-[#1a3c2f]/5 text-center group hover:scale-105 transition-transform"
            >
              <div className="w-16 h-16 bg-[#1a3c2f] text-white rounded-2xl flex items-center justify-center font-bold text-2xl mx-auto mb-6 transition-transform group-hover:rotate-12">
                {step.number}
              </div>
              <h3 className="text-xl font-bold text-[#1a3c2f] mb-4">{step.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#1a3c2f] mb-4">
            Frequently Asked <span className="text-[#d4af37]">Questions</span>
          </h2>
          <p className="text-gray-600 text-lg">Everything you need to know about Dash Delivery</p>
        </div>
        <div className="max-w-3xl mx-auto space-y-4">
          {FAQS.map((faq) => (
            <details
              key={faq.question}
              className="bg-[#fdfaf3] p-6 rounded-xl border border-[#d4af37]/10"
            >
              <summary className="font-bold text-[#1a3c2f] cursor-pointer flex justify-between items-center">
                {faq.question}
                <ChevronDownIcon className="w-5 h-5 text-[#d4af37] transition-transform" />
              </summary>
              <p className="mt-4 text-gray-600">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function CallToAction() {
  return (
    <section className="py-20 bg-[#fdfaf3]">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-[#1a3c2f] mb-6">Need something delivered?</h2>
        <p className="text-xl text-gray-600 mb-8">Message us directly for immediate assistance</p>
        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#25D366] text-white px-8 py-4 rounded-full hover:bg-[#128C7E] transition-all transform hover:scale-105 active:scale-95 shadow-md font-semibold inline-flex items-center gap-3"
        >
          <WaIcon size={24} variant="alt" />
          Message Us
        </a>
      </div>
    </section>
  );
}

function HomePage() {
  return (
    <SiteChrome padded={false}>
      <Hero />
      <Testimonials />
      <WhyChoose />
      <Services />
      <HowItWorks />
      <Faq />
      <CallToAction />
    </SiteChrome>
  );
}
