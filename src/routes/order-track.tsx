import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";

import { SiteChrome } from "@/components/site-chrome";
import { getOrderTracking } from "@/functions";
import { INVALID_TRACKING_REFERENCE_MESSAGE, normalizeTrackingReference } from "@/lib/tracking";

export const Route = createFileRoute("/order-track")({
  validateSearch: (search: Record<string, unknown>) => ({
    ref: typeof search["ref"] === "string" ? search["ref"] : "",
  }),
  component: TrackPage,
});

function TrackPage() {
  const initialReference = Route.useSearch().ref;
  const [reference, setReference] = useState(initialReference);
  const [result, setResult] = useState<Awaited<ReturnType<typeof getOrderTracking>> | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const lookup = useCallback(async (value: string) => {
    setMessage(null);
    setResult(null);
    setBusy(true);
    const normalized = normalizeTrackingReference(value);
    if (!/^DASH-\d{4}-\d{6}$/.test(normalized)) {
      setMessage(INVALID_TRACKING_REFERENCE_MESSAGE);
      setBusy(false);
      return;
    }
    try {
      const tracking = await getOrderTracking({ data: { reference: normalized } });
      if (!tracking) setMessage("We could not find an order with that reference.");
      else setResult(tracking);
    } catch (error) {
      const rawMessage = error instanceof Error ? error.message : "";
      setMessage(
        /DASH-|regex|invalid input/i.test(rawMessage)
          ? INVALID_TRACKING_REFERENCE_MESSAGE
          : "We could not retrieve that order right now. Please try again.",
      );
    } finally {
      setBusy(false);
    }
  }, []);

  useEffect(() => {
    if (initialReference) {
      const normalized = normalizeTrackingReference(initialReference);
      setReference(normalized);
      void lookup(normalized);
    }
  }, [initialReference, lookup]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await lookup(reference);
  }

  return (
    <SiteChrome>
      <main className="min-h-screen bg-[#fdfaf3] pt-32 pb-20">
        <div className="container mx-auto px-6 max-w-3xl">
          <div className="text-center mb-12">
            <p className="text-[#d4af37] font-bold uppercase tracking-[0.25em] text-sm">
              Delivery tracking
            </p>
            <h1 className="mt-3 text-4xl md:text-5xl font-bold text-[#1a3c2f]">Track your order</h1>
            <p className="mt-4 text-gray-600">
              Enter the reference you received after booking, for example DASH-2026-000001.
            </p>
          </div>
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl border border-[#d4af37]/20 shadow-sm p-6 md:p-8"
          >
            <label className="block text-sm font-medium text-[#202b38]">
              Order reference
              <input
                value={reference}
                onChange={(event) => setReference(event.target.value)}
                placeholder="DASH-2026-000001"
                className="mt-2 w-full rounded-lg border border-[#e9eef3] px-3 py-3 font-mono uppercase"
              />
            </label>
            <button
              type="submit"
              disabled={busy}
              className="mt-4 w-full rounded-full bg-[#d4af37] px-6 py-3 font-bold text-[#1a3c2f] disabled:opacity-50"
            >
              {busy ? "Checking…" : "Track order"}
            </button>
            {message && (
              <p
                role="alert"
                className="mt-4 rounded-lg bg-amber-50 px-4 py-3 text-sm text-amber-800"
              >
                {message}
              </p>
            )}
          </form>
          {result && <TrackingResult result={result} />}
        </div>
      </main>
    </SiteChrome>
  );
}

function TrackingResult({
  result,
}: {
  result: NonNullable<Awaited<ReturnType<typeof getOrderTracking>>>;
}) {
  const labels: Record<string, string> = {
    PENDING: "Pending",
    CONFIRMED: "Confirmed",
    PREPARING: "Preparing",
    DRIVER_ASSIGNED: "Driver assigned",
    ARRIVED_AT_PICKUP: "Arrived at pickup",
    PICKED_UP: "Picked up",
    ON_THE_WAY: "On the way",
    ARRIVED_AT_DESTINATION: "Arrived at destination",
    DELIVERED: "Delivered",
    CANCELLED: "Cancelled",
    FAILED: "Failed",
  };
  return (
    <section className="mt-8 bg-white rounded-2xl border border-[#d4af37]/20 shadow-sm p-6 md:p-8">
      <div className="flex flex-wrap justify-between gap-4">
        <div>
          <p className="text-sm text-gray-500">Reference</p>
          <p className="font-mono font-bold text-[#1a3c2f]">{result.reference}</p>
        </div>
        <div className="rounded-full bg-[#d4af37]/15 px-4 py-2 text-sm font-bold text-[#8a6f12]">
          {labels[result.status] ?? result.status}
        </div>
      </div>
      <div className="mt-8 grid sm:grid-cols-2 gap-5 text-sm">
        <div>
          <p className="text-gray-500">Service</p>
          <p className="font-semibold text-[#202b38]">{result.serviceName}</p>
        </div>
        <div>
          <p className="text-gray-500">Date ordered</p>
          <p className="font-semibold text-[#202b38]">
            {new Date(result.createdAt).toLocaleDateString()}
          </p>
        </div>
        <div>
          <p className="text-gray-500">Pickup</p>
          <p className="font-semibold text-[#202b38]">{result.pickupLocation}</p>
        </div>
        <div>
          <p className="text-gray-500">Delivery</p>
          <p className="font-semibold text-[#202b38]">{result.deliveryLocation}</p>
        </div>
        <div>
          <p className="text-gray-500">Confirmed ETA</p>
          <p className="font-semibold text-[#202b38]">
            {result.confirmedEta ?? "Not confirmed yet"}
          </p>
        </div>
      </div>
      <div className="mt-8 border-t border-[#e9eef3] pt-6">
        <h2 className="font-bold text-[#1a3c2f]">Progress</h2>
        <ol className="mt-4 space-y-4">
          {result.history.map((entry) => (
            <li key={`${entry.timestamp}-${entry.status}`} className="flex gap-3 text-sm">
              <span className="mt-1 h-2.5 w-2.5 rounded-full bg-[#d4af37] shrink-0" />
              <div>
                <p className="font-semibold text-[#202b38]">
                  {labels[entry.status] ?? entry.status}
                </p>
                <p className="text-gray-500">{entry.publicNote ?? "Status updated"}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
