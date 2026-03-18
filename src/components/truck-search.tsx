"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

import { truckListings, type TruckListing } from "@/lib/truck-data";
import { formatUsd } from "@/lib/format";
import { dealership } from "@/lib/dealership";

function filterTrucks(query: string): TruckListing[] {
  const q = query.trim().toLowerCase();
  if (!q) return truckListings;

  return truckListings.filter((truck) => {
    const haystack = [
      truck.make,
      truck.model,
      truck.title,
      truck.stockNumber,
      truck.description,
      truck.engine,
      truck.transmission,
      truck.location,
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(q);
  });
}

export function TruckSearch() {
  const [query, setQuery] = useState("");

  const results = useMemo(() => filterTrucks(query), [query]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
            Search trucks
          </h1>
          <p className="mt-1 text-sm text-muted">
            Instantly filter by make, model, stock number, or keyword.
          </p>
        </div>
        <p className="text-xs font-semibold text-muted">
          {results.length} matching {results.length === 1 ? "truck" : "trucks"}
        </p>
      </div>

      <div className="mt-4">
        <label className="flex items-center gap-2 rounded-2xl border border-border bg-white px-4 py-3 text-xs font-semibold text-muted">
          <span className="whitespace-nowrap">Search</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Try “Cascadia”, “IH-FTL-2101”, or “Peterbilt 579”…"
            className="h-8 w-full flex-1 border-0 bg-transparent text-sm font-semibold text-slate-950 placeholder:text-muted focus:outline-none"
          />
        </label>
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {results.map((t) => {
          const image = t.images[0];
          return (
            <motion.div
              key={t.id}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
            >
              <div className="group relative overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                <Link
                  href={`/inventory/${t.id}`}
                  aria-label={`View details for ${t.title}`}
                  className="block"
                >
                  <div className="relative aspect-[16/10] bg-card-2">
                    {image ? (
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover transition duration-300 group-hover:scale-[1.02]"
                        priority={t.id === "t-001"}
                      />
                    ) : null}

                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent" />

                    <div className="absolute left-3 top-3">
                      <span className="inline-flex items-center rounded-full border border-white/15 bg-white/90 px-3 py-1 text-[11px] font-extrabold text-slate-950">
                        Stock #{t.stockNumber}
                      </span>
                    </div>

                    <div className="absolute right-3 top-3">
                      <span className="inline-flex items-center rounded-full bg-sky-500/95 px-3 py-1 text-[11px] font-extrabold text-white shadow-sm">
                        est. {formatUsd(t.monthlyEstimate)}/mo
                      </span>
                    </div>

                    {t.availability ? (
                      <div className="absolute bottom-3 left-3">
                        <span
                          className={[
                            "inline-flex items-center rounded-full px-3 py-1 text-[11px] font-extrabold shadow-sm",
                            t.availability === "On hold"
                              ? "bg-amber-400/95 text-slate-950"
                              : t.availability === "Recently added"
                                ? "bg-indigo-400/95 text-white"
                                : "bg-emerald-400/95 text-slate-950",
                          ].join(" ")}
                        >
                          {t.availability}
                        </span>
                      </div>
                    ) : null}
                  </div>

                  <div className="p-5">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs font-semibold text-sky-700">
                          {t.year} · {t.make} · {t.model}
                        </p>
                        <h2 className="mt-1 text-lg font-extrabold tracking-tight text-slate-950 transition group-hover:underline">
                          {t.title}
                        </h2>
                      </div>
                      <p className="text-base font-extrabold text-slate-950 tabular-nums">
                        {formatUsd(t.price)}
                      </p>
                    </div>

                    <div className="mt-3 grid gap-1 text-xs text-muted">
                      <p>
                        <span className="font-semibold text-slate-700">
                          Engine
                        </span>{" "}
                        {t.engine}
                      </p>
                      <p>
                        <span className="font-semibold text-slate-700">
                          Transmission
                        </span>{" "}
                        {t.transmission}
                      </p>
                      <p className="pt-1">
                        <span className="font-semibold text-slate-700">
                          Location
                        </span>{" "}
                        {t.location}
                      </p>
                    </div>
                  </div>
                </Link>

                <div className="border-t border-border bg-white p-4">
                  <div className="flex items-center gap-3">
                    <Link
                      href={`/inventory/${t.id}#contact`}
                      className="inline-flex flex-1 items-center justify-center rounded-lg bg-slate-950 px-3 py-2 text-xs font-extrabold text-white shadow-sm transition hover:bg-slate-900"
                    >
                      Request info
                    </Link>
                    <Link
                      href={`/financing?price=${encodeURIComponent(
                        String(t.price),
                      )}`}
                      className="inline-flex items-center justify-center rounded-lg border border-border bg-white px-3 py-2 text-xs font-extrabold text-slate-950 shadow-sm transition hover:bg-slate-50"
                    >
                      Financing
                    </Link>
                  </div>

                  <div className="mt-3 text-[11px] font-semibold text-muted">
                    Call{" "}
                    <a
                      className="text-slate-950 hover:underline"
                      href={`tel:${dealership.phoneE164}`}
                    >
                      {dealership.phoneDisplay}
                    </a>{" "}
                    to confirm availability.
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

