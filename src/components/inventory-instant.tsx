"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

import { truckListings, type TruckListing } from "@/lib/truck-data";
import { formatUsd } from "@/lib/format";
import { dealership } from "@/lib/dealership";

const PAGE_SIZE = 6;

const allMakes = Array.from(new Set(truckListings.map((t) => t.make))).sort(
  (a, b) => a.localeCompare(b),
);

function normalize(input: string) {
  return input.trim().toLowerCase();
}

function filterTrucks({
  q,
  make,
}: {
  q: string;
  make: string;
}): TruckListing[] {
  const query = normalize(q);
  const selectedMake = normalize(make);

  return truckListings.filter((truck) => {
    if (selectedMake && normalize(truck.make) !== selectedMake) return false;
    if (!query) return true;

    const haystack = [
      truck.title,
      truck.make,
      truck.model,
      truck.stockNumber,
      truck.engine,
      truck.transmission,
      truck.location,
      truck.description,
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(query);
  });
}

export function InventoryInstant({
  initialQ,
  initialMake,
  initialPage,
}: {
  initialQ?: string;
  initialMake?: string;
  initialPage?: number;
}) {
  const [q, setQ] = useState(initialQ ?? "");
  const [make, setMake] = useState(initialMake ?? "");
  const [page, setPage] = useState(Math.max(1, initialPage ?? 1));

  const filtered = useMemo(() => filterTrucks({ q, make }), [q, make]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);

  const pageItems = filtered.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );

  const makeLabel = make.trim() ? make : "All makes";
  const queryLabel = q.trim() ? `“${q.trim()}”` : null;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-950">
            Inventory
          </h1>
          <p className="mt-1 text-sm text-muted">
            Showing {pageItems.length} of {filtered.length} trucks ·{" "}
            <span className="font-semibold">{makeLabel}</span>
            {queryLabel ? (
              <>
                {" "}
                · search: <span className="font-semibold">{queryLabel}</span>
              </>
            ) : null}
          </p>
        </div>

        <Link
          href="/sell-your-truck"
          className="inline-flex items-center justify-center rounded-lg border border-border bg-white px-4 py-2 text-sm font-semibold text-slate-950 shadow-sm transition hover:bg-slate-50"
        >
          Sell Your Truck
        </Link>
      </div>

      {/* Filters (instant) */}
      <div className="mt-6 grid gap-3 sm:grid-cols-[minmax(0,2fr),minmax(0,1.25fr),auto]">
        <label className="flex items-center gap-2 rounded-xl border border-border bg-white px-3 py-2 text-xs font-semibold text-muted">
          <span className="whitespace-nowrap">Search</span>
          <input
            type="search"
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setPage(1);
            }}
            placeholder="Make, model, stock #…"
            className="h-8 w-full flex-1 border-0 bg-transparent text-sm font-semibold text-slate-950 placeholder:text-muted focus:outline-none"
          />
        </label>

        <label className="flex items-center gap-2 rounded-xl border border-border bg-white px-3 py-2 text-xs font-semibold text-muted">
          <span className="whitespace-nowrap">Make</span>
          <select
            value={make}
            onChange={(e) => {
              setMake(e.target.value);
              setPage(1);
            }}
            className="h-8 w-full flex-1 border-0 bg-transparent text-sm font-semibold text-slate-950 focus:outline-none"
          >
            <option value="">All</option>
            {allMakes.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </label>

        <button
          type="button"
          onClick={() => {
            setQ("");
            setMake("");
            setPage(1);
          }}
          className="inline-flex h-10 items-center justify-center rounded-xl bg-white px-4 text-sm font-semibold text-slate-950 shadow-sm ring-1 ring-border transition hover:bg-slate-50"
        >
          Reset
        </button>
      </div>

      {/* Grid */}
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {pageItems.length === 0 ? (
          <div className="col-span-full rounded-2xl border border-border bg-card p-6 text-center">
            <p className="text-sm font-semibold text-slate-950">No results</p>
            <p className="mt-1 text-sm text-muted">
              Try a different make or keyword.
            </p>
          </div>
        ) : (
          pageItems.map((t) => {
            const image = t.images[0];
            return (
              <motion.div
                key={t.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.28 }}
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
                            {t.year} · {t.make}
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
          })
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 ? (
        <motion.div
          className="mt-8 flex items-center justify-between gap-4 border-t border-border pt-4 text-sm text-muted"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div>
            Page{" "}
            <span className="font-semibold text-slate-950">
              {safePage} / {totalPages}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setPage(safePage - 1)}
              className="inline-flex items-center justify-center rounded-lg border border-border bg-white px-3 py-1 text-xs font-semibold text-slate-950 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
            >
              Previous
            </button>
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setPage(safePage + 1)}
              className="inline-flex items-center justify-center rounded-lg border border-border bg-white px-3 py-1 text-xs font-semibold text-slate-950 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
            >
              Next
            </button>
          </div>
        </motion.div>
      ) : null}
    </div>
  );
}

