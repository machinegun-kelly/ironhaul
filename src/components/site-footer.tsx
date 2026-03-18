import Link from "next/link";

import { dealership } from "@/lib/dealership";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-white/10 bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <p className="text-sm font-extrabold tracking-tight">
              {dealership.name}
            </p>
            <p className="text-sm text-white/75">
              A modern dealership experience for browsing and buying used semi
              trucks.
            </p>

            <div className="pt-2 text-sm text-white/85">
              <p className="font-semibold">Address</p>
              {dealership.addressLines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-sm font-extrabold tracking-tight">Company</p>
            <ul className="space-y-2 text-sm text-white/75">
              <li>
                <Link className="hover:text-white" href="/about">
                  About
                </Link>
              </li>
              <li>
                <Link className="hover:text-white" href="/sell-your-truck">
                  Sell Your Truck
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <p className="text-sm font-extrabold tracking-tight">Inventory</p>
            <ul className="space-y-2 text-sm text-white/75">
              <li>
                <Link className="hover:text-white" href="/inventory">
                  Browse trucks
                </Link>
              </li>
            </ul>

            <div className="pt-2 space-y-1 text-sm text-white/85">
              <p className="font-semibold">Phone</p>
              <a
                className="block hover:text-white"
                href={`tel:${dealership.phoneE164}`}
              >
                {dealership.phoneDisplay}
              </a>
              <p className="font-semibold pt-2">Email</p>
              <a
                className="block hover:text-white"
                href={`mailto:${dealership.email}`}
              >
                {dealership.email}
              </a>
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-sm font-extrabold tracking-tight">Financing</p>
            <ul className="space-y-2 text-sm text-white/75">
              <li>
                <Link className="hover:text-white" href="/financing">
                  Payment calculator
                </Link>
              </li>
            </ul>

            <p className="text-sm font-extrabold tracking-tight pt-6">Contact</p>
            <ul className="space-y-2 text-sm text-white/75">
              <li>
                <Link className="hover:text-white" href="/contact">
                  Request info
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6">
          <p className="text-xs text-white/60">
            © {new Date().getFullYear()} IronHaul Marketplace. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

