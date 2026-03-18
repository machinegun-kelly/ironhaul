import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Sell Your Truck",
  description:
    "Submit your used semi truck for sale. Get matched with the right buyer and receive fast, dealer-grade next steps.",
  openGraph: {
    title: "Sell Your Truck",
    description:
      "Submit your used semi truck details—make, model, year, mileage, and more—to get dealer follow-up.",
    url: "/sell-your-truck",
  },
};

export default function SellYourTruckPage({
  searchParams,
}: {
  searchParams?: { status?: string };
}) {
  const status = searchParams?.status;

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
        {status === "success" ? (
          <div className="mb-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
            Submitted! We&apos;ll follow up shortly about your truck.
          </div>
        ) : null}

        {status === "error" ? (
          <div className="mb-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-900">
            Please check your details and try again.
          </div>
        ) : null}

        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Sell your truck
            </h1>
            <p className="mt-2 text-sm text-muted sm:text-base">
              Tell us about your vehicle and we&apos;ll connect you with a
              dealership buyer. The more details you provide, the faster we
              can match you.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-xl border border-border bg-white px-4 py-2 text-sm font-semibold text-slate-950 shadow-sm transition hover:bg-slate-50"
          >
            Have questions?
          </Link>
        </div>

        <form
          action="/api/sell-truck"
          method="post"
          className="mt-8 grid gap-4 sm:grid-cols-2"
        >
          <div className="space-y-1">
            <label
              htmlFor="name"
              className="block text-xs font-semibold text-muted"
            >
              Name
            </label>
            <input
              id="name"
              name="name"
              required
              className="h-10 w-full rounded-lg border border-border bg-white px-3 text-sm font-semibold text-slate-950 outline-none transition focus:border-sky-400"
            />
          </div>

          <div className="space-y-1">
            <label
              htmlFor="email"
              className="block text-xs font-semibold text-muted"
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              className="h-10 w-full rounded-lg border border-border bg-white px-3 text-sm font-semibold text-slate-950 outline-none transition focus:border-sky-400"
            />
          </div>

          <div className="space-y-1">
            <label
              htmlFor="phone"
              className="block text-xs font-semibold text-muted"
            >
              Phone
            </label>
            <input
              id="phone"
              name="phone"
              required
              className="h-10 w-full rounded-lg border border-border bg-white px-3 text-sm font-semibold text-slate-950 outline-none transition focus:border-sky-400"
            />
          </div>

          <div className="space-y-1">
            <label
              htmlFor="make"
              className="block text-xs font-semibold text-muted"
            >
              Truck make
            </label>
            <input
              id="make"
              name="make"
              required
              className="h-10 w-full rounded-lg border border-border bg-white px-3 text-sm font-semibold text-slate-950 outline-none transition focus:border-sky-400"
            />
          </div>

          <div className="space-y-1">
            <label
              htmlFor="model"
              className="block text-xs font-semibold text-muted"
            >
              Model
            </label>
            <input
              id="model"
              name="model"
              required
              className="h-10 w-full rounded-lg border border-border bg-white px-3 text-sm font-semibold text-slate-950 outline-none transition focus:border-sky-400"
            />
          </div>

          <div className="space-y-1">
            <label
              htmlFor="year"
              className="block text-xs font-semibold text-muted"
            >
              Year
            </label>
            <input
              id="year"
              name="year"
              inputMode="numeric"
              required
              className="h-10 w-full rounded-lg border border-border bg-white px-3 text-sm font-semibold text-slate-950 outline-none transition focus:border-sky-400"
            />
          </div>

          <div className="space-y-1 sm:col-span-2">
            <label
              htmlFor="mileage"
              className="block text-xs font-semibold text-muted"
            >
              Mileage
            </label>
            <input
              id="mileage"
              name="mileage"
              inputMode="numeric"
              required
              className="h-10 w-full rounded-lg border border-border bg-white px-3 text-sm font-semibold text-slate-950 outline-none transition focus:border-sky-400"
            />
          </div>

          <div className="space-y-1 sm:col-span-2">
            <label
              htmlFor="message"
              className="block text-xs font-semibold text-muted"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              required
              className="w-full rounded-lg border border-border bg-white px-3 py-2 text-sm font-semibold text-slate-950 outline-none transition focus:border-sky-400"
              placeholder="Condition, maintenance history, upgrades, and preferred contact time…"
            />
          </div>

          <div className="sm:col-span-2">
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center rounded-lg bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-900"
            >
              Submit truck for sale
            </button>
            <p className="mt-2 text-[11px] text-muted">
              By submitting, you agree to be contacted by the dealership
              regarding your truck.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}

