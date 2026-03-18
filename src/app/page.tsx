import Image from "next/image";
import Link from "next/link";

import { formatUsd } from "@/lib/format";
import { dealership } from "@/lib/dealership";
import { truckListings } from "@/lib/truck-data";

export default function HomePage({
  searchParams,
}: {
  searchParams?: { newsletter?: string };
}) {
  const featured = truckListings.slice(0, 6);
  const newsletterStatus = searchParams?.newsletter;
  const quickFilters = [
    { label: "Peterbilt", href: "/inventory?make=Peterbilt" },
    { label: "Kenworth", href: "/inventory?make=Kenworth" },
    { label: "Freightliner", href: "/inventory?make=Freightliner" },
    { label: "International", href: "/inventory?make=International" },
  ] as const;

  return (
    <div className="bg-white">
      {/* 1) Hero */}
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1711942179703-fce59b6afac6?fm=jpg&q=80&w=2400&auto=format&fit=crop"
            alt="Semi truck hero background"
            fill
            priority
            className="object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/70 to-slate-950/10" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-white/80">
              Modern marketplace · Used semi trucks
            </p>
            <h1 className="mt-3 text-balance text-4xl font-extrabold tracking-tight sm:text-6xl">
              Find Your Next Semi Truck
            </h1>
            <p className="mt-4 text-pretty text-base text-white/80 sm:text-lg">
              Browse fleet-maintained sleepers and day cabs with transparent
              pricing and dealership-grade listings.
            </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-center">
              <p className="text-xs font-extrabold text-white/90">Inspected</p>
              <p className="mt-1 text-xs text-white/70">
                Dealer-verified condition
              </p>
            </div>
            <div className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-center">
              <p className="text-xs font-extrabold text-white/90">Financing</p>
              <p className="mt-1 text-xs text-white/70">Fast approvals</p>
            </div>
            <div className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-center">
              <p className="text-xs font-extrabold text-white/90">Nationwide</p>
              <p className="mt-1 text-xs text-white/70">Delivery & pickup</p>
            </div>
          </div>

            <form
              action="/inventory"
              method="get"
              className="mt-8 flex flex-col gap-3 sm:flex-row"
            >
              <label className="flex-1">
                <span className="sr-only">Search inventory</span>
                <input
                  name="q"
                  placeholder="Search by make, model, or keyword…"
                  className="h-12 w-full rounded-xl border border-white/15 bg-white/10 px-4 text-sm font-semibold text-white placeholder:text-white/60 shadow-sm outline-none ring-0 backdrop-blur transition focus:border-sky-400/70 focus:bg-white/12"
                />
              </label>
              <button
                type="submit"
                className="inline-flex h-12 items-center justify-center rounded-xl bg-sky-500 px-5 text-sm font-extrabold text-white shadow-sm shadow-sky-500/20 transition hover:bg-sky-400"
              >
                Search
              </button>
              <Link
                href="/inventory"
                className="inline-flex h-12 items-center justify-center rounded-xl border border-white/15 bg-transparent px-5 text-sm font-extrabold text-white/90 transition hover:bg-white/5"
              >
                View all
              </Link>
            </form>
          </div>
        </div>
      </section>

      {/* 2) Quick filters */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-lg font-extrabold tracking-tight text-slate-950">
              Quick filters
            </h2>
            <p className="mt-1 text-sm text-muted">
              Jump straight to popular makes.
            </p>
          </div>
          <Link
            href="/inventory"
            className="text-sm font-semibold text-sky-700 hover:underline"
          >
            Browse all trucks →
          </Link>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {quickFilters.map((f) => (
            <Link
              key={f.label}
              href={f.href}
              className="inline-flex items-center justify-center rounded-xl border border-border bg-white px-4 py-3 text-sm font-extrabold text-slate-950 shadow-sm transition hover:bg-slate-50"
            >
              {f.label}
            </Link>
          ))}
        </div>
      </section>

      {/* 3) Featured trucks */}
      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-950">
              Featured Trucks
            </h2>
            <p className="mt-1 text-sm text-muted">
              Hand-picked listings with clean specs and bold photos.
            </p>
          </div>
          <Link
            href="/inventory"
            className="hidden text-sm font-semibold text-sky-700 hover:underline sm:inline"
          >
            View inventory →
          </Link>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((t) => {
            const image = t.images[0];
            return (
              <div
                key={t.id}
                className="group relative overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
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
                        <h3 className="mt-1 text-lg font-extrabold tracking-tight text-slate-950 transition group-hover:underline">
                          {t.title}
                        </h3>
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
          );
          })}
        </div>

        <div className="mt-6 sm:hidden">
          <Link
            href="/inventory"
            className="inline-flex w-full items-center justify-center rounded-xl bg-slate-950 px-5 py-3 text-sm font-extrabold text-white shadow-sm transition hover:bg-slate-900"
          >
            View Inventory
          </Link>
        </div>
      </section>

      {/* 4) Financing */}
      <section className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-8 rounded-2xl border border-border bg-white p-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold text-sky-700">
                Fast and Easy Financing
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950">
                Get approved quickly—then get back on the road.
              </h2>
              <p className="mt-3 text-sm text-muted sm:text-base">
                Flexible terms for owner-operators and small fleets. We’ll help
                you match a truck to a payment that makes sense.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/financing"
                  className="inline-flex items-center justify-center rounded-xl bg-slate-950 px-5 py-3 text-sm font-extrabold text-white shadow-sm transition hover:bg-slate-900"
                >
                  Explore financing
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-xl border border-border bg-white px-5 py-3 text-sm font-extrabold text-slate-950 shadow-sm transition hover:bg-slate-50"
                >
                  Talk to an expert
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-slate-950 p-6 text-white">
                <p className="text-sm font-extrabold">What you’ll need</p>
                <ul className="mt-4 grid gap-3 text-sm text-white/85">
                  <li className="rounded-xl bg-white/5 px-4 py-3 ring-1 ring-white/10">
                    Business info &amp; time in operation
                  </li>
                  <li className="rounded-xl bg-white/5 px-4 py-3 ring-1 ring-white/10">
                    Driver license &amp; proof of insurance
                  </li>
                  <li className="rounded-xl bg-white/5 px-4 py-3 ring-1 ring-white/10">
                    Down payment options
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5) About */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-950">
              Built like a dealership. Designed like modern software.
            </h2>
            <p className="mt-3 text-sm text-muted sm:text-base">
              We focus on clean listings, clear pricing, and fast navigation so
              you can compare trucks without the noise. Every featured truck
              includes highlights, key specs, and a layout optimized for mobile.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/about"
                className="inline-flex items-center justify-center rounded-xl border border-border bg-white px-5 py-3 text-sm font-extrabold text-slate-950 shadow-sm transition hover:bg-slate-50"
              >
                About us
              </Link>
              <Link
                href="/sell-your-truck"
                className="inline-flex items-center justify-center rounded-xl bg-sky-500 px-5 py-3 text-sm font-extrabold text-white shadow-sm shadow-sky-500/20 transition hover:bg-sky-400"
              >
                Sell your truck
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-border bg-card p-6">
                <p className="text-sm font-extrabold text-slate-950">
                  Inspected & ready
                </p>
                <p className="mt-2 text-sm text-muted">
                  Listings include the key details you need to buy with
                  confidence.
                </p>
              </div>
              <div className="rounded-2xl border border-border bg-card p-6">
                <p className="text-sm font-extrabold text-slate-950">
                  Transparent pricing
                </p>
                <p className="mt-2 text-sm text-muted">
                  Clear prices and monthly estimates help you compare quickly.
                </p>
              </div>
              <div className="rounded-2xl border border-border bg-card p-6">
                <p className="text-sm font-extrabold text-slate-950">
                  Dealer-backed support
                </p>
                <p className="mt-2 text-sm text-muted">
                  When you request info, we route your lead to the right team.
                </p>
              </div>
              <div className="rounded-2xl border border-border bg-card p-6">
                <p className="text-sm font-extrabold text-slate-950">
                  Fast next steps
                </p>
                <p className="mt-2 text-sm text-muted">
                  Financing and contact flows built for busy truckers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6) Newsletter */}
      <section className="bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-6 rounded-2xl border border-white/10 bg-white/5 p-8 text-white lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h2 className="text-2xl font-extrabold tracking-tight">
                Get new trucks in your inbox
              </h2>
              <p className="mt-2 text-sm text-white/75">
                Weekly featured listings, financing tips, and price drops.
              </p>
            </div>
            <div className="lg:col-span-5">
              {newsletterStatus === "success" ? (
                <div className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-900">
                  You&apos;re subscribed! Watch your inbox for new listings.
                </div>
              ) : null}

              {newsletterStatus === "error" ? (
                <div className="mb-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-900">
                  Please enter a valid email and try again.
                </div>
              ) : null}
              <form
                className="flex flex-col gap-3 sm:flex-row"
                action="/api/newsletter"
                method="post"
              >
                <label className="flex-1">
                  <span className="sr-only">Email address</span>
                  <input
                    name="email"
                    type="email"
                    placeholder="you@company.com"
                    className="h-12 w-full rounded-xl border border-white/15 bg-white/10 px-4 text-sm font-semibold text-white placeholder:text-white/60 outline-none transition focus:border-sky-400/70"
                  />
                </label>
                <button
                  type="submit"
                  className="inline-flex h-12 items-center justify-center rounded-xl bg-sky-500 px-5 text-sm font-extrabold text-white shadow-sm shadow-sky-500/20 transition hover:bg-sky-400"
                >
                  Sign up
                </button>
                <input type="hidden" name="returnUrl" value="/" />
              </form>
              <p className="mt-2 text-xs text-white/60">
                No spam. Unsubscribe anytime.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

