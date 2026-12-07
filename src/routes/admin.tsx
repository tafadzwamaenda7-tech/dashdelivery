import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { SiteChrome } from "@/components/site-chrome";
import { adminOrderSummary, currentUser, logout } from "@/functions";

export const Route = createFileRoute("/admin")({ component: AdminPage });

function AdminPage() {
  const [orders, setOrders] = useState<Awaited<ReturnType<typeof adminOrderSummary>>>([]);
  const [name, setName] = useState("Administrator");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    void Promise.all([adminOrderSummary(), currentUser()])
      .then(([rows, user]) => {
        setOrders(rows);
        if (user) setName(user.fullName);
      })
      .catch(() => setError("Administrator access is required to view this workspace."));
  }, []);

  const count = (status: string) => orders.filter((order) => order.status === status).length;
  const active = orders.filter(
    (order) => !["DELIVERED", "CANCELLED", "FAILED"].includes(order.status),
  ).length;
  const revenue = orders.reduce((sum, order) => sum + (order.quotedAmount ?? 0), 0);

  return (
    <SiteChrome>
      <main className="min-h-screen bg-[#fdfaf3] px-6 py-32">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#d4af37]">
                Administration
              </p>
              <h1 className="mt-2 text-4xl font-bold text-[#1a3c2f]">Good day, {name}</h1>
              <p className="mt-2 text-gray-600">
                Live operational overview from your Dash Delivery database.
              </p>
            </div>
            <button
              onClick={() => void logout()}
              className="rounded-full border border-[#1a3c2f] px-5 py-2 text-sm font-semibold text-[#1a3c2f]"
            >
              Log out
            </button>
          </div>
          {error && (
            <p role="alert" className="mt-6 rounded-lg bg-amber-50 p-4 text-amber-800">
              {error}
            </p>
          )}
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Total orders", orders.length],
              ["Active deliveries", active],
              ["Pending", count("PENDING")],
              ["Quoted revenue", `$${revenue.toFixed(2)}`],
            ].map(([label, value]) => (
              <div
                key={String(label)}
                className="rounded-2xl bg-white p-6 shadow-sm border border-[#d4af37]/20"
              >
                <p className="text-sm text-gray-500">{label}</p>
                <p className="mt-2 text-3xl font-bold text-[#1a3c2f]">{value}</p>
              </div>
            ))}
          </div>
          <section className="mt-8 rounded-2xl bg-white p-6 shadow-sm border border-[#d4af37]/20">
            <h2 className="text-xl font-bold text-[#1a3c2f]">Recent orders</h2>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[650px] text-left text-sm">
                <thead>
                  <tr className="border-b text-gray-500">
                    <th className="p-3">Reference</th>
                    <th className="p-3">Status</th>
                    <th className="p-3">Amount</th>
                    <th className="p-3">Created</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order.id} className="border-b last:border-0">
                      <td className="p-3 font-mono font-semibold">{order.trackingReference}</td>
                      <td className="p-3">{order.status}</td>
                      <td className="p-3">
                        {order.quotedAmount == null
                          ? "Quote required"
                          : `$${order.quotedAmount.toFixed(2)}`}
                      </td>
                      <td className="p-3">{new Date(order.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {!orders.length && (
                <p className="py-8 text-center text-gray-500">No orders have been recorded yet.</p>
              )}
            </div>
          </section>
        </div>
      </main>
    </SiteChrome>
  );
}
