import type { Metadata } from "next";

const siteUrl = "https://www.ironhaul.example.com";
const siteName = "IronHaul Marketplace";
const siteDescription =
  "Browse quality used semi trucks with transparent pricing, bold listings, and large photos from a modern online dealership.";

export const baseMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteName,
    template: "%s · " + siteName,
  },
  description: siteDescription,
  openGraph: {
    type: "website",
    url: siteUrl,
    title: siteName,
    siteName,
    description: siteDescription,
    images: [
      {
        url: "https://images.unsplash.com/photo-1711942179703-fce59b6afac6?fm=jpg&q=80&w=1200&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "IronHaul Marketplace – Used semi trucks",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteName,
    description: siteDescription,
    images: [
      "https://images.unsplash.com/photo-1711942179703-fce59b6afac6?fm=jpg&q=80&w=1200&auto=format&fit=crop",
    ],
  },
};

export function buildTruckOpenGraph(input: {
  id: string;
  title: string;
  description: string;
  image?: { src: string; alt: string } | undefined;
}) {
  const url = `${siteUrl}/inventory/${input.id}`;
  const image = input.image;

  return {
    type: "website" as const,
    url,
    title: input.title,
    siteName,
    description: input.description,
    images: image
      ? [
          {
            url: image.src,
            width: 1200,
            height: 630,
            alt: image.alt,
          },
        ]
      : baseMetadata.openGraph?.images,
  };
}

export function buildTruckJsonLd(input: {
  id: string;
  title: string;
  year: number;
  make: string;
  model: string;
  price: number;
  stockNumber: string;
  mileage: number;
  location: string;
  image?: { src: string; alt: string } | undefined;
}) {
  const url = `${siteUrl}/inventory/${input.id}`;

  const jsonLdImageUrl = input.image
    ? input.image.src.startsWith("http")
      ? input.image.src
      : `${siteUrl}${input.image.src}`
    : undefined;

  return {
    "@context": "https://schema.org",
    "@type": "Vehicle",
    "@id": url,
    name: input.title,
    vehicleYear: input.year,
    brand: {
      "@type": "Brand",
      name: input.make,
    },
    model: input.model,
    vehicleIdentificationNumber: input.stockNumber,
    mileageFromOdometer: {
      "@type": "QuantitativeValue",
      value: input.mileage,
      unitCode: "SMI",
    },
    image: jsonLdImageUrl,
    offers: {
      "@type": "Offer",
      price: input.price,
      priceCurrency: "USD",
      url,
      availability: "https://schema.org/InStock",
    },
    url,
    seller: {
      "@type": "AutoDealer",
      name: siteName,
      url: siteUrl,
    },
    areaServed: {
      "@type": "Country",
      name: "United States",
    },
  };
}

