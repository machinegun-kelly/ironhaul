export type Truck = {
  id: string;
  slug: string;
  title: string;
  year: number;
  make: string;
  model: string;
  price: number;
  mileageMiles: number;
  engine: string;
  transmission: string;
  axle: "4x2" | "6x4";
  sleeper: string;
  location: string;
  image: {
    src: string;
    alt: string;
  };
  highlights: string[];
  specs: Record<string, string>;
};

export const trucks: Truck[] = [
  {
    id: "t-001",
    slug: "2021-freightliner-cascadia-126",
    title: "2021 Freightliner Cascadia 126",
    year: 2021,
    make: "Freightliner",
    model: "Cascadia 126",
    price: 124900,
    mileageMiles: 412000,
    engine: "Detroit DD15 (455 HP)",
    transmission: "DT12 Automated",
    axle: "6x4",
    sleeper: "72\" High-Rise",
    location: "Dallas, TX",
    image: {
      src: "/images/trucks/cascadia.svg",
      alt: "White Freightliner Cascadia side profile",
    },
    highlights: ["Fleet-maintained", "Aero package", "Fresh DOT inspection"],
    specs: {
      "VIN (partial)": "…7K1",
      "Horsepower": "455",
      "Wheelbase": "228\"",
      "Rear Axle Ratio": "2.47",
      "Brakes": "Air Disc",
      "Tires": "70%+",
    },
  },
  {
    id: "t-002",
    slug: "2020-kenworth-t680-next-gen",
    title: "2020 Kenworth T680 Next Gen",
    year: 2020,
    make: "Kenworth",
    model: "T680",
    price: 129500,
    mileageMiles: 385500,
    engine: "PACCAR MX-13 (455 HP)",
    transmission: "12-Speed Automated",
    axle: "6x4",
    sleeper: "76\" Studio",
    location: "Atlanta, GA",
    image: {
      src: "/images/trucks/t680.svg",
      alt: "Blue Kenworth T680 side profile",
    },
    highlights: ["Premium interior", "Lane keep assist", "Single owner"],
    specs: {
      "VIN (partial)": "…19P",
      "Horsepower": "455",
      "Wheelbase": "230\"",
      "Rear Axle Ratio": "2.64",
      "Brakes": "Air Disc",
      "APU": "Yes",
    },
  },
  {
    id: "t-003",
    slug: "2019-volvo-vnl-760",
    title: "2019 Volvo VNL 760",
    year: 2019,
    make: "Volvo",
    model: "VNL 760",
    price: 109900,
    mileageMiles: 498200,
    engine: "Volvo D13 (425 HP)",
    transmission: "I-Shift Automated",
    axle: "6x4",
    sleeper: "70\" Mid-Roof",
    location: "Chicago, IL",
    image: {
      src: "/images/trucks/vnl.svg",
      alt: "Gray Volvo VNL side profile",
    },
    highlights: ["Comfort package", "Fuel efficient setup", "Ready to work"],
    specs: {
      "VIN (partial)": "…0D8",
      "Horsepower": "425",
      "Wheelbase": "217\"",
      "Rear Axle Ratio": "2.64",
      "Brakes": "Air Disc",
      "Tires": "65%+",
    },
  },
  {
    id: "t-004",
    slug: "2018-peterbilt-579-ultraloft",
    title: "2018 Peterbilt 579 UltraLoft",
    year: 2018,
    make: "Peterbilt",
    model: "579",
    price: 99900,
    mileageMiles: 565000,
    engine: "Cummins X15 (450 HP)",
    transmission: "13-Speed Manual",
    axle: "6x4",
    sleeper: "80\" UltraLoft",
    location: "Phoenix, AZ",
    image: {
      src: "/images/trucks/peterbilt.svg",
      alt: "Red Peterbilt 579 side profile",
    },
    highlights: ["Manual transmission", "New steer tires", "Clean title"],
    specs: {
      "VIN (partial)": "…2H4",
      "Horsepower": "450",
      "Wheelbase": "236\"",
      "Rear Axle Ratio": "3.08",
      "Brakes": "Air",
      "Bunk Heater": "Yes",
    },
  },
  {
    id: "t-005",
    slug: "2022-international-lt625",
    title: "2022 International LT 625",
    year: 2022,
    make: "International",
    model: "LT 625",
    price: 134900,
    mileageMiles: 298400,
    engine: "Cummins X15 (450 HP)",
    transmission: "12-Speed Automated",
    axle: "6x4",
    sleeper: "73\" High-Rise",
    location: "Nashville, TN",
    image: {
      src: "/images/trucks/international.svg",
      alt: "Black International LT side profile",
    },
    highlights: ["Low miles", "Fresh service", "Road-ready"],
    specs: {
      "VIN (partial)": "…6W9",
      "Horsepower": "450",
      "Wheelbase": "230\"",
      "Rear Axle Ratio": "2.64",
      "Brakes": "Air Disc",
      "Warranty": "Limited",
    },
  },
  {
    id: "t-006",
    slug: "2017-freightliner-cascadia-daycab",
    title: "2017 Freightliner Cascadia Day Cab",
    year: 2017,
    make: "Freightliner",
    model: "Cascadia",
    price: 67900,
    mileageMiles: 612300,
    engine: "Detroit DD13 (410 HP)",
    transmission: "10-Speed Manual",
    axle: "6x4",
    sleeper: "Day Cab",
    location: "Kansas City, MO",
    image: {
      src: "/images/trucks/daycab.svg",
      alt: "Silver day cab semi truck side profile",
    },
    highlights: ["Great local hauler", "Clean frame", "Value pricing"],
    specs: {
      "VIN (partial)": "…3T2",
      "Horsepower": "410",
      "Wheelbase": "165\"",
      "Rear Axle Ratio": "3.36",
      "Brakes": "Air",
      "Tires": "60%+",
    },
  },
];

export function getTruckBySlug(slug: string) {
  return trucks.find((t) => t.slug === slug);
}

export function getMakes() {
  return Array.from(new Set(trucks.map((t) => t.make))).sort((a, b) =>
    a.localeCompare(b),
  );
}

