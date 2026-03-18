import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn the IronHaul Marketplace story, why we built a better way to buy and sell used semi trucks, and how we help owners move their trucks fast.",
  openGraph: {
    title: "About IronHaul Marketplace",
    description:
      "Dealership story and why we choose quality used semi trucks with a modern experience for buyers and sellers.",
    url: "/about",
  },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
          A dealership experience built for the way truckers buy
        </h1>
        <p className="mt-3 text-sm text-muted sm:text-base">
          IronHaul Marketplace was built to make buying and selling dependable
          used semi trucks feel simple, transparent, and fast. We focus on clean
          listings, clear pricing, and a browsing experience designed for real
          trucks—not confusing catalogs.
        </p>

        <section className="mt-8">
          <h2 className="text-sm font-extrabold tracking-tight text-slate-950">
            Trust indicators
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-border bg-white p-5">
              <p className="text-sm font-extrabold text-slate-950">
                Clear pricing
              </p>
              <p className="mt-2 text-sm text-muted">
                Up-front pricing and monthly estimates so you can compare with
                confidence.
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-white p-5">
              <p className="text-sm font-extrabold text-slate-950">
                Dealer-grade listings
              </p>
              <p className="mt-2 text-sm text-muted">
                Large photos and organized specs that make it easy to scan.
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-white p-5">
              <p className="text-sm font-extrabold text-slate-950">
                Fast response
              </p>
              <p className="mt-2 text-sm text-muted">
                When you request info, we route it to the right team for quick
                follow-up.
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-white p-5">
              <p className="text-sm font-extrabold text-slate-950">
                Built for truckers
              </p>
              <p className="mt-2 text-sm text-muted">
                Mobile-first browsing for busy schedules and real-world decision
                making.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-8">
          <h2 className="text-sm font-extrabold tracking-tight text-slate-950">
            Meet the team
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-border bg-white p-5">
              <div className="text-sm font-extrabold text-slate-950">
                Sales Advisors
              </div>
              <p className="mt-2 text-sm text-muted">
                Help you compare specs, confirm availability, and answer
                financing questions.
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-white p-5">
              <div className="text-sm font-extrabold text-slate-950">
                Truck Specialists
              </div>
              <p className="mt-2 text-sm text-muted">
                Review engine/transmission details and provide clear next-step
                recommendations.
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-white p-5">
              <div className="text-sm font-extrabold text-slate-950">
                Owner Sales
              </div>
              <p className="mt-2 text-sm text-muted">
                Connect truck owners with buyers and help move vehicles faster.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-8 rounded-2xl bg-slate-950 p-6 text-white">
          <h2 className="text-lg font-extrabold tracking-tight">Browse inventory</h2>
          <p className="mt-2 text-sm text-white/75">
            See what’s available today. Start with inventory and request info
            on the trucks you like.
          </p>
          <div className="mt-5">
            <Link
              href="/inventory"
              className="inline-flex items-center justify-center rounded-xl bg-sky-500 px-5 py-3 text-sm font-extrabold text-white shadow-sm shadow-sky-500/20 transition hover:bg-sky-400"
            >
              View inventory
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}

