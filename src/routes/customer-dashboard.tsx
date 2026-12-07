import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { SiteChrome } from "@/components/site-chrome";
import { currentUser, getMyCustomerOrders, logout } from "@/functions";

export const Route = createFileRoute("/customer-dashboard")({ component: CustomerDashboard });

function CustomerDashboard() {
  const [orders, setOrders] = useState<Awaited<ReturnType<typeof getMyCustomerOrders>>>([]);
  const [name, setName] = useState("Customer");
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    void Promise.all([getMyCustomerOrders(), currentUser()])
      .then(([rows, user]) => {
        setOrders(rows);
        if (user) setName(user.fullName);
      })
      .catch(() => setError("Please sign in to view your customer dashboard."));
  }, []);
  const active = orders.filter(
    (order) => !["DELIVERED", "CANCELLED", "FAILED"].includes(order.status),
  );
  return (
    <SiteChrome>
      <main className="min-h-screen bg-[#fdfaf3] px-6 py-32">
        <div className="mx-auto max-w-6xl">
          <div className="flex justify-between gap-4">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#d4af37]">
                Customer dashboard
              </p>
              <h1 className="mt-2 text-4xl font-bold text-[#1a3c2f]">Welcome, {name}</h1>
            </div>
            <button
              onClick={() => void logout()}
              className="h-fit rounded-full border border-[#1a3c2f] px-5 py-2 text-sm font-semibold text-[#1a3c2f]"
            >
              Log out
            </button>
          </div>
          {error && (
            <p role="alert" className="mt-6 rounded-lg bg-amber-50 p-4 text-amber-800">
              {error}
            </p>
          )}
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <Metric label="Total orders" value={orders.length} />
            <Metric label="Active deliveries" value={active.length} />
            <Metric
              label="Completed"
              value={orders.filter((order) => order.status === "DELIVERED").length}
            />
          </div>
          <section className="mt-8 rounded-2xl bg-white p-6 shadow-sm border border-[#d4af37]/20">
            <h2 className="text-xl font-bold text-[#1a3c2f]">My orders</h2>
            <div className="mt-4 space-y-3">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-gray-100 p-4"
                >
                  <div>
                    <p className="font-mono font-semibold text-[#1a3c2f]">
                      {order.trackingReference}
                    </p>
                    <p className="text-sm text-gray-500">
                      {order.pickupLocation} → {order.deliveryLocation}
                    </p>
                  </div>
                  <span className="rounded-full bg-[#d4af37]/15 px-3 py-1 text-xs font-bold text-[#8a6f12]">
                    {order.status}
                  </span>
                </div>
              ))}
              {!orders.length && (
                <p className="py-8 text-center text-gray-500">Your orders will appear here.</p>
              )}
            </div>
          </section>
        </div>
      </main>
    </SiteChrome>
  );
}

function Metric({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm border border-[#d4af37]/20">
      <p className="text-sm text-gray-500">{label}</p>
      <p className="mt-2 text-3xl font-bold text-[#1a3c2f]">{value}</p>
    </div>
  );
}
