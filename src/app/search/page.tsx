import type { Metadata } from "next";

import { TruckSearch } from "@/components/truck-search";

export const metadata: Metadata = {
  title: "Search",
  description:
    "Instantly search used semi trucks by make, model, stock number, or keyword across our full inventory.",
  openGraph: {
    title: "Search used semi trucks",
    description:
      "Use our instant search to quickly find the right used semi truck by make, model, stock number, or keyword.",
    url: "/search",
  },
};

export default function SearchPage() {
  return <TruckSearch />;
}

