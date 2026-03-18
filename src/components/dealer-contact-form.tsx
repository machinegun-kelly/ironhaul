"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { dealership } from "@/lib/dealership";

type DealerContactFormProps = {
  truckId: string;
  stockNumber: string;
  truckLabel: string;
};

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function DealerContactForm({
  truckId,
  stockNumber,
  truckLabel,
}: DealerContactFormProps) {
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<
    | { kind: "idle" }
    | { kind: "success"; msg: string }
    | { kind: "error"; msg: string }
  >({ kind: "idle" });

  const canSubmit = useMemo(() => {
    const nameOk = firstName.trim().length >= 2;
    const emailOk = isValidEmail(email);
    const messageOk = message.trim().length >= 10;
    return nameOk && emailOk && messageOk && !loading;
  }, [email, firstName, loading, message]);

  return (
    <>
      <div className="mb-2 rounded-xl border border-border bg-white/70 p-3">
        <p className="text-xs font-semibold text-slate-950">
          Quickest way to reserve this truck:
          {" "}
          <a
            href={`tel:${dealership.phoneE164}`}
            className="font-extrabold text-sky-700 hover:underline"
          >
            call {dealership.phoneDisplay}
          </a>
        </p>
        <p className="mt-1 text-[11px] font-semibold text-muted">
          We’ll verify availability and answer financing questions.
        </p>
      </div>

      <AnimatePresence>
        {status.kind === "success" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.2 }}
            className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900"
          >
            {status.msg}
          </motion.div>
        ) : null}

        {status.kind === "error" ? (
          <motion.div
            key="error"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.2 }}
            className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-900"
          >
            {status.msg}
          </motion.div>
        ) : null}
      </AnimatePresence>

      <form
        className="mt-4 space-y-3 text-sm"
        onSubmit={async (e) => {
          e.preventDefault();
          setStatus({ kind: "idle" });

          const trimmedName = firstName.trim();
          const trimmedEmail = email.trim();
          const trimmedMessage = message.trim();
          const trimmedPhone = phone.trim();

          if (trimmedName.length < 2) {
            setStatus({
              kind: "error",
              msg: "Please enter your first name.",
            });
            return;
          }
          if (!isValidEmail(trimmedEmail)) {
            setStatus({
              kind: "error",
              msg: "Please enter a valid email address.",
            });
            return;
          }
          if (trimmedMessage.length < 10) {
            setStatus({
              kind: "error",
              msg: "Message must be at least 10 characters.",
            });
            return;
          }

          setLoading(true);
          try {
            const formData = new FormData();
            formData.set("firstName", trimmedName);
            formData.set("email", trimmedEmail);
            if (trimmedPhone) formData.set("phone", trimmedPhone);
            formData.set("message", trimmedMessage);
            formData.set("truckId", truckId);
            formData.set("stockNumber", stockNumber);

            // Optional fields used by API contract (leave blank if unknown).
            formData.set("lastName", "");
            formData.set("state", "");
            formData.set("zip", "");

            const res = await fetch("/api/contact", {
              method: "POST",
              headers: {
                Accept: "application/json",
              },
              body: formData,
            });

            const data: { ok?: boolean; error?: string } = await res.json();

            if (!res.ok || !data.ok) {
              setStatus({
                kind: "error",
                msg: data.error ?? "Unable to submit your request. Please try again.",
              });
              return;
            }

            setStatus({
              kind: "success",
              msg: `Request sent! Our team will reach out shortly about “${truckLabel}”.`,
            });
          } catch {
            setStatus({
              kind: "error",
              msg: "Network error. Please try again in a moment.",
            });
          } finally {
            setLoading(false);
          }
        }}
      >
        <div className="space-y-1">
          <label
            htmlFor="dealerFirstName"
            className="block text-xs font-semibold text-muted"
          >
            First Name
          </label>
          <input
            id="dealerFirstName"
            name="firstName"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            required
            className="h-9 w-full rounded-lg border border-border bg-white px-3 text-sm font-semibold text-slate-950 outline-none transition focus:border-sky-400"
            autoComplete="given-name"
          />
        </div>

        <div className="space-y-1">
          <label
            htmlFor="dealerEmail"
            className="block text-xs font-semibold text-muted"
          >
            Email
          </label>
          <input
            id="dealerEmail"
            name="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="h-9 w-full rounded-lg border border-border bg-white px-3 text-sm font-semibold text-slate-950 outline-none transition focus:border-sky-400"
            autoComplete="email"
          />
        </div>

        <div className="space-y-1">
          <label
            htmlFor="dealerPhone"
            className="block text-xs font-semibold text-muted"
          >
            Phone (optional)
          </label>
          <input
            id="dealerPhone"
            name="phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="h-9 w-full rounded-lg border border-border bg-white px-3 text-sm font-semibold text-slate-950 outline-none transition focus:border-sky-400"
            autoComplete="tel"
          />
        </div>

        <div className="space-y-1">
          <label
            htmlFor="dealerMessage"
            className="block text-xs font-semibold text-muted"
          >
            Message
          </label>
          <textarea
            id="dealerMessage"
            name="message"
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
            className="w-full rounded-lg border border-border bg-white px-3 py-2 text-sm font-semibold text-slate-950 outline-none transition focus:border-sky-400"
            placeholder={`Ask about availability, condition, or financing for “${truckLabel}”.`}
          />
        </div>

        <button
          type="submit"
          disabled={!canSubmit}
          className="mt-2 inline-flex w-full items-center justify-center rounded-lg bg-slate-950 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-900 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? (
            <span className="inline-flex items-center gap-2">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                className="animate-spin"
                aria-hidden="true"
              >
                <circle
                  cx="12"
                  cy="12"
                  r="10"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray="31.4 31.4"
                />
              </svg>
              Sending...
            </span>
          ) : (
            "Request info"
          )}
        </button>

        <p className="text-[11px] text-muted">
          We&apos;ll use your details to contact you about this truck. No spam.
        </p>
      </form>
    </>
  );
}

