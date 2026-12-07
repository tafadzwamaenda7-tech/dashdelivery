import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";

export const WA_NUMBER = "263775748233";
export const PHONE_DISPLAY = "+263 77 574 8233";
export const EMAIL = "dashdelivery@gmail.com";

// dashdelivery.co.zw percent-encodes the prefilled message but leaves "?" literal.
export const waLink = (message: string) =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message).replace(/%3F/g, "?")}`;

export const WHATSAPP_LINK = `https://wa.me/${WA_NUMBER}`;
export const ENQUIRY_LINK = waLink(
  "Hi Dash Delivery! I need a delivery. What services do you offer?",
);
export const HELP_LINK = waLink("Hi Dash Delivery! I need help");

export const NAV = [
  { label: "Home", to: "/" },
  { label: "Our Services", to: "/services" },
  { label: "About Us", to: "/about-us" },
  { label: "Order Track", to: "/order-track" },
  { label: "Sign In", to: "/login" },
  { label: "Contact Us", to: "/contact" },
] as const;

// The live site ships two different WhatsApp glyph paths: the one used wherever a
// button carries a prefilled ?text= message, and a second one used for the plain
// wa.me buttons and the /services call-to-action.
const WA_PATH_CANON =
  "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.149-.67.149-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.123-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.88 3.288";

const WA_PATH_ALT =
  "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.149-.67.149-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.123-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 9.885-5.335 9.885-11.893a11.842 11.842 0 00-3.48-8.413Z";

export function WaIcon({
  size = 20,
  className,
  variant = "canon",
}: {
  size?: number;
  className?: string;
  variant?: "canon" | "alt";
}) {
  return (
    <svg
      width={className ? undefined : size}
      height={className ? undefined : size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d={variant === "alt" ? WA_PATH_ALT : WA_PATH_CANON} />
    </svg>
  );
}

export function ChevronRightIcon({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M9 5l7 7-7 7" />
    </svg>
  );
}

export function ArrowRightIcon({ className }: { className: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.5"
        d="M17 8l4 4m0 0l-4 4m4-4H3"
      />
    </svg>
  );
}

export function CheckIcon({ className }: { className: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
    </svg>
  );
}

export function ChevronDownIcon({ className }: { className: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
    </svg>
  );
}

export function StarIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="#d4af37">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

export function SolidIcon({ d, size = 32 }: { d: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="#d4af37">
      <path d={d} />
    </svg>
  );
}

export const SOLID_ICON_PATHS = {
  mapPin:
    "M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z",
  refresh:
    "M13 2.05v3.03c3.39.49 6 3.39 6 6.92 0 .9-.18 1.75-.48 2.54l2.6 1.53c.56-1.24.88-2.62.88-4.07 0-5.18-3.95-9.45-9-9.95zM12 19c-3.87 0-7-3.13-7-7 0-3.53 2.61-6.43 6-6.92V2.05c-5.06.5-9 4.76-9 9.95 0 5.52 4.47 10 9.99 10 3.31 0 6.24-1.61 8.06-4.09l-2.6-1.53C16.17 17.98 14.21 19 12 19z",
  dollar:
    "M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z",
  star: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
  checkCircle:
    "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z",
};

export function StrokeIcon({ d, className = "w-8 h-8" }: { d: string; className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={d} />
    </svg>
  );
}

export const STROKE_ICON_PATHS = {
  map: "M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7",
  users:
    "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z",
  bolt: "M13 10V3L4 14h7v7l9-11h-7z",
  building:
    "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4",
};

function SocialIcon({ d }: { d: string }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="text-white/80 group-hover:text-[#1a3c2f]"
    >
      <path d={d} />
    </svg>
  );
}

const SOCIAL_PATHS = {
  tiktok:
    "M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.26 6.26 0 0 0-1-.09A6.26 6.26 0 0 0 2 15.75 6.26 6.26 0 0 0 8.26 22a6.26 6.26 0 0 0 6.26-6.26v-6.58a7.56 7.56 0 0 0 4.3 1.58V7.1a4.83 4.83 0 0 1-1.23.17z",
  mail: "M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z",
  facebook:
    "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z",
  instagram:
    "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1 1 12.324 0 6.162 6.162 0 0 1-12.324 0zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm4.965-10.405a1.44 1.44 0 1 1 2.881.001 1.44 1.44 0 0 1-2.881-.001z",
};

export const LOGO_SRC = "/WhatsApp Image 2026-02-02 at 18.36.16 (1).jpeg";
export const LOGO_ALT = "Dash Delivery Logo";

function CustomCursor() {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const onMove = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      const interactive = target?.closest("a, button");
      el.style.left = `${event.clientX}px`;
      el.style.top = `${event.clientY}px`;
      el.style.transform = `translate(-50%, -50%) scale(${interactive ? 1.5 : 1})`;
      el.style.borderColor = interactive ? "#d4af37" : "#1a3c2f";
      el.style.backgroundColor = interactive ? "rgba(212, 175, 55, 0.1)" : "transparent";
    };

    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div
      ref={ref}
      className="custom-cursor"
      style={{
        left: 0,
        top: 0,
        transform: "translate(-50%, -50%) scale(1)",
        borderColor: "#1a3c2f",
        backgroundColor: "transparent",
      }}
    />
  );
}

const SCROLL_PROMPT_HIDE_MS = 1500;
const SCROLL_PROMPT_MIN_SCROLL_PX = 100;
const SCROLL_PROMPT_FOOTER_PROXIMITY_PX = 300;

/**
 * The floating scroll prompt, visible only while the page is moving: each scroll event re-arms a
 * 1.5s timer. Mid-page it sits on the right edge and jumps one viewport down; near the footer it
 * moves to bottom-centre over the dark background and becomes "Back to Top".
 */
function ScrollIndicator() {
  const [nearFooter, setNearFooter] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let hideTimer: ReturnType<typeof setTimeout> | undefined;

    const onScroll = () => {
      if (window.scrollY <= SCROLL_PROMPT_MIN_SCROLL_PX) {
        setVisible(false);
        return;
      }

      const viewportHeight = window.innerHeight;
      const footer = document.querySelector("footer");

      clearTimeout(hideTimer);
      setVisible(true);
      setNearFooter(
        footer
          ? footer.getBoundingClientRect().top < viewportHeight + SCROLL_PROMPT_FOOTER_PROXIMITY_PX
          : window.scrollY >
              document.documentElement.scrollHeight -
                viewportHeight -
                SCROLL_PROMPT_FOOTER_PROXIMITY_PX,
      );
      hideTimer = setTimeout(() => setVisible(false), SCROLL_PROMPT_HIDE_MS);
    };

    window.addEventListener("scroll", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  const jump = () => {
    window.scrollTo(
      nearFooter
        ? { top: 0, behavior: "smooth" }
        : { top: window.scrollY + window.innerHeight, behavior: "smooth" },
    );
    setVisible(false);
  };

  return (
    <div
      className={`fixed z-40 transition-all duration-500 ${
        nearFooter
          ? "bottom-8 left-1/2 transform -translate-x-1/2"
          : "right-8 top-1/2 transform -translate-y-1/2"
      }`}
    >
      <div
        className={`flex flex-col items-center ${
          nearFooter ? "text-white/60" : "text-[#1a3c2f]/60"
        } animate-bounce`}
      >
        <span
          className={`text-xs uppercase tracking-widest mb-2 transition-all duration-300 ${
            nearFooter ? "rotate-0" : ""
          }`}
        >
          {nearFooter ? "Back to Top" : "Scroll"}
        </span>
        <button
          type="button"
          onClick={jump}
          className={`p-3 rounded-full transition-all duration-300 hover:scale-110 active:scale-95 ${
            nearFooter
              ? "bg-white/10 backdrop-blur-md hover:bg-white/20 border border-white/30"
              : "bg-[#fdfaf3] hover:bg-[#d4af37] text-[#1a3c2f] hover:text-white shadow-lg"
          }`}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className={`transition-transform duration-300 ${nearFooter ? "rotate-180" : ""}`}
          >
            <path d="M12 5v14M19 12l-7 7-7-7" />
          </svg>
        </button>
      </div>
    </div>
  );
}

function Header() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#1a3c2f]/95 backdrop-blur-md py-3 shadow-lg"
            : "bg-[#1a3c2f]/80 backdrop-blur-md py-4"
        }`}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 transition-transform hover:scale-105">
            <img src={LOGO_SRC} alt={LOGO_ALT} className="h-8 w-8 rounded-lg object-cover" />
            <span className="text-white font-bold text-xl hidden sm:block">Dash Delivery</span>
          </Link>

          <div className="hidden md:flex items-center justify-center flex-1">
            <div className="flex items-center gap-10">
              {NAV.map((item) => {
                const isActive = pathname === item.to;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`relative font-medium transition-all duration-200 text-base ${
                      isActive
                        ? "text-[#d4af37] font-semibold"
                        : "text-gray-300 hover:text-white hover:scale-105"
                    } cursor-pointer`}
                  >
                    {item.label}
                    {isActive && (
                      <span
                        className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#d4af37] rounded-full"
                        style={{ width: "calc(100% + 4px)", marginLeft: "-2px" }}
                      />
                    )}
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="hidden md:block">
            <Link
              to="/order"
              className="bg-[#d4af37] hover:bg-[#b99622] text-[#1a3c2f] px-4 py-2 rounded-full font-semibold transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-lg flex items-center justify-center gap-2"
            >
              Book a Delivery
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="md:hidden text-white hover:text-[#d4af37] p-2"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </nav>

      <div
        className={`md:hidden fixed top-16 left-0 w-full bg-[#1a3c2f] z-40 transition-all duration-300 ${
          open ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-full pointer-events-none"
        }`}
      >
        <div className="p-6">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setOpen(false)}
              className="block text-white font-medium hover:text-[#d4af37] py-2 mb-2"
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-4">
            <Link
              to="/order"
              onClick={() => setOpen(false)}
              className="bg-[#d4af37] hover:bg-[#b99622] text-[#1a3c2f] px-6 py-3 rounded-full font-semibold transition-all duration-200 flex items-center justify-center gap-2 w-full"
            >
              Book a Delivery
            </Link>
            <a
              href={ENQUIRY_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 border border-white/20 text-white px-6 py-3 rounded-full font-semibold transition-all duration-200 flex items-center justify-center gap-2 w-full"
            >
              <WaIcon size={18} />
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>

      <div className="fixed bottom-4 right-4 z-40 md:hidden">
        <a
          href={HELP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#25D366] hover:bg-[#128C7E] text-white p-3 rounded-full shadow-lg transition-all duration-200 transform hover:scale-110 active:scale-95 flex items-center gap-2"
        >
          <WaIcon size={20} />
          <span className="text-sm font-medium">Chat</span>
        </a>
      </div>
    </>
  );
}

function Footer() {
  const navigate = useNavigate();

  return (
    <footer className="bg-[#1a3c2f] text-white pt-20 pb-10 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-20">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <img
                src={LOGO_SRC}
                alt={LOGO_ALT}
                width={32}
                height={32}
                className="rounded-lg object-cover transition-transform duration-300"
              />
              <div className="flex flex-col">
                <span className="text-xl font-bold tracking-tight text-white serif">
                  Dash Delivery
                </span>
                <span className="text-xs text-gray-400">Victoria Falls, Zimbabwe</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Your trusted local delivery partner for groceries, documents, and personal errands.
            </p>
            <div className="flex gap-4">
              <a
                href="https://tiktok.com/@dashdeliver"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#d4af37] transition-all group"
              >
                <span className="sr-only">TikTok</span>
                <SocialIcon d={SOCIAL_PATHS.tiktok} />
              </a>
              <a
                href="mailto:dashdeliver@gmail.com"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#d4af37] transition-all group"
              >
                {/* Not a typo to fix silently: the live site's Gmail button points at
                    dashdeliver@gmail.com while its Contact Info line shows
                    EMAIL (dashdelivery@gmail.com). Confirm the intended address with the
                    owner before changing either. */}
                <span className="sr-only">Gmail</span>
                <SocialIcon d={SOCIAL_PATHS.mail} />
              </a>
              <a
                href="https://facebook.com/dashdeliver"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#d4af37] transition-all group"
              >
                <span className="sr-only">Facebook</span>
                <SocialIcon d={SOCIAL_PATHS.facebook} />
              </a>
              <a
                href="https://instagram.com/dashdeliver"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#d4af37] transition-all group"
              >
                <span className="sr-only">Instagram</span>
                <SocialIcon d={SOCIAL_PATHS.instagram} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-[#d4af37] uppercase tracking-widest text-xs mb-8">
              Quick Links
            </h4>
            <ul className="space-y-4 text-sm text-gray-400">
              {/* Home and About Us are anchors; Services and Book a Task are <button>s.
                  That split is exactly what dashdelivery.co.zw renders, so it is kept. */}
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ to: "/services" })}
                  className="hover:text-white transition-colors"
                >
                  Services
                </button>
              </li>
              <li>
                <Link to="/about-us" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => window.open(WHATSAPP_LINK, "_blank")}
                  className="hover:text-white transition-colors"
                >
                  Book a Task
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-[#d4af37] uppercase tracking-widest text-xs mb-8">
              Contact Info
            </h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-center gap-3">
                <span className="text-[#d4af37]">📞</span>
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#d4af37] transition-colors"
                >
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-[#d4af37]">✉️</span>
                {EMAIL}
              </li>
              <li className="flex items-center gap-3">
                <span className="text-[#d4af37]">🕒</span>7am - 10pm Daily
              </li>
              <li className="flex items-center gap-3">
                <span className="text-[#d4af37]">📍</span>Vic Falls Town Center
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-[#d4af37] uppercase tracking-widest text-xs mb-8">
              Need Help Now?
            </h4>
            <p className="text-sm text-gray-400 mb-6">
              Message us on WhatsApp for immediate support.
            </p>
            <a
              href={WHATSAPP_LINK}
              className="bg-[#d4af37] text-[#1a3c2f] px-6 py-3 rounded-full font-bold text-sm block text-center hover:bg-white transition-all"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-gray-500 uppercase tracking-widest font-medium">
          <div className="flex flex-col items-center md:items-start gap-2">
            <p>© {new Date().getFullYear()} Dash Delivery. All rights reserved.</p>
            <p className="text-[#d4af37]/60">Powered by Ernest Tafadzwa Maenda</p>
          </div>
          <div className="flex gap-8">
            <Link to="/privacy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white">
              Terms of Service
            </Link>
            <Link to="/contact" className="hover:text-white">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function SiteChrome({ children, padded = true }: { children: ReactNode; padded?: boolean }) {
  return (
    <div className="min-h-screen">
      <Header />
      <main className={`transition-all duration-300 ease-out ${padded ? "pt-20" : ""}`}>
        <div className="min-h-screen selection:bg-[#d4af37]/30 selection:text-[#1a3c2f]">
          <CustomCursor />
          <ScrollIndicator />
          {/* Nested on purpose: dashdelivery.co.zw ships a second <main> around the page
              content, and DOM parity against the live site is verified element-by-element. */}
          <main>{children}</main>
          <Footer />
        </div>
      </main>
    </div>
  );
}

/**
 * Privacy and Terms are linked from the footer but have no route on dashdelivery.co.zw,
 * which paints the header over an empty body. These shells reproduce that; the copy does not exist.
 */
export function StaticPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="transition-all duration-300 ease-out pt-20" />
    </div>
  );
}
