import { redirect } from "next/navigation";
import {
  ShieldAlert,
  ShieldCheck,
  UserCircle2,
  Activity,
  Phone,
  Mail,
} from "lucide-react";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { SavedPassengersManager } from "@/components/SavedPassengersManager";

export default async function DashboardPage() {
  const user = await getSessionUser();
  if (!user) {
    redirect("/login");
  }

  const [savedPassengers, recentAudits] = await Promise.all([
    prisma.savedPassenger.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
    }),
    prisma.auditLog.findMany({
      where: { actorUserId: user.id },
      orderBy: { createdAt: "desc" },
      take: 6,
    }),
  ]);

  const latestVerification = user.verifications[0];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 space-y-6">
      {/* Top Account Summary */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0F2942] text-white shrink-0">
            <UserCircle2 className="h-7 w-7" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl font-bold text-slate-900">{user.name}</h1>
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                  user.role === "ADMIN"
                    ? "bg-purple-100 text-purple-800"
                    : "bg-blue-100 text-blue-800"
                }`}
              >
                {user.role}
              </span>
            </div>
            <div className="mt-1 flex flex-wrap items-center gap-4 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1">
                <Mail className="h-3.5 w-3.5" />
                {user.email}
              </span>
              <span className="inline-flex items-center gap-1">
                <Phone className="h-3.5 w-3.5" />
                +91 {user.phone}
              </span>
            </div>
          </div>
        </div>

        {/* Identity Verification Status Badge */}
        <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm">
          {latestVerification?.status === "VERIFIED" ? (
            <div className="flex items-center gap-2 text-emerald-700 font-medium">
              <ShieldCheck className="h-5 w-5 text-emerald-600" />
              <span>
                Identity Verified ({latestVerification.maskedIdentifier})
              </span>
            </div>
          ) : (
            <div className="flex items-center gap-2 text-amber-800">
              <ShieldAlert className="h-5 w-5 text-amber-600 shrink-0" />
              <div>
                <p className="font-semibold text-xs">
                  Identity Verification Pending
                </p>
                <p className="text-[11px] text-slate-500">
                  Aadhaar / Alternative ID Gateway arrives in Phase 2
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Saved Co-Passengers */}
        <div className="lg:col-span-2">
          <SavedPassengersManager initialPassengers={savedPassengers} />
        </div>

        {/* Security & Audit Activity */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
              <Activity className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Security Audit Log
              </h2>
              <p className="text-xs text-slate-500">
                Recent account &amp; session events
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {recentAudits.length === 0 ? (
              <p className="text-xs text-slate-500">No events recorded yet.</p>
            ) : (
              recentAudits.map((log) => (
                <div
                  key={log.id}
                  className="rounded-lg border border-slate-100 bg-slate-50 px-3 py-2 text-xs"
                >
                  <div className="flex items-center justify-between font-medium text-slate-800">
                    <span>{log.action}</span>
                    <span className="text-[11px] text-slate-400">
                      {new Date(log.createdAt).toLocaleTimeString()}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-500">
                    {log.resourceType} • IP {log.ipAddress || "127.0.0.1"}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
