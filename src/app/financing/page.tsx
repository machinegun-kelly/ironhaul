"use client";

import { useMemo, useState } from "react";

function calculateMonthlyPayment(
  price: number,
  downPayment: number,
  annualRatePercent: number,
  termMonths: number,
): number {
  const principal = Math.max(0, price - downPayment);
  if (principal <= 0 || termMonths <= 0) return 0;

  const monthlyRate = (annualRatePercent / 100) / 12;
  if (monthlyRate === 0) {
    return principal / termMonths;
  }

  const factor = Math.pow(1 + monthlyRate, termMonths);
  return (principal * monthlyRate * factor) / (factor - 1);
}

export default function FinancingPage() {
  const [price, setPrice] = useState("120000");
  const [down, setDown] = useState("20000");
  const [rate, setRate] = useState("9.5");
  const [term, setTerm] = useState("60");

  const monthly = useMemo(() => {
    const p = Number.parseFloat(price.replace(/,/g, "")) || 0;
    const d = Number.parseFloat(down.replace(/,/g, "")) || 0;
    const r = Number.parseFloat(rate) || 0;
    const t = Number.parseInt(term, 10) || 0;
    return calculateMonthlyPayment(p, d, r, t);
  }, [price, down, rate, term]);

  const formattedMonthly =
    monthly > 0 ? monthly.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }) : "$0";

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
          Truck financing calculator
        </h1>
        <p className="mt-2 text-sm text-muted">
          Estimate a monthly payment based on the truck price, your down payment, interest rate, and loan term.
        </p>

        <form
          className="mt-6 grid gap-4 text-sm sm:grid-cols-2"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="space-y-1">
            <label
              htmlFor="price"
              className="block text-xs font-semibold text-muted"
            >
              Truck price
            </label>
            <input
              id="price"
              name="price"
              inputMode="decimal"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="h-10 w-full rounded-lg border border-border bg-white px-3 text-sm font-semibold text-slate-950 outline-none transition focus:border-sky-400"
            />
          </div>

          <div className="space-y-1">
            <label
              htmlFor="down"
              className="block text-xs font-semibold text-muted"
            >
              Down payment
            </label>
            <input
              id="down"
              name="down"
              inputMode="decimal"
              value={down}
              onChange={(e) => setDown(e.target.value)}
              className="h-10 w-full rounded-lg border border-border bg-white px-3 text-sm font-semibold text-slate-950 outline-none transition focus:border-sky-400"
            />
          </div>

          <div className="space-y-1">
            <label
              htmlFor="rate"
              className="block text-xs font-semibold text-muted"
            >
              Interest rate (APR %)
            </label>
            <input
              id="rate"
              name="rate"
              inputMode="decimal"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
              className="h-10 w-full rounded-lg border border-border bg-white px-3 text-sm font-semibold text-slate-950 outline-none transition focus:border-sky-400"
            />
          </div>

          <div className="space-y-1">
            <label
              htmlFor="term"
              className="block text-xs font-semibold text-muted"
            >
              Loan term (months)
            </label>
            <input
              id="term"
              name="term"
              inputMode="numeric"
              value={term}
              onChange={(e) => setTerm(e.target.value)}
              className="h-10 w-full rounded-lg border border-border bg-white px-3 text-sm font-semibold text-slate-950 outline-none transition focus:border-sky-400"
            />
          </div>
        </form>

        <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-950 px-6 py-8 text-center text-white">
          <p className="text-xs font-semibold uppercase tracking-wide text-white/70">
            Estimated monthly payment
          </p>
          <p className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
            {formattedMonthly}
          </p>
          <p className="mt-2 text-[11px] text-white/70">
            This is an estimate only and is not a credit decision. Actual terms will vary based on credit profile and
            lender.
          </p>
        </div>
      </div>
    </div>
  );
}

