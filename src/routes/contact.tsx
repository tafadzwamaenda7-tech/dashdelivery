import { createFileRoute } from "@tanstack/react-router";

import {
  EMAIL,
  PHONE_DISPLAY,
  SiteChrome,
  WA_NUMBER,
  WaIcon,
  WHATSAPP_LINK,
} from "@/components/site-chrome";
import { pageSeo, SITE_TITLE } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () => ({
    ...pageSeo({
      path: "/contact",
      title: SITE_TITLE,
      ogTitle: "Contact Us | Dash Delivery ZW",
      description:
        "Contact Dash Delivery for local deliveries, errands and assistance in Victoria Falls.",
      ogDescription: "Message Dash Delivery on WhatsApp or contact the team by phone and email.",
      image: {
        src: "/images/about/delivery-team-contact.jpg",
        alt: "A delivery professional ready to help a customer",
        width: 1200,
        height: 675,
      },
    }),
  }),
  component: ContactPage,
});

const CONTACT_DETAILS = [
  {
    label: "Phone & WhatsApp",
    value: PHONE_DISPLAY,
    href: `tel:+${WA_NUMBER}`,
  },
  {
    label: "Email",
    value: EMAIL,
    href: `mailto:${EMAIL}`,
  },
];

function ContactPage() {
  return (
    <SiteChrome>
      <section className="bg-[#fdfaf3] py-20 md:py-28">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#d4af37] mb-4">
                  Dash Delivery · Victoria Falls
                </p>
                <h1 className="text-5xl md:text-6xl font-bold text-[#1a3c2f] mb-6">
                  Contact <span className="text-[#d4af37]">Us</span>
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed mb-8">
                  Need a delivery, an errand, or a hand with something in Victoria Falls? Get in
                  touch and tell us what you need.
                </p>
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 rounded-full bg-[#25D366] px-8 py-4 font-bold text-white shadow-lg transition-colors hover:bg-[#128C7E]"
                >
                  <WaIcon size={21} variant="alt" />
                  Message Us on WhatsApp
                </a>
              </div>
              <div className="rounded-3xl border border-[#d4af37]/15 bg-white p-7 shadow-lg md:p-10">
                <h2 className="text-2xl font-bold text-[#1a3c2f] mb-7">Contact Details</h2>
                <div className="space-y-6">
                  {CONTACT_DETAILS.map((detail) => (
                    <div
                      key={detail.label}
                      className="rounded-2xl border border-[#d4af37]/10 bg-[#fdfaf3] p-5"
                    >
                      <p className="text-sm font-semibold text-gray-500 mb-1">{detail.label}</p>
                      <a
                        href={detail.href}
                        className="break-all text-lg font-bold text-[#1a3c2f] hover:text-[#d4af37] transition-colors"
                      >
                        {detail.value}
                      </a>
                    </div>
                  ))}
                  <div className="rounded-2xl border border-[#d4af37]/10 bg-[#fdfaf3] p-5">
                    <p className="text-sm font-semibold text-gray-500 mb-1">Hours</p>
                    <p className="text-lg font-bold text-[#1a3c2f]">7am - 10pm Daily</p>
                  </div>
                  <div className="rounded-2xl border border-[#d4af37]/10 bg-[#fdfaf3] p-5">
                    <p className="text-sm font-semibold text-gray-500 mb-1">Service Base</p>
                    <p className="text-lg font-bold text-[#1a3c2f]">Vic Falls Town Center</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteChrome>
  );
}
