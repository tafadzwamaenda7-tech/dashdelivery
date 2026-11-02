import { createFileRoute, Link } from "@tanstack/react-router";

import {
  SiteChrome,
  StrokeIcon,
  STROKE_ICON_PATHS,
  WaIcon,
  WHATSAPP_LINK,
} from "@/components/site-chrome";
import { pageSeo, SITE_TITLE } from "@/lib/seo";

const TEAM_IMAGE = "/WhatsApp Image 2026-02-04 at 12.15.00.jpeg";
const TEAM_IMAGE_ALT = "Dash Delivery Team";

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
    icon: STROKE_ICON_PATHS.map,
    title: "Local Expertise",
    description: "We know Victoria Falls inside out",
  },
  {
    icon: STROKE_ICON_PATHS.users,
    title: "Personal & Reliable",
    description: "Every task handled personally",
  },
  {
    icon: STROKE_ICON_PATHS.bolt,
    title: "Fast & Efficient",
    description: "Quick deliveries for residents and tourists",
  },
  {
    icon: STROKE_ICON_PATHS.building,
    title: "Community-Focused",
    description: "Supporting locals, visitors, and businesses",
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

/** Delivery zones on the "Delivery Times by Zone" grid; each card carries its own tint classes. */
const ZONES = [
  {
    label: "Zone 1",
    name: "Core Urban",
    time: "30-60 min",
    popular: true,
    card: "bg-[#d4af37]/5 border-[#d4af37]/20",
    nameClass: "text-[#d4af37]",
    timeClass: "text-[#d4af37]",
  },
  {
    label: "Zone 2",
    name: "Extended Urban",
    time: "1-2 hrs",
    // Zones 2 and 3 carry no tint: dashdelivery.co.zw ships bg-[#d4af37]/3 and
    // /2 in its markup, but that utility was never compiled, so the cards are
    // transparent there.
    card: "border-[#d4af37]/15",
    nameClass: "text-[#d4af37]/80",
    timeClass: "text-[#d4af37]/80",
  },
  {
    label: "Zone 3",
    name: "Rural Areas",
    time: "2-3 hrs",
    card: "border-[#d4af37]/10",
    nameClass: "text-[#d4af37]/60",
    timeClass: "text-[#d4af37]/60",
  },
  {
    label: "Zone 4",
    name: "Tourist Points",
    time: "45-90 min",
    card: "bg-[#25D366]/5 border-[#25D366]/20",
    nameClass: "text-[#25D366]",
    timeClass: "text-[#25D366]",
  },
];

function Hero() {
  return (
    <section className="min-h-screen flex items-center bg-[#fdfaf3]">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-[#1a3c2f] mb-6">
            About <span className="text-[#d4af37]">Us</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Dash Delivery makes life easier in Victoria Falls. Every delivery, errand, and task is
            personally handled by our team who know the city inside out. Whether you&apos;re a
            local, a visitor, or a business, we ensure your essentials reach you reliably and on
            time.
          </p>
          <div className="flex justify-center">
            <Link
              to="/services"
              className="bg-[#25D366] hover:bg-[#128C7E] text-white px-8 py-4 rounded-full font-bold transition-all transform hover:scale-105 active:scale-95 shadow-xl inline-flex items-center justify-center gap-3"
            >
              <WaIcon size={20} variant="alt" />
              Request a Service
            </Link>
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
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-[#1a3c2f] mb-12 text-center">
            Our Story &amp; Mission
          </h2>
          <div className="bg-[#fdfaf3] p-12 rounded-3xl border border-[#d4af37]/10 hover:shadow-lg transition-all duration-300 hover:scale-105">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="order-2 md:order-1">
                <div className="w-full max-w-sm mx-auto rounded-2xl overflow-hidden border-4 border-[#d4af37]/20">
                  <img
                    src={TEAM_IMAGE}
                    alt={TEAM_IMAGE_ALT}
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>
              <div className="order-1 md:order-2">
                <h3 className="text-2xl font-bold text-[#1a3c2f] mb-4">Nyasha Chihlaba</h3>
                <p className="text-gray-700 leading-relaxed">
                  Victoria Falls needed a reliable, local delivery service. Dash Delivery was
                  started to help residents get their daily essentials, support local businesses,
                  and ensure visitors have a smooth, seamless experience. Being locals, we know the
                  city and its rhythms — which means your deliveries are handled efficiently,
                  personally, and with care. Our vision is to continue growing while maintaining
                  this personal touch and supporting everyone in Victoria Falls.
                </p>
              </div>
            </div>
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
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#1a3c2f] mb-4">
            Why Choose <span className="text-[#d4af37]">Dash Delivery</span>?
          </h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {BENEFITS.map((benefit) => (
            <div
              key={benefit.title}
              className="bg-white p-8 rounded-2xl border border-[#d4af37]/10 hover:shadow-lg transition-all duration-300 hover:scale-105 text-center group"
            >
              <div className="mb-4 group-hover:scale-110 transition-transform text-[#d4af37]">
                <StrokeIcon d={benefit.icon} className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-[#1a3c2f] mb-3">{benefit.title}</h3>
              <p className="text-gray-600">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceArea() {
  return (
    <section className="py-24 bg-[#fdfaf3]">
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-bold text-[#1a3c2f] mb-6 tracking-tight">
              Service Area
              <span className="block text-3xl md:text-4xl font-normal text-[#d4af37] mt-2">
                Victoria Falls, Zimbabwe
              </span>
            </h2>
            <div className="w-24 h-1 bg-[#d4af37] mx-auto mb-8"></div>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Comprehensive delivery coverage across Victoria Falls metropolitan area, from
              commercial districts to luxury accommodations and tourist destinations.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-sm border border-[#d4af37]/10 p-8 h-full">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h3 className="text-2xl font-semibold text-[#1a3c2f] mb-2">Primary Coverage</h3>
                    <p className="text-gray-600">Core service areas with standard delivery times</p>
                  </div>
                  <div className="bg-[#d4af37]/20 text-[#1a3c2f] px-4 py-2 rounded-lg font-medium text-sm border border-[#d4af37]/30">
                    STANDARD
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  {PRIMARY_AREAS.map((area) => (
                    <div
                      key={area.name}
                      className="flex items-start space-x-3 p-4 rounded-lg hover:bg-[#fdfaf3] transition-colors"
                    >
                      <div className="w-2 h-2 bg-[#d4af37] rounded-full mt-2 flex-shrink-0"></div>
                      <div className="flex-1">
                        <h4 className="font-medium text-[#1a3c2f]">{area.name}</h4>
                        <p className="text-sm text-gray-500">{area.type}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="bg-white rounded-2xl shadow-sm border border-[#d4af37]/10 p-6">
              <h3 className="text-lg font-semibold text-[#1a3c2f] mb-4">Coverage Overview</h3>
              {/* The live page hard-codes these three totals; deriving them from the lists that
                  are rendered above and below keeps the digits honest when an area is added. */}
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-[#d4af37]">{PRIMARY_AREAS.length}</div>
                  <div className="text-sm text-gray-600">Primary Areas</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-[#d4af37]/70">
                    {EXTENDED_AREAS.length}
                  </div>
                  <div className="text-sm text-gray-600">Extended Areas</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-[#25D366]">{TOURIST_SPOTS.length}</div>
                  <div className="text-sm text-gray-600">Tourist Points</div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="bg-white rounded-2xl shadow-sm border border-[#d4af37]/10 p-8">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-[#1a3c2f]">Extended Coverage</h3>
                <div className="bg-[#d4af37]/20 text-[#1a3c2f] px-3 py-1 rounded-lg font-medium text-xs border border-[#d4af37]/30">
                  EXTENDED
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {EXTENDED_AREAS.map((area) => (
                  <div
                    key={area.name}
                    className="border border-[#d4af37]/15 rounded-lg p-4 hover:border-[#d4af37]/40 transition-colors bg-[#fdfaf3]/50"
                  >
                    <h4 className="font-medium text-[#1a3c2f] text-sm mb-1">{area.name}</h4>
                    <div className="flex items-center space-x-2 text-xs text-gray-500">
                      <span>{area.distance}</span>
                      <span>•</span>
                      <span>{area.direction}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-2xl shadow-sm border border-[#d4af37]/10 p-8">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-[#1a3c2f]">Tourist Destinations</h3>
                <div className="bg-[#25D366]/20 text-[#1a3c2f] px-3 py-1 rounded-lg font-medium text-xs border border-[#25D366]/30">
                  SPECIALIZED
                </div>
              </div>
              <div className="space-y-3">
                {TOURIST_SPOTS.map((spot) => (
                  <div
                    key={spot.name}
                    className="flex items-start space-x-3 p-3 rounded-lg hover:bg-[#fdfaf3] transition-colors"
                  >
                    <div className="w-1.5 h-1.5 bg-[#25D366] rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <h4 className="font-medium text-[#1a3c2f] text-sm">{spot.name}</h4>
                      <p className="text-xs text-gray-500">{spot.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-[#d4af37]/10 p-8">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-semibold text-[#1a3c2f] mb-2">Delivery Times by Zone</h3>
              <p className="text-gray-600">Fast and reliable service across all areas</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {ZONES.map((zone) => (
                <div
                  key={zone.label}
                  className={`${zone.card} border rounded-xl p-6 text-center transition-all duration-300 hover:shadow-lg hover:scale-105 cursor-pointer group`}
                >
                  {zone.popular && (
                    <div className="bg-[#d4af37] text-white text-xs px-3 py-1 rounded-full font-medium w-fit mx-auto mb-3 transition-all duration-300 group-hover:scale-110 group-hover:shadow-md">
                      Most Popular
                    </div>
                  )}
                  <div className="text-xs font-medium text-gray-500 mb-2 transition-colors duration-300 group-hover:text-[#1a3c2f]">
                    {zone.label}
                  </div>
                  <div
                    className={`text-lg font-bold ${zone.nameClass} mb-2 transition-transform duration-300 group-hover:scale-110`}
                  >
                    {zone.name}
                  </div>
                  <div
                    className={`text-xl font-bold ${zone.timeClass} transition-transform duration-300 group-hover:scale-105`}
                  >
                    {zone.time}
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#128C7E] text-white px-6 py-3 rounded-full font-medium transition-all transform hover:scale-105 shadow-lg"
              >
                <WaIcon className="w-5 h-5" variant="alt" />
                Request Express Service Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CallToAction() {
  return (
    <section className="py-20 bg-gradient-to-r from-[#1a3c2f] to-[#1a3c2f]/80 text-white">
      <div className="container mx-auto px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Just get in touch</h2>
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
      <CallToAction />
    </SiteChrome>
  );
}
