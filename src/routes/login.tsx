import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";

import { login, registerCustomer } from "@/functions";

export const Route = createFileRoute("/login")({ component: LoginPage });

function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [mode, setMode] = useState<"signin" | "register">("signin");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    if (mode === "register" && password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    setBusy(true);
    try {
      const user =
        mode === "register"
          ? await registerCustomer({ data: { fullName, email, phone, password } })
          : await login({ data: { email, password } });
      const destination =
        user.role === "ADMIN"
          ? "/admin"
          : user.role === "DRIVER"
            ? "/driver-dashboard"
            : "/customer-dashboard";
      await navigate({ to: destination });
    } catch (caught) {
      const responseMessage = await readableServerError(caught);
      setError(
        mode === "register"
          ? responseMessage ||
              "We could not create your account. Please check your details and try again."
          : responseMessage === "Account inactive"
            ? "Your account is inactive. Please contact Dash Delivery."
            : responseMessage === "Too many login attempts"
              ? "Too many sign-in attempts. Please wait and try again."
              : "We could not sign you in. Check your email and password and try again.",
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#fdfaf3] px-6 py-20">
      <div className="mx-auto max-w-md rounded-2xl bg-white p-8 shadow-sm border border-[#d4af37]/20">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#d4af37]">Dash Delivery</p>
        <h1 className="mt-3 text-3xl font-bold text-[#1a3c2f]">
          {mode === "signin" ? "Sign in" : "Create your account"}
        </h1>
        <p className="mt-2 text-sm text-gray-600">Access your delivery workspace.</p>
        <div className="mt-6 grid grid-cols-2 rounded-lg bg-[#fdfaf3] p-1 text-sm font-semibold">
          <button
            type="button"
            onClick={() => {
              setMode("signin");
              setError(null);
            }}
            className={`rounded-md px-3 py-2 ${mode === "signin" ? "bg-white text-[#1a3c2f] shadow-sm" : "text-gray-500"}`}
          >
            Sign in
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("register");
              setError(null);
            }}
            className={`rounded-md px-3 py-2 ${mode === "register" ? "bg-white text-[#1a3c2f] shadow-sm" : "text-gray-500"}`}
          >
            Register
          </button>
        </div>
        <form onSubmit={submit} className="mt-6 space-y-5">
          {mode === "register" && (
            <>
              <label className="block text-sm font-medium text-[#202b38]">
                Full name
                <input
                  required
                  value={fullName}
                  onChange={(event) => setFullName(event.target.value)}
                  className="mt-2 w-full rounded-lg border border-gray-200 px-3 py-3"
                />
              </label>
              <label className="block text-sm font-medium text-[#202b38]">
                Phone number
                <input
                  required
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  className="mt-2 w-full rounded-lg border border-gray-200 px-3 py-3"
                />
              </label>
            </>
          )}
          <label className="block text-sm font-medium text-[#202b38]">
            Email
            <input
              required
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="mt-2 w-full rounded-lg border border-gray-200 px-3 py-3"
            />
          </label>
          <label className="block text-sm font-medium text-[#202b38]">
            Password
            <div className="relative mt-2">
              <input
                required
                minLength={12}
                type={showPassword ? "text" : "password"}
                autoComplete={mode === "signin" ? "current-password" : "new-password"}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="w-full rounded-lg border border-gray-200 px-3 py-3 pr-20"
              />
              <button
                type="button"
                onClick={() => setShowPassword((visible) => !visible)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#1a3c2f]"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
            {mode === "register" && (
              <span className="mt-1 block text-xs text-gray-500">Use at least 12 characters.</span>
            )}
          </label>
          {mode === "register" && (
            <label className="block text-sm font-medium text-[#202b38]">
              Confirm password
              <input
                required
                minLength={12}
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                className="mt-2 w-full rounded-lg border border-gray-200 px-3 py-3"
              />
            </label>
          )}
          {error && (
            <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
              {error}
            </p>
          )}
          <button
            disabled={busy}
            className="w-full rounded-full bg-[#d4af37] px-5 py-3 font-bold text-[#1a3c2f] disabled:opacity-50"
          >
            {busy ? "Please wait…" : mode === "signin" ? "Sign in" : "Create account"}
          </button>
        </form>
      </div>
    </main>
  );
}

async function readableServerError(error: unknown): Promise<string> {
  if (error instanceof Response) return await error.text();
  if (error && typeof error === "object" && "message" in error) {
    const message = (error as { message?: unknown }).message;
    return typeof message === "string" && !message.includes("HTTPError") ? message : "";
  }
  return "";
}
