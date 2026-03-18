import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact IronHaul Marketplace to ask about a specific truck, financing options, or selling your current vehicle.",
  openGraph: {
    title: "Contact IronHaul Marketplace",
    description:
      "Get in touch with our sales team about inventory, financing, or selling your truck.",
    url: "/contact",
  },
};

export default function ContactPage({
  searchParams,
}: {
  searchParams?: { status?: string };
}) {
  const status = searchParams?.status;
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
        {status === "success" ? (
          <div className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
            Request sent. Our team will reach out shortly.
          </div>
        ) : null}

        {status === "error" ? (
          <div className="mb-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-900">
            Something went wrong. Please check your details and try again.
          </div>
        ) : null}

        <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
          Contact our sales team
        </h1>
        <p className="mt-2 text-sm text-muted">
          Tell us a bit about yourself and the truck you&apos;re interested in.
          A dealership representative will follow up with more details.
        </p>

        <form
          action="/api/contact"
          method="post"
          className="mt-6 grid gap-4 text-sm sm:grid-cols-2"
        >
          <div className="space-y-1">
            <label
              htmlFor="firstName"
              className="block text-xs font-semibold text-muted"
            >
              First Name
            </label>
            <input
              id="firstName"
              name="firstName"
              required
              className="h-10 w-full rounded-lg border border-border bg-white px-3 text-sm font-semibold text-slate-950 outline-none transition focus:border-sky-400"
            />
          </div>
          <div className="space-y-1">
            <label
              htmlFor="lastName"
              className="block text-xs font-semibold text-muted"
            >
              Last Name
            </label>
            <input
              id="lastName"
              name="lastName"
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
              className="h-10 w-full rounded-lg border border-border bg-white px-3 text-sm font-semibold text-slate-950 outline-none transition focus:border-sky-400"
            />
          </div>

          <div className="space-y-1">
            <label
              htmlFor="state"
              className="block text-xs font-semibold text-muted"
            >
              State
            </label>
            <input
              id="state"
              name="state"
              className="h-10 w-full rounded-lg border border-border bg-white px-3 text-sm font-semibold text-slate-950 outline-none transition focus:border-sky-400"
            />
          </div>
          <div className="space-y-1">
            <label
              htmlFor="zip"
              className="block text-xs font-semibold text-muted"
            >
              Zip Code
            </label>
            <input
              id="zip"
              name="zip"
              inputMode="numeric"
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
              rows={4}
              className="w-full rounded-lg border border-border bg-white px-3 py-2 text-sm font-semibold text-slate-950 outline-none transition focus:border-sky-400"
              placeholder="Tell us which truck you’re looking at and any questions you have."
            />
          </div>

          <div className="sm:col-span-2">
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center rounded-lg bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-900"
            >
              Request Info
            </button>
            <p className="mt-2 text-[11px] text-muted">
              By submitting this form you agree to be contacted by the
              dealership about this and future offers.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}

