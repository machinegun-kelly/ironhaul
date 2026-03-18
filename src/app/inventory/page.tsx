import type { Metadata } from "next";

import { InventoryInstant } from "@/components/inventory-instant";

export const metadata: Metadata = {
  title: "Inventory",
  description:
    "Browse our current inventory of used semi trucks, including Freightliner, Kenworth, Peterbilt, International, and more.",
  openGraph: {
    title: "Used semi truck inventory",
    description:
      "Search and filter our full inventory of used semi trucks with transparent pricing and dealership-grade listings.",
    url: "/inventory",
  },
};

type InventorySearchParams = {
  q?: string;
  make?: string;
  page?: string;
};

export default async function InventoryPage({
  searchParams,
}: {
  searchParams: Promise<InventorySearchParams>;
}) {
  const { q, make, page } = await searchParams;
  const currentPage = Math.max(1, Number.parseInt(page ?? "1", 10) || 1);

  // Initial filters come from URL query params; subsequent changes are instant client-side.
  return (
    <InventoryInstant
      initialQ={q ?? ""}
      initialMake={make ?? ""}
      initialPage={currentPage}
    />
  );
}

