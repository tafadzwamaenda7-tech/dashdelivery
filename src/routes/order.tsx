import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";

import { SiteChrome } from "@/components/site-chrome";
import { listPublicServices, submitOrder } from "@/functions";

export const Route = createFileRoute("/order")({
  validateSearch: (search: Record<string, unknown>) => ({
    service: typeof search["service"] === "string" ? search["service"] : undefined,
  }),
  loader: () => listPublicServices(),
  component: OrderPage,
});

function OrderPage() {
  const services = Route.useLoaderData();
  const requestedService = Route.useSearch().service;
  const [submittedReference, setSubmittedReference] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setBusy(true);
    const form = new FormData(event.currentTarget);
    try {
      const result = await submitOrder({
        data: {
          customerName: String(form.get("customerName") ?? ""),
          phone: String(form.get("phone") ?? ""),
          email: String(form.get("email") ?? ""),
          serviceId: String(form.get("serviceId") ?? ""),
          pickupLocation: String(form.get("pickupLocation") ?? ""),
          deliveryLocation: String(form.get("deliveryLocation") ?? ""),
          taskDescription: String(form.get("taskDescription") ?? ""),
          preferredDeliveryDate: String(form.get("preferredDeliveryDate") ?? ""),
          preferredTime: String(form.get("preferredTime") ?? ""),
        },
      });
      setSubmittedReference(result.trackingReference);
      event.currentTarget.reset();
    } catch (submissionError) {
      setError(
        submissionError instanceof Error
          ? submissionError.message
          : "We could not submit your request.",
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <SiteChrome>
      <main className="min-h-screen bg-[#fdfaf3] pt-32 pb-20">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center mb-12">
            <p className="text-[#d4af37] font-bold uppercase tracking-[0.25em] text-sm">
              Dash Delivery
            </p>
            <h1 className="mt-3 text-4xl md:text-5xl font-bold text-[#1a3c2f]">Book a Delivery</h1>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              Tell us what you need delivered and our team will confirm the request and pricing with
              you.
            </p>
          </div>

          {submittedReference ? (
            <div className="bg-white rounded-2xl border border-[#d4af37]/20 shadow-sm p-8 text-center">
              <div className="mx-auto w-14 h-14 rounded-full bg-green-50 text-green-700 flex items-center justify-center text-2xl">
                ✓
              </div>
              <h2 className="mt-5 text-2xl font-bold text-[#1a3c2f]">Request received</h2>
              <p className="mt-2 text-gray-600">
                Save this reference to follow your delivery request.
              </p>
              <p className="mt-5 inline-block rounded-lg bg-[#fdfaf3] px-5 py-3 font-mono font-bold text-[#1a3c2f]">
                {submittedReference}
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link
                  to="/order-track"
                  search={{ ref: submittedReference }}
                  className="rounded-full bg-[#d4af37] px-5 py-3 font-semibold text-[#1a3c2f]"
                >
                  Track this request
                </Link>
                <button
                  type="button"
                  onClick={() => setSubmittedReference(null)}
                  className="rounded-full border border-[#1a3c2f]/15 px-5 py-3 font-semibold text-[#1a3c2f]"
                >
                  Book another delivery
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-2xl border border-[#d4af37]/20 shadow-sm p-6 md:p-10 space-y-8"
            >
              {error && (
                <div
                  role="alert"
                  className="rounded-lg bg-red-50 border border-red-100 px-4 py-3 text-sm text-red-700"
                >
                  {error}
                </div>
              )}
              <div className="grid md:grid-cols-2 gap-5">
                <Field label="Full name" name="customerName" required />
                <Field label="Phone / WhatsApp number" name="phone" type="tel" required />
                <Field label="Email address (optional)" name="email" type="email" />
                <label className="block text-sm font-medium text-[#202b38]">
                  Service required
                  <select
                    key={requestedService ?? ""}
                    name="serviceId"
                    required
                    defaultValue={
                      services.find(
                        (service) =>
                          service.name.toLowerCase() === requestedService?.toLowerCase(),
                      )?.id ?? ""
                    }
                    className="mt-2 w-full rounded-lg border border-[#e9eef3] bg-white px-3 py-3"
                  >
                    <option value="">Select a service</option>
                    {services.map((service) => (
                      <option key={service.id} value={service.id}>
                        {service.name}
                        {service.startingPrice == null
                          ? " — quotation required"
                          : ` — from $${service.startingPrice}`}
                      </option>
                    ))}
                  </select>
                </label>
                <Field label="Pickup location" name="pickupLocation" required />
                <Field label="Delivery location" name="deliveryLocation" required />
                <Field
                  label="Preferred delivery date"
                  name="preferredDeliveryDate"
                  type="date"
                  required
                />
                <Field
                  label="Preferred delivery time"
                  name="preferredTime"
                  placeholder="e.g. Morning or 14:00"
                  required
                />
              </div>
              <label className="block text-sm font-medium text-[#202b38]">
                Describe the task
                <textarea
                  name="taskDescription"
                  required
                  rows={5}
                  className="mt-2 w-full rounded-lg border border-[#e9eef3] px-3 py-3"
                  placeholder="Tell us what you need collected, purchased, paid, or delivered."
                />
              </label>
              <button
                type="submit"
                disabled={busy || services.length === 0}
                className="w-full rounded-full bg-[#d4af37] px-6 py-3 font-bold text-[#1a3c2f] transition hover:bg-[#b99622] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {busy ? "Submitting request…" : "Submit delivery request"}
              </button>
              {services.length === 0 && (
                <p className="text-center text-sm text-amber-700">
                  Services are not configured yet. Please contact Dash Delivery on WhatsApp.
                </p>
              )}
            </form>
          )}
        </div>
      </main>
    </SiteChrome>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <label className="block text-sm font-medium text-[#202b38]">
      {label}
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        className="mt-2 w-full rounded-lg border border-[#e9eef3] px-3 py-3"
      />
    </label>
  );
}
