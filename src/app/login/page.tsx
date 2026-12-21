"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Lock,
  Mail,
  Eye,
  EyeOff,
  ShieldCheck,
  AlertCircle,
  ArrowRight,
  UserCheck,
} from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Sign-in failed. Please check your credentials.");
        return;
      }

      router.push("/dashboard");
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function fillDemoAccount(type: "passenger" | "admin") {
    setError(null);
    if (type === "passenger") {
      setEmail("passenger@railreserve.in");
      setPassword("Passenger@123");
    } else {
      setEmail("admin@railreserve.in");
      setPassword("Admin@123");
    }
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <div className="grid gap-8 lg:grid-cols-5 items-start">
        {/* Left Info Panel */}
        <div className="lg:col-span-2 rounded-2xl bg-[#0F2942] p-7 text-white shadow-md">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-amber-300">
            <ShieldCheck className="h-4 w-4" />
            <span>Secure Portal Access</span>
          </div>
          <h1 className="mt-4 text-2xl font-bold tracking-tight">
            Sign in to RailReserve
          </h1>
          <p className="mt-2 text-sm text-slate-300 leading-relaxed">
            Access your passenger profile, saved co-passenger list, and
            identity-assured railway reservation workflow.
          </p>

          <div className="mt-6 space-y-3 border-t border-white/15 pt-5 text-xs text-slate-200">
            <div className="flex items-start gap-2.5">
              <Lock className="h-4 w-4 text-amber-300 shrink-0 mt-0.5" />
              <span>
                Credentials are verified against salted bcrypt hashes and
                protected with HTTP-only signed session cookies.
              </span>
            </div>
            <div className="flex items-start gap-2.5">
              <UserCheck className="h-4 w-4 text-emerald-300 shrink-0 mt-0.5" />
              <span>
                All sign-in attempts are recorded in the security audit log for
                accountability.
              </span>
            </div>
          </div>

          <div className="mt-6 rounded-xl border border-white/15 bg-white/5 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-amber-300">
              Academic Demo Accounts
            </p>
            <p className="mt-1 text-xs text-slate-300">
              Click below to auto-fill seeded prototype credentials:
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => fillDemoAccount("passenger")}
                className="rounded-lg bg-white/15 px-3 py-1.5 text-xs font-medium text-white hover:bg-white/25 transition-colors cursor-pointer"
              >
                Fill Demo Passenger
              </button>
              <button
                type="button"
                onClick={() => fillDemoAccount("admin")}
                className="rounded-lg bg-amber-500/20 border border-amber-400/40 px-3 py-1.5 text-xs font-medium text-amber-200 hover:bg-amber-500/30 transition-colors cursor-pointer"
              >
                Fill Demo Admin
              </button>
            </div>
          </div>
        </div>

        {/* Right Login Form */}
        <div className="lg:col-span-3 rounded-2xl border border-slate-200 bg-white p-7 sm:p-8 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900">Account Sign In</h2>
          <p className="mt-1 text-sm text-slate-500">
            Enter your registered email and password to continue.
          </p>

          {error && (
            <div
              role="alert"
              className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-800"
            >
              <AlertCircle className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-slate-700"
              >
                Email Address
              </label>
              <div className="relative mt-1.5">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F2942] focus:outline-none focus:ring-2 focus:ring-[#0F2942]/15"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-slate-700"
              >
                Password
              </label>
              <div className="relative mt-1.5">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-11 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F2942] focus:outline-none focus:ring-2 focus:ring-[#0F2942]/15"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F2942] px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#173B5E] disabled:opacity-60 transition-colors cursor-pointer"
            >
              <span>{loading ? "Signing in..." : "Sign In"}</span>
              {!loading && <ArrowRight className="h-4 w-4" />}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-600">
            New to RailReserve?{" "}
            <Link
              href="/register"
              className="font-semibold text-[#0F2942] hover:underline"
            >
              Create a passenger account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
