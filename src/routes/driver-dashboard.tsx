import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { SiteChrome } from "@/components/site-chrome";
import { currentUser, getMyDriverAssignments, logout, setDriverAvailability } from "@/functions";

export const Route = createFileRoute("/driver-dashboard")({ component: DriverDashboard });

function DriverDashboard() {
  const [assignments, setAssignments] = useState<
    Awaited<ReturnType<typeof getMyDriverAssignments>>
  >([]);
  const [name, setName] = useState("Driver");
  const [availability, setAvailability] = useState<"offline" | "available" | "busy">("offline");
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    void Promise.all([getMyDriverAssignments(), currentUser()])
      .then(([rows, user]) => {
        setAssignments(rows);
        if (user) setName(user.fullName);
      })
      .catch(() => setError("Please sign in with a driver account to view assignments."));
  }, []);
  async function changeAvailability(value: "offline" | "available" | "busy") {
    setAvailability(value);
    try {
      await setDriverAvailability({ data: { availability: value } });
    } catch {
      setError("Availability could not be updated.");
    }
  }
  return (
    <SiteChrome>
      <main className="min-h-screen bg-[#fdfaf3] px-6 py-32">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap justify-between gap-4">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#d4af37]">
                Driver dashboard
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
          <section className="mt-10 rounded-2xl bg-white p-6 shadow-sm border border-[#d4af37]/20">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-[#1a3c2f]">Availability</h2>
                <p className="text-sm text-gray-500">
                  Set whether you can receive delivery assignments.
                </p>
              </div>
              <select
                value={availability}
                onChange={(event) =>
                  void changeAvailability(event.target.value as typeof availability)
                }
                className="rounded-lg border border-gray-200 px-4 py-3"
              >
                <option value="offline">Offline</option>
                <option value="available">Available</option>
                <option value="busy">Busy</option>
              </select>
            </div>
          </section>
          <section className="mt-8 rounded-2xl bg-white p-6 shadow-sm border border-[#d4af37]/20">
            <h2 className="text-xl font-bold text-[#1a3c2f]">Assigned deliveries</h2>
            <div className="mt-4 space-y-3">
              {assignments.map((assignment) => (
                <div key={assignment.id} className="rounded-xl border border-gray-100 p-4">
                  <div className="flex justify-between gap-3">
                    <p className="font-semibold text-[#1a3c2f]">
                      Assignment {assignment.id.slice(0, 8)}
                    </p>
                    <span className="text-sm font-bold text-[#8a6f12]">
                      {assignment.assignmentStatus}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-gray-500">Order ID: {assignment.orderId}</p>
                </div>
              ))}
              {!assignments.length && (
                <p className="py-8 text-center text-gray-500">No deliveries are assigned to you.</p>
              )}
            </div>
          </section>
        </div>
      </main>
    </SiteChrome>
  );
}
