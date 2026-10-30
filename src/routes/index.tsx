import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import hero from "@/assets/hero.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Falls Runner — Fast Deliveries in Victoria Falls" },
      { name: "description", content: "Groceries, parcels, pharmacy runs and errands delivered across Victoria Falls from $3. Book on WhatsApp." },
      { property: "og:title", content: "Falls Runner — Fast Deliveries in Victoria Falls" },
      { property: "og:description", content: "Groceries, parcels and errands delivered from $3. Book on WhatsApp." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const WA = "263770000000";
const wa = (msg: string) => `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;

const testimonials = [
  { icon: "🦓", tag: "Tourist", text: "Our lodge fridge was stocked before we even got back from the rainforest walk. Brilliant." },
  { icon: "🏡", tag: "Local", text: "I hand over my weekly errands and get my Saturdays back. Never late, always friendly." },
  { icon: "🏢", tag: "Business", text: "Contracts and supplies move between our offices safely and same day. Our default runner." },
];

const benefits = [
  { t: "Know the town", d: "Every street, lodge and shop in Vic Falls" },
  { t: "Quick turnaround", d: "Most tasks done the same day" },
  { t: "Honest prices", d: "Deliveries from just $3, quoted upfront" },
  { t: "Done by hand", d: "We personally handle each order" },
];

const services = [
  { i: "🛒", tag: "Local", t: "Grocery Delivery", d: "Your shopping list picked, packed and brought home.", f: ["We shop for you", "Hand-picked fresh produce", "Same-day slots", "Dietary needs respected"] },
  { i: "✈️", tag: "Tourist", t: "Airport & Transfers", d: "Pickups, drop-offs and luggage help from VFA.", f: ["Arrivals meet & greet", "Help with bags", "Hotel & lodge transfers", "We track your flight"] },
  { i: "🏦", tag: "Local", t: "Bills & Errands", d: "Queues, payments and paperwork handled for you.", f: ["ZESA & council bills", "Bank runs", "Form submissions", "Parcel collections"] },
  { i: "📦", tag: "Business", t: "Documents & Parcels", d: "Secure, quick movement of important items.", f: ["Discreet handling", "Express option", "Live updates", "Monthly business accounts"] },
  { i: "💊", tag: "Local", t: "Pharmacy Runs", d: "Medicines and health items collected fast.", f: ["Script collection", "Medical supplies", "Urgent runs", "After-hours on request"] },
  { i: "⭐", tag: "Tourist", t: "Custom Requests", d: "Anything else? Tell us and we'll make it happen.", f: ["Unusual requests welcome", "Flexible timing", "One-on-one service", "Multiple stops"] },
];

const steps = [
  { n: "01", t: "Send a message", d: "Tell us on WhatsApp what you need and where." },
  { n: "02", t: "Get your quote", d: "We reply with a clear price and time estimate." },
  { n: "03", t: "Sit back", d: "We get it done and keep you updated along the way." },
];

const faqs = [
  { q: "Do you cover all of Victoria Falls?", a: "Yes — all suburbs, lodges and hotels in town, plus nearby areas on request." },
  { q: "How quickly can you deliver?", a: "Most in-town deliveries arrive within 1–2 hours, depending on the task." },
  { q: "Are there hidden fees?", a: "No. You get one clear quote before we start. Shop items are billed at receipt price." },
  { q: "What can you deliver?", a: "Food, groceries, medicines, documents, parcels and most everyday items." },
  { q: "How do I pay?", a: "Cash on delivery, EcoCash or bank transfer — whatever suits you." },
];

function WaIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.2-.2.3-.8 1-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5 2.5 1 3 .8 3.6.7.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z" />
    </svg>
  );
}

function Title({ a, b, sub, light }: { a: string; b: string; sub?: string; light?: boolean }) {
  return (
    <div className="mx-auto mb-14 max-w-3xl text-center">
      <h2 className={`font-display text-4xl font-bold md:text-5xl ${light ? "text-background" : "text-forest"}`}>
        {a} <span className="text-gold">{b}</span>
      </h2>
      {sub && <p className={`mt-4 text-lg ${light ? "text-background/80" : "text-muted-foreground"}`}>{sub}</p>}
    </div>
  );
}

function Index() {
  const [open, setOpen] = useState<number | null>(0);
  const [menu, setMenu] = useState(false);
  const nav = [["Home", "#home"], ["Services", "#services"], ["About Us", "#about"]];

  return (
    <div className="font-sans text-foreground">
      <header className="fixed inset-x-0 top-0 z-50 bg-forest/90 backdrop-blur">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6 py-4">
          <a href="#home" className="flex items-center gap-3 text-lg font-bold text-background">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-gold text-forest">FR</span>
            Falls Runner
          </a>
          <nav className="hidden gap-10 md:flex">
            {nav.map(([l, h]) => (
              <a key={h} href={h} className="font-medium text-background/80 transition hover:text-gold">{l}</a>
            ))}
          </nav>
          <a href={wa("Hi Falls Runner!")} target="_blank" rel="noreferrer" className="hidden items-center gap-2 rounded-full bg-whatsapp px-5 py-2 font-semibold text-background md:flex">
            <WaIcon /> WhatsApp
          </a>
          <button onClick={() => setMenu(!menu)} className="text-2xl text-background md:hidden" aria-label="Menu">☰</button>
        </div>
        {menu && (
          <div className="flex flex-col gap-4 px-6 pb-6 md:hidden">
            {nav.map(([l, h]) => <a key={h} href={h} onClick={() => setMenu(false)} className="text-background">{l}</a>)}
            <a href={wa("Hi Falls Runner!")} className="rounded-full bg-whatsapp px-5 py-2 text-center font-semibold text-background">WhatsApp</a>
          </div>
        )}
      </header>

      <section id="home" className="relative flex min-h-screen items-center">
        <img src={hero} alt="Victoria Falls with a rainbow" width={1920} height={1088} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-forest/60" />
        <div className="relative mx-auto max-w-4xl px-6 pt-20">
          <h1 className="font-display text-5xl font-bold leading-tight text-background md:text-7xl">
            Quick, Dependable <span className="text-gold">Deliveries</span> across Victoria Falls
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-background/90">
            Meals, groceries, parcels and errands — <b>run every day by our own team</b>, from only <b className="text-gold">$3 a delivery</b>. Living here or just passing through, we get your things to you on time.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href={wa("Hi! I'd like to book a delivery.")} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full bg-whatsapp px-8 py-4 font-semibold text-background shadow-lg transition hover:scale-105">
              <WaIcon /> Book Your Delivery
            </a>
            <a href="#services" className="rounded-full border border-background/40 bg-background/10 px-8 py-4 font-semibold text-background backdrop-blur transition hover:bg-background/20">
              › View Services
            </a>
          </div>
        </div>
      </section>

      <section className="px-6 py-24">
        <Title a="Loved by Victoria Falls" b="Locals & Guests" sub="What our customers say" />
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <div key={t.tag} className="rounded-2xl border bg-cream p-8 shadow-sm">
              <div className="mb-4 flex items-center gap-3 text-sm font-semibold uppercase tracking-widest text-gold">
                <span className="text-3xl">{t.icon}</span>{t.tag}
              </div>
              <p className="italic text-forest">"{t.text}"</p>
              <div className="mt-4 text-gold">★★★★★</div>
            </div>
          ))}
        </div>
      </section>

      <section id="about" className="bg-forest px-6 py-24">
        <Title light a="Why Vic Falls Picks" b="Falls Runner" sub="The things that set us apart" />
        <div className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((b, i) => (
            <div key={b.t} className="rounded-2xl border border-background/10 bg-background/5 p-8 text-center">
              <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-gold font-display text-xl font-bold text-forest">{i + 1}</div>
              <h3 className="text-xl font-semibold text-background">{b.t}</h3>
              <p className="mt-2 text-background/70">{b.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="services" className="px-6 py-24">
        <Title a="Services Built for" b="Victoria Falls" sub="Resident or visitor, we know the town and tailor every run to you." />
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div key={s.t} className="flex flex-col rounded-2xl border bg-card p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <div className="flex items-center justify-between">
                <span className="text-4xl">{s.i}</span>
                <span className="rounded-full bg-gold/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-gold">{s.tag}</span>
              </div>
              <h3 className="mt-5 font-display text-2xl font-bold text-forest">{s.t}</h3>
              <p className="mt-2 text-muted-foreground">{s.d}</p>
              <ul className="mt-5 flex-1 space-y-2">
                {s.f.map((f) => <li key={f} className="flex gap-2 text-sm"><span className="text-whatsapp">✓</span>{f}</li>)}
              </ul>
              <a href={wa(`Hi! I'd like to request: ${s.t}`)} target="_blank" rel="noreferrer" className="mt-6 flex items-center justify-center gap-2 rounded-full bg-forest py-3 font-semibold text-background transition hover:bg-gold hover:text-forest">
                <WaIcon className="h-4 w-4" /> Request this service
              </a>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-cream px-6 py-24">
        <Title a="How it" b="Works" sub="Three easy steps and your time is yours again." />
        <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.n} className="text-center">
              <div className="font-display text-6xl font-bold text-gold">{s.n}</div>
              <h3 className="mt-3 text-xl font-semibold text-forest">{s.t}</h3>
              <p className="mt-2 text-muted-foreground">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-24">
        <Title a="Frequently Asked" b="Questions" sub="Quick answers about how we work" />
        <div className="mx-auto max-w-3xl space-y-3">
          {faqs.map((f, i) => (
            <div key={f.q} className="rounded-xl border bg-card">
              <button onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between p-5 text-left font-semibold text-forest">
                {f.q}<span className="text-gold">{open === i ? "−" : "+"}</span>
              </button>
              {open === i && <p className="px-5 pb-5 text-muted-foreground">{f.a}</p>}
            </div>
          ))}
        </div>
      </section>

      <section className="bg-forest px-6 py-20 text-center">
        <h2 className="font-display text-4xl font-bold text-background">Ready when <span className="text-gold">you are</span></h2>
        <p className="mt-4 text-background/80">One message and we're on our way.</p>
        <a href={wa("Hi! I'd like to book a delivery.")} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-full bg-whatsapp px-8 py-4 font-semibold text-background">
          <WaIcon /> Chat on WhatsApp
        </a>
      </section>

      <footer className="bg-forest px-6 py-8 text-center text-sm text-background/60 border-t border-background/10">
        © {new Date().getFullYear()} Falls Runner · Victoria Falls, Zimbabwe
      </footer>

      <a href={wa("Hi Falls Runner!")} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="fixed bottom-6 right-6 z-50 grid h-14 w-14 place-items-center rounded-full bg-whatsapp text-background shadow-xl">
        <WaIcon className="h-7 w-7" />
      </a>
    </div>
  );
}
