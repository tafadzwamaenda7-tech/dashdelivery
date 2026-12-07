import { createFileRoute, Link } from "@tanstack/react-router";

import { SiteChrome, WaIcon, WHATSAPP_LINK } from "@/components/site-chrome";
import { pageSeo, SITE_TITLE } from "@/lib/seo";

const TEAM_IMAGE = "/images/about/dash-delivery-team.jpg";
const TEAM_IMAGE_ALT = "Nyasha Chihlaba";

export const Route = createFileRoute("/about-us")({
  head: () => ({
    ...pageSeo({
      path: "/about-us",
      title: SITE_TITLE,
      ogTitle: "About Us | Dash Delivery ZW",
      description:
        "Dash Delivery is Victoria Falls' local delivery and errand service. Every task is handled personally by a team that knows the city inside out.",
      ogDescription: "Local, personal and reliable delivery and errand services in Victoria Falls.",
      image: { src: TEAM_IMAGE, alt: TEAM_IMAGE_ALT, width: 852, height: 1280 },
    }),
  }),
  component: AboutPage,
});

const BENEFITS = [
  {
    image: "/images/about/local-expertise.jpg",
    imageAlt: "A local professional meeting customers",
    title: "Local Expertise",
    description: "We know Victoria Falls inside out.",
  },
  {
    image: "/images/about/personal-reliable.jpg",
    imageAlt: "A courier preparing a parcel for a customer",
    title: "Personal & Reliable",
    description: "Every task handled personally.",
  },
  {
    image: "/images/about/fast-efficient.jpg",
    imageAlt: "Courier operations organising deliveries",
    title: "Fast & Efficient",
    description: "Quick deliveries for residents and tourists.",
  },
  {
    image: "/images/about/community-focused.jpg",
    imageAlt: "Delivery staff organising local packages",
    title: "Community-Focused",
    description: "Supporting locals, visitors, and businesses.",
  },
];

const PRIMARY_AREAS = [
  { name: "Victoria Falls Town Center", type: "Commercial Hub" },
  { name: "Elephant Hills Estate", type: "Residential" },
  { name: "Sunset Drive / Nguni Road", type: "Residential" },
  { name: "Ilala Lodge District", type: "Hospitality" },
  { name: "Victoria Falls Safari Lodge", type: "Hospitality" },
  { name: "The Kingdom Hotel Complex", type: "Hospitality" },
  { name: "Bayete Lodge Area", type: "Hospitality" },
  { name: "Victoria Falls Airport", type: "Transport Hub" },
];

const EXTENDED_AREAS = [
  { name: "Mukuni Village", distance: "13km", direction: "East" },
  { name: "Masuwe Area", distance: "18km", direction: "Southwest" },
  { name: "Simonga District", distance: "18km", direction: "Northwest" },
  { name: "Musokotwane", distance: "36km", direction: "North" },
];

const TOURIST_SPOTS = [
  { name: "Victoria Falls Waterfall", detail: "Main attraction - World Heritage Site" },
  { name: "Zambezi National Park", detail: "Wildlife area with river access" },
  { name: "Victoria Falls Bridge", detail: "Border crossing & viewpoint" },
  { name: "Livingstone Island", detail: "Devil's Pool access point" },
  { name: "Rainforest Trails", detail: "Walking paths & viewpoints" },
  { name: "Craft Markets", detail: "Local shopping & tourist services" },
];

const ZONES = [
  {
    label: "Zone 1",
    name: "Core Urban",
    time: "30–60 min",
    popular: true,
    image: "/images/about/victoria-falls-town.jpg",
  },
  {
    label: "Zone 2",
    name: "Extended Urban",
    time: "1–2 hrs",
    image: "/images/about/delivery-team-contact.jpg",
  },
  {
    label: "Zone 3",
    name: "Rural Areas",
    time: "2–3 hrs",
    image: "/images/about/community-focused.jpg",
  },
  {
    label: "Zone 4",
    name: "Tourist Points",
    time: "45–90 min",
    image: "/images/about/airport-coverage.jpg",
  },
];

function Hero() {
  return (
    <section className="min-h-[620px] bg-[#fdfaf3] flex items-center">
      <div className="container mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <h1 className="text-5xl md:text-6xl xl:text-7xl font-bold text-[#1a3c2f] mb-7">
              About <span className="text-[#d4af37]">Us</span>
            </h1>
            <p className="text-xl text-gray-600 mb-5 leading-relaxed">
              Dash Delivery makes life easier in Victoria Falls. Every delivery, errand, and task is
              personally handled by our team who know the city inside out. Whether you&apos;re a
              local, a visitor, or a business, we ensure your essentials reach you reliably and on
              time.
            </p>
            <p className="text-[#1a3c2f] font-medium mb-8">
              Local knowledge. Personal care. Reliable delivery.
            </p>
            <Link
              to="/services"
              className="bg-[#25D366] hover:bg-[#128C7E] text-white px-8 py-4 rounded-full font-bold transition-all transform hover:scale-105 active:scale-95 shadow-xl inline-flex items-center justify-center"
            >
              Request a Service
            </Link>
          </div>
          <div className="overflow-hidden rounded-3xl shadow-2xl border border-[#d4af37]/20">
            <img
              src="/images/about/about-hero.jpg"
              alt="Dash Delivery couriers with branded motorcycles in Victoria Falls"
              className="aspect-[4/3] w-full object-cover object-center"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Story() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-[#1a3c2f] mb-12 text-center">
          Our Story &amp; Mission
        </h2>
        <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-10 lg:gap-14 items-center max-w-6xl mx-auto">
          <div className="overflow-hidden rounded-3xl border-4 border-[#d4af37]/20 shadow-lg">
            <img
              src={TEAM_IMAGE}
              alt={TEAM_IMAGE_ALT}
              className="aspect-[4/5] w-full object-cover object-center"
            />
          </div>
          <div className="bg-[#fdfaf3] p-8 md:p-10 rounded-3xl border border-[#d4af37]/10">
            <h3 className="text-2xl md:text-3xl font-bold text-[#1a3c2f] mb-5">Nyasha Chihlaba</h3>
            <p className="text-gray-700 leading-relaxed text-lg">
              Victoria Falls needed a reliable, local delivery service. Dash Delivery was started to
              help residents get their daily essentials, support local businesses, and ensure
              visitors have a smooth, seamless experience. Being locals, we know the city and its
              rhythms — which means your deliveries are handled efficiently, personally, and with
              care. Our vision is to continue growing while maintaining this personal touch and
              supporting everyone in Victoria Falls.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function WhyChoose() {
  return (
    <section className="py-20 bg-[#fdfaf3]">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-[#1a3c2f] mb-14 text-center">
          Why Choose <span className="text-[#d4af37]">Dash Delivery</span>?
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {BENEFITS.map((benefit) => (
            <article
              key={benefit.title}
              className="overflow-hidden bg-white rounded-2xl border border-[#d4af37]/10 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <img
                src={benefit.image}
                alt={benefit.imageAlt}
                loading="lazy"
                decoding="async"
                className="aspect-video w-full object-cover object-center"
              />
              <div className="p-6 text-center">
                <h3 className="text-xl font-bold text-[#1a3c2f] mb-3">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceArea() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-bold text-[#1a3c2f] mb-4">Service Area</h2>
          <p className="text-2xl md:text-3xl font-medium text-[#d4af37] mb-6">
            Victoria Falls, Zimbabwe
          </p>
          <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Comprehensive delivery coverage across Victoria Falls metropolitan area, from commercial
            districts to luxury accommodations and tourist destinations.
          </p>
        </div>

        <div className="grid lg:grid-cols-[2fr_1fr] gap-8 mb-10">
          <div className="bg-[#fdfaf3] rounded-3xl border border-[#d4af37]/10 p-7 md:p-9">
            <div className="flex items-start justify-between gap-4 mb-7">
              <div>
                <h3 className="text-2xl font-bold text-[#1a3c2f] mb-2">Primary Coverage</h3>
                <p className="text-gray-600">Core service areas with standard delivery times.</p>
              </div>
              <span className="shrink-0 bg-[#d4af37]/20 text-[#1a3c2f] px-4 py-2 rounded-full font-bold text-xs">
                STANDARD
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PRIMARY_AREAS.map((area) => (
                <div key={area.name} className="bg-white p-4 rounded-xl border border-[#d4af37]/10">
                  <h4 className="font-bold text-[#1a3c2f]">{area.name}</h4>
                  <p className="text-sm text-gray-500 mt-1">{area.type}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#1a3c2f] text-white rounded-3xl p-7 md:p-9">
            <h3 className="text-xl font-bold mb-7">Coverage Overview</h3>
            <div className="grid grid-cols-1 gap-5">
              <div className="border-b border-white/15 pb-5">
                <div className="text-5xl font-bold text-[#d4af37]">8</div>
                <div className="text-sm text-white/75 mt-1">Primary Areas</div>
              </div>
              <div className="border-b border-white/15 pb-5">
                <div className="text-5xl font-bold text-[#d4af37]">4</div>
                <div className="text-sm text-white/75 mt-1">Extended Areas</div>
              </div>
              <div>
                <div className="text-5xl font-bold text-[#25D366]">6</div>
                <div className="text-sm text-white/75 mt-1">Tourist Points</div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-10">
          <div className="rounded-3xl bg-[#fdfaf3] border border-[#d4af37]/15 p-7 md:p-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-[#1a3c2f]">Extended Coverage</h3>
              <span className="bg-[#d4af37]/20 text-[#1a3c2f] px-3 py-1.5 rounded-full text-xs font-bold">
                EXTENDED
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {EXTENDED_AREAS.map((area) => (
                <div key={area.name} className="border border-[#d4af37]/15 rounded-xl p-4 bg-white">
                  <h4 className="font-bold text-[#1a3c2f]">{area.name}</h4>
                  <p className="text-sm text-gray-500 mt-1">
                    {area.distance} • {area.direction}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-[#fdfaf3] border border-[#25D366]/20 p-7 md:p-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-[#1a3c2f]">Tourist Destinations</h3>
              <span className="bg-[#25D366]/15 text-[#1a3c2f] px-3 py-1.5 rounded-full text-xs font-bold">
                SPECIALIZED
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {TOURIST_SPOTS.map((spot) => (
                <div
                  key={spot.name}
                  className="border-l-2 border-[#25D366] bg-white p-4 rounded-r-xl"
                >
                  <h4 className="font-bold text-[#1a3c2f] text-sm">{spot.name}</h4>
                  <p className="text-xs text-gray-500 mt-1">{spot.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="overflow-hidden grid lg:grid-cols-[1.15fr_0.85fr] rounded-3xl border border-[#d4af37]/15">
          <img
            src="/images/about/tourist-destinations.jpg"
            alt="Victoria Falls"
            loading="lazy"
            className="h-72 lg:h-full w-full object-cover object-center"
          />
          <div className="bg-[#1a3c2f] text-white p-8 md:p-10 flex flex-col justify-center">
            <span className="text-[#d4af37] font-bold text-sm mb-3">SERVICE BASE</span>
            <h3 className="text-3xl font-bold mb-4">Victoria Falls, Zimbabwe</h3>
            <p className="text-white/75 leading-relaxed mb-6">
              Standard coverage, extended routes and specialized tourist destinations are organised
              around Victoria Falls. Detailed geographic boundaries are confirmed before delivery.
            </p>
            <div className="flex flex-wrap gap-4 text-sm">
              <span>
                <span className="inline-block w-3 h-3 rounded-full bg-[#d4af37] mr-2"></span>
                Standard
              </span>
              <span>
                <span className="inline-block w-3 h-3 rounded-full bg-white mr-2"></span>Extended
              </span>
              <span>
                <span className="inline-block w-3 h-3 rounded-full bg-[#25D366] mr-2"></span>
                Specialized
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function DeliveryZones() {
  return (
    <section className="py-20 bg-[#fdfaf3]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-[#1a3c2f] mb-4">
            Delivery Times by Zone
          </h2>
          <p className="text-lg text-gray-600">Fast and reliable service across all areas</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ZONES.map((zone) => (
            <article
              key={zone.label}
              className="relative overflow-hidden rounded-2xl min-h-[300px] text-white shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <img
                src={zone.image}
                alt=""
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a3c2f] via-[#1a3c2f]/75 to-[#1a3c2f]/20"></div>
              {zone.popular && (
                <span className="absolute top-4 right-4 bg-[#d4af37] text-[#1a3c2f] text-xs px-3 py-1.5 rounded-full font-bold">
                  Most Popular
                </span>
              )}
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="text-xs font-bold text-[#d4af37] mb-2">{zone.label}</p>
                <h3 className="text-xl font-bold mb-2">{zone.name}</h3>
                <p className="text-2xl font-bold text-white">{zone.time}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="text-center text-sm text-gray-500 mt-5">
          Estimated ranges only; arrival times are not guaranteed.
        </p>
        <div className="text-center mt-8">
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#128C7E] text-white px-7 py-4 rounded-full font-bold transition-all transform hover:scale-105 shadow-lg"
          >
            <WaIcon className="w-5 h-5" variant="alt" />
            Request Express Service Now
          </a>
        </div>
      </div>
    </section>
  );
}

function CallToAction() {
  return (
    <section className="relative min-h-[420px] flex items-center overflow-hidden">
      <img
        src="/images/about/delivery-team-contact.jpg"
        alt="A delivery professional ready to help a customer"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-[#1a3c2f]/85"></div>
      <div className="relative container mx-auto px-6 text-center text-white">
        <h2 className="text-4xl md:text-5xl font-bold mb-5">Just Get in Touch</h2>
        <p className="text-xl mb-8 opacity-90">
          We&apos;ll handle whatever you need. Simple as that.
        </p>
        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#25D366] hover:bg-[#128C7E] text-white px-8 py-4 rounded-full font-bold transition-all transform hover:scale-105 active:scale-95 shadow-xl inline-flex items-center justify-center gap-3"
        >
          <WaIcon size={20} variant="alt" />
          Message on WhatsApp
        </a>
      </div>
    </section>
  );
}

function AboutPage() {
  return (
    <SiteChrome>
      <Hero />
      <Story />
      <WhyChoose />
      <ServiceArea />
      <DeliveryZones />
      <CallToAction />
    </SiteChrome>
  );
}
