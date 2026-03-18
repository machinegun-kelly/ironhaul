import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { formatNumber, formatUsd } from "@/lib/format";
import { truckListings } from "@/lib/truck-data";
import { TruckGallery } from "@/components/truck-gallery";
import { DealerContactForm } from "@/components/dealer-contact-form";
import { dealership } from "@/lib/dealership";
import { buildTruckJsonLd, buildTruckOpenGraph } from "@/lib/seo";

export async function generateStaticParams() {
  return truckListings.map((t) => ({ id: t.id }));
}

export function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  return params.then(({ id }) => {
    const truck = truckListings.find((t) => t.id === id);
    if (!truck) return { title: "Truck Not Found" };
    const image = truck.images[0];
    return {
      title: truck.title,
      description: `${truck.year} ${truck.make} ${truck.model}`,
      openGraph: buildTruckOpenGraph({
        id: truck.id,
        title: truck.title,
        description: truck.description,
        image,
      }),
    };
  });
}

export default async function TruckDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const truck = truckListings.find((t) => t.id === id);
  if (!truck) notFound();

  const image = truck.images[0];
  const jsonLd = buildTruckJsonLd({
    id: truck.id,
    title: truck.title,
    year: truck.year,
    make: truck.make,
    model: truck.model,
    price: truck.price,
    stockNumber: truck.stockNumber,
    mileage: truck.mileage,
    location: truck.location,
    image,
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="flex items-center justify-between gap-4">
        <Link href="/inventory" className="text-sm font-semibold text-sky-700">
          ← Back to inventory
        </Link>
        <div className="flex items-center gap-3">
          <Link
            href={`tel:${dealership.phoneE164}`}
            className="hidden rounded-lg bg-slate-950 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-900 sm:inline-flex"
          >
            Call {dealership.phoneDisplay}
          </Link>
          <Link
            href="/contact"
            className="hidden rounded-lg border border-border bg-white px-4 py-2 text-sm font-semibold text-slate-950 shadow-sm transition hover:bg-slate-50 sm:inline-flex"
          >
            Contact sales
          </Link>
        </div>
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-2">
        {/* Left: image gallery */}
        <TruckGallery images={truck.images} />

        {/* Right: title, price, specs */}
        <div className="space-y-6">
          <p className="text-sm font-semibold text-sky-700">
            {truck.year} · {truck.make} · {truck.location}
          </p>
          <h1 className="mt-2 text-balance text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            {truck.title}
          </h1>

          <div className="flex flex-wrap items-center gap-3">
            {truck.availability ? (
              <span
                className={[
                  "inline-flex items-center rounded-full px-3 py-1 text-xs font-extrabold shadow-sm",
                  truck.availability === "On hold"
                    ? "bg-amber-400/95 text-slate-950"
                    : truck.availability === "Recently added"
                      ? "bg-indigo-400/95 text-white"
                      : "bg-emerald-400/95 text-slate-950",
                ].join(" ")}
              >
                {truck.availability}
              </span>
            ) : null}
            {truck.lastUpdatedLabel ? (
              <span className="text-xs font-semibold text-muted">
                {truck.lastUpdatedLabel}
              </span>
            ) : null}
          </div>

          <div className="mt-5 flex flex-wrap items-baseline gap-x-6 gap-y-2">
            <p className="text-2xl font-extrabold tracking-tight text-slate-950">
              {formatUsd(truck.price)}
            </p>
            <p className="text-sm font-semibold text-muted">
              est. {formatUsd(truck.monthlyEstimate)}/mo ·{" "}
              {formatNumber(truck.mileage)} miles
            </p>
          </div>

          <dl className="grid gap-3 rounded-2xl border border-border bg-card p-5 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-semibold text-muted">Year</dt>
              <dd className="mt-1 text-sm font-semibold text-slate-950">
                {truck.year}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-muted">Make</dt>
              <dd className="mt-1 text-sm font-semibold text-slate-950">
                {truck.make}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-muted">Model</dt>
              <dd className="mt-1 text-sm font-semibold text-slate-950">
                {truck.model}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-muted">Engine</dt>
              <dd className="mt-1 text-sm font-semibold text-slate-950">
                {truck.engine}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-muted">Transmission</dt>
              <dd className="mt-1 text-sm font-semibold text-slate-950">
                {truck.transmission}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-muted">Mileage</dt>
              <dd className="mt-1 text-sm font-semibold text-slate-950">
                {formatNumber(truck.mileage)} miles
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-muted">Stock Number</dt>
              <dd className="mt-1 text-sm font-semibold text-slate-950">
                {truck.stockNumber}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-muted">Location</dt>
              <dd className="mt-1 text-sm font-semibold text-slate-950">
                {truck.location}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Description & contact form */}
      <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1.5fr),minmax(0,1fr)]">
        <section className="space-y-4">
          <div>
            <h2 className="text-sm font-extrabold tracking-tight text-slate-950">
              Description
            </h2>
            <p className="mt-2 text-sm text-muted">{truck.description}</p>
          </div>
        </section>

        <section
          id="contact"
          className="rounded-2xl border border-border bg-card p-6"
        >
          <h2 className="text-sm font-extrabold tracking-tight text-slate-950">
            Contact dealer
          </h2>
          <p className="mt-2 text-xs text-muted">
            Ask a question about this {truck.year} {truck.make} {truck.model} or
            request a call back.
          </p>

          <div className="mt-4 rounded-xl border border-border bg-white/70 p-3">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs font-semibold text-slate-950">
                Fastest response: call{" "}
                <a
                  className="font-extrabold text-sky-700 hover:underline"
                  href={`tel:${dealership.phoneE164}`}
                >
                  {dealership.phoneDisplay}
                </a>
              </p>
              <p className="text-[11px] font-semibold text-muted">
                We confirm availability before you travel.
              </p>
            </div>
          </div>

          <DealerContactForm
            truckId={truck.id}
            stockNumber={truck.stockNumber}
            truckLabel={truck.title}
          />
        </section>
      </div>
    </div>
  );
}

