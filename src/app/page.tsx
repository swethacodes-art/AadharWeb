import Link from "next/link";
import {
  ShieldCheck,
  Train,
  Lock,
  FileCheck2,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { getSessionUser } from "@/lib/auth";

export default async function HomePage() {
  const user = await getSessionUser();

  return (
    <div className="bg-gradient-to-b from-[#0F2942] via-[#133353] to-slate-50">
      {/* Hero Section */}
      <section className="mx-auto max-w-6xl px-4 pt-14 pb-20 text-white">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-medium text-amber-200 mb-6">
            <ShieldCheck className="h-4 w-4 text-amber-300" />
            <span>Identity-Assured Railway Reservation Prototype</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight">
            Railway Ticket Booking System{" "}
            <span className="text-amber-300">Using Aadhaar</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-200 leading-relaxed">
            A secure, transparent, and user-friendly reservation workflow
            combining passenger account protection, consent-driven Aadhaar
            verification (with alternative ID support), train search, and
            e-ticket generation.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {user ? (
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-md hover:bg-amber-400 transition-colors"
              >
                <span>Go to Passenger Dashboard</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-md hover:bg-amber-400 transition-colors"
                >
                  <span>Sign In to Portal</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/register"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/20 transition-colors"
                >
                  <span>Create Passenger Account</span>
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Architecture & Privacy Pillars */}
      <section className="mx-auto max-w-6xl px-4 pb-16 -mt-6">
        <div className="grid gap-5 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-[#0F2942] mb-4">
              <Lock className="h-5 w-5" />
            </div>
            <h2 className="text-base font-semibold text-slate-900">
              Salted Credential Security
            </h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Passwords are stored strictly as salted bcrypt hashes—never in
              plain text. Sessions use HTTP-only signed tokens with audit
              logging.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700 mb-4">
              <FileCheck2 className="h-5 w-5" />
            </div>
            <h2 className="text-base font-semibold text-slate-900">
              Data Minimization &amp; Consent
            </h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Raw Aadhaar numbers, OTPs, and biometrics are never stored. Only
              explicitly consented verification references and alternative IDs
              are recorded.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-50 text-amber-700 mb-4">
              <Train className="h-5 w-5" />
            </div>
            <h2 className="text-base font-semibold text-slate-900">
              Modular Reservation Workflow
            </h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Built in phases: Phase 1 establishes authentication, saved
              co-passenger profiles, and audit logs before connecting search,
              Aadhaar gateway, and payments.
            </p>
          </div>
        </div>

        {/* Phase Status Strip */}
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
            Implementation Roadmap
          </h3>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 text-sm">
            <div className="flex items-center gap-2.5 rounded-lg bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 text-emerald-900 font-medium">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
              <span>Phase 1: Auth &amp; Profiles (Active)</span>
            </div>
            <div className="flex items-center gap-2.5 rounded-lg bg-slate-50 border border-slate-200 px-3.5 py-2.5 text-slate-600">
              <span className="h-2 w-2 rounded-full bg-slate-400 shrink-0" />
              <span>Phase 2: Aadhaar &amp; Alt-ID Gateway</span>
            </div>
            <div className="flex items-center gap-2.5 rounded-lg bg-slate-50 border border-slate-200 px-3.5 py-2.5 text-slate-600">
              <span className="h-2 w-2 rounded-full bg-slate-400 shrink-0" />
              <span>Phase 3: Train Search &amp; Booking</span>
            </div>
            <div className="flex items-center gap-2.5 rounded-lg bg-slate-50 border border-slate-200 px-3.5 py-2.5 text-slate-600">
              <span className="h-2 w-2 rounded-full bg-slate-400 shrink-0" />
              <span>Phase 4: Payment, PNR &amp; Admin</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
