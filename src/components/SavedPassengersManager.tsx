"use client";

import { useState } from "react";
import { UserPlus, Trash2, Users, AlertCircle } from "lucide-react";

export interface SavedPassengerItem {
  id: string;
  fullName: string;
  age: number;
  gender: string;
  berthPreference: string;
  isSeniorCitizen: boolean;
}

export function SavedPassengersManager({
  initialPassengers,
}: {
  initialPassengers: SavedPassengerItem[];
}) {
  const [passengers, setPassengers] =
    useState<SavedPassengerItem[]>(initialPassengers);
  const [fullName, setFullName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("MALE");
  const [berthPreference, setBerthPreference] = useState("NO_PREFERENCE");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/profile/passengers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          age: Number(age),
          gender,
          berthPreference,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not add passenger.");
        return;
      }
      setPassengers((prev) => [data.passenger, ...prev]);
      setFullName("");
      setAge("");
      setGender("MALE");
      setBerthPreference("NO_PREFERENCE");
    } catch {
      setError("Network error while saving passenger.");
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id: string) {
    const res = await fetch(`/api/profile/passengers/${id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setPassengers((prev) => prev.filter((p) => p.id !== id));
    }
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-[#0F2942]">
            <Users className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Saved Co-Passengers
            </h2>
            <p className="text-xs text-slate-500">
              Reduces repetitive data entry during ticket booking.
            </p>
          </div>
        </div>
        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
          {passengers.length} saved
        </span>
      </div>

      {error && (
        <div className="mt-4 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <form
        onSubmit={handleAdd}
        className="mt-5 grid gap-3 sm:grid-cols-5 items-end rounded-xl bg-slate-50 border border-slate-200 p-4"
      >
        <div className="sm:col-span-2">
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Full Name
          </label>
          <input
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Passenger name"
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-[#0F2942] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Age
          </label>
          <input
            type="number"
            required
            min={1}
            max={120}
            value={age}
            onChange={(e) => setAge(e.target.value)}
            placeholder="Age"
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-[#0F2942] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Gender &amp; Berth
          </label>
          <div className="flex gap-1.5">
            <select
              value={gender}
              onChange={(e) => setGender(e.target.value)}
              className="w-1/2 rounded-lg border border-slate-300 bg-white px-2 py-2 text-xs focus:border-[#0F2942] focus:outline-none"
            >
              <option value="MALE">Male</option>
              <option value="FEMALE">Female</option>
              <option value="OTHER">Other</option>
            </select>
            <select
              value={berthPreference}
              onChange={(e) => setBerthPreference(e.target.value)}
              className="w-1/2 rounded-lg border border-slate-300 bg-white px-2 py-2 text-xs focus:border-[#0F2942] focus:outline-none"
            >
              <option value="NO_PREFERENCE">Any</option>
              <option value="LOWER">Lower</option>
              <option value="MIDDLE">Middle</option>
              <option value="UPPER">Upper</option>
              <option value="SIDE_LOWER">Side Lower</option>
              <option value="SIDE_UPPER">Side Upper</option>
            </select>
          </div>
        </div>
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#0F2942] px-3 py-2 text-sm font-medium text-white hover:bg-[#173B5E] disabled:opacity-60 transition-colors cursor-pointer"
        >
          <UserPlus className="h-4 w-4" />
          <span>{loading ? "Saving..." : "Add"}</span>
        </button>
      </form>

      <div className="mt-4 divide-y divide-slate-100">
        {passengers.length === 0 ? (
          <p className="py-4 text-center text-sm text-slate-500">
            No saved co-passengers yet. Add one above for faster booking.
          </p>
        ) : (
          passengers.map((p) => (
            <div
              key={p.id}
              className="flex items-center justify-between py-3 text-sm"
            >
              <div>
                <span className="font-medium text-slate-900">{p.fullName}</span>
                <span className="ml-2 text-xs text-slate-500">
                  {p.age} yrs • {p.gender} • {p.berthPreference.replace("_", " ")}
                </span>
                {p.isSeniorCitizen && (
                  <span className="ml-2 rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-medium text-amber-800">
                    Senior Citizen
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() => handleDelete(p.id)}
                aria-label={`Remove ${p.fullName}`}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600 transition-colors cursor-pointer"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
