export type TruckListing = {
  id: string;
  title: string;
  year: number;
  make: string;
  model: string;
  price: number;
  monthlyEstimate: number;
  stockNumber: string;
  engine: string;
  transmission: string;
  location: string;
  mileage: number;
  images: Array<{
    src: string;
    alt: string;
  }>;
  availability?: "Available now" | "On hold" | "Recently added";
  lastUpdatedLabel?: string;
  inspectionNotes?: string[];
  description: string;
};

// Real-world Unsplash photos used for a more lifelike dealership experience.
// (Need `images.unsplash.com` whitelisted in `next.config.ts` for `next/image`.)
const IMG_PARKED =
  "https://images.unsplash.com/photo-1694090709409-78b1175a54a8?fm=jpg&q=80&w=1200&auto=format&fit=crop";
const IMG_DRIVING =
  "https://images.unsplash.com/photo-1711942179703-fce59b6afac6?fm=jpg&q=80&w=1200&auto=format&fit=crop";
const IMG_ROAD =
  "https://images.unsplash.com/photo-1711236441158-78a3479678cf?fm=jpg&q=80&w=1200&auto=format&fit=crop";
const IMG_ROW =
  "https://images.unsplash.com/photo-1741495515999-0567609a236e?fm=jpg&q=80&w=1200&auto=format&fit=crop";
const IMG_LOT =
  "https://images.unsplash.com/photo-1724556271642-e9acaf03ac23?fm=jpg&q=80&w=1200&auto=format&fit=crop";

export const truckListings: TruckListing[] = [
  {
    id: "t-001",
    title: "2021 Freightliner Cascadia 126",
    year: 2021,
    make: "Freightliner",
    model: "Cascadia 126",
    price: 124900,
    monthlyEstimate: 2195,
    stockNumber: "IH-FTL-2101",
    engine: "Detroit DD15 (455 HP)",
    transmission: "DT12 Automated",
    location: "Dallas, TX",
    mileage: 412000,
    images: [
      {
        src: IMG_PARKED,
        alt: "Freightliner Cascadia parked on the road",
      },
      {
        src: IMG_DRIVING,
        alt: "Freightliner Cascadia driving on the street",
      },
    ],
    availability: "Available now",
    lastUpdatedLabel: "Listed today",
    inspectionNotes: ["DOT-ready", "Fresh fluids", "Road-tested"],
    description:
      "Fleet-maintained Cascadia 126 set up for fuel efficiency and long-haul comfort. Clean aero package, strong DD15 power, and an automated DT12 for easy driving. Fresh inspection and ready to work.",
  },
  {
    id: "t-002",
    title: "2020 Kenworth T680 Next Gen",
    year: 2020,
    make: "Kenworth",
    model: "T680",
    price: 129500,
    monthlyEstimate: 2275,
    stockNumber: "IH-KEN-2007",
    engine: "PACCAR MX-13 (455 HP)",
    transmission: "12-Speed Automated",
    location: "Atlanta, GA",
    mileage: 385500,
    images: [
      {
        src: IMG_DRIVING,
        alt: "Kenworth T680 driving on the street",
      },
      {
        src: IMG_ROAD,
        alt: "Kenworth T680 on the road",
      },
    ],
    availability: "Recently added",
    lastUpdatedLabel: "Updated 2 days ago",
    inspectionNotes: ["Premium interior", "No warning lights", "Service records"],
    description:
      "Owner-operator spec T680 with a premium interior and a smooth automated transmission. Great balance of comfort and efficiency, with modern safety features and a clean look that stands out on the lot.",
  },
  {
    id: "t-003",
    title: "2019 Volvo VNL 760",
    year: 2019,
    make: "Volvo",
    model: "VNL 760",
    price: 109900,
    monthlyEstimate: 1940,
    stockNumber: "IH-VOL-1909",
    engine: "Volvo D13 (425 HP)",
    transmission: "I-Shift Automated",
    location: "Chicago, IL",
    mileage: 498200,
    images: [
      {
        src: IMG_PARKED,
        alt: "Volvo VNL parked on the road",
      },
      {
        src: IMG_ROAD,
        alt: "Volvo VNL on the road",
      },
    ],
    availability: "Available now",
    lastUpdatedLabel: "Updated 1 week ago",
    inspectionNotes: ["Cab clean", "Powertrain check", "Ready for dispatch"],
    description:
      "Comfort-focused VNL 760 with Volvo’s proven I-Shift drivetrain. Great visibility, a quiet cab, and a long-haul sleeper layout. Ideal for drivers who prioritize ride quality.",
  },
  {
    id: "t-004",
    title: "2018 Peterbilt 579 UltraLoft",
    year: 2018,
    make: "Peterbilt",
    model: "579",
    price: 99900,
    monthlyEstimate: 1765,
    stockNumber: "IH-PET-1804",
    engine: "Cummins X15 (450 HP)",
    transmission: "13-Speed Manual",
    location: "Phoenix, AZ",
    mileage: 565000,
    images: [
      {
        src: IMG_ROW,
        alt: "Peterbilt 579 in a truck row",
      },
      {
        src: IMG_LOT,
        alt: "Peterbilt 579 parked in a lot",
      },
    ],
    availability: "On hold",
    lastUpdatedLabel: "Updated 3 days ago",
    inspectionNotes: ["UltraLoft sleeper", "Steer tires verified", "Clean stance"],
    description:
      "Classic 579 with UltraLoft sleeper space and a driver-loved 13-speed manual. Strong Cummins power, clean stance, and a great candidate for an owner-operator looking for a solid, straightforward spec.",
  },
  {
    id: "t-005",
    title: "2022 International LT 625",
    year: 2022,
    make: "International",
    model: "LT 625",
    price: 134900,
    monthlyEstimate: 2375,
    stockNumber: "IH-INT-2202",
    engine: "Cummins X15 (450 HP)",
    transmission: "12-Speed Automated",
    location: "Nashville, TN",
    mileage: 298400,
    images: [
      {
        src: IMG_ROAD,
        alt: "International LT on the road",
      },
      {
        src: IMG_LOT,
        alt: "International LT parked in a lot",
      },
    ],
    availability: "Available now",
    lastUpdatedLabel: "Listed 5 days ago",
    inspectionNotes: ["Low miles", "Automated shifting", "Warranty options available"],
    description:
      "Late-model LT with low miles and a clean long-haul configuration. Smooth automated shifting, strong pulling power, and a sleeper setup designed for life on the road.",
  },
  {
    id: "t-006",
    title: "2017 Freightliner Cascadia Day Cab",
    year: 2017,
    make: "Freightliner",
    model: "Cascadia",
    price: 67900,
    monthlyEstimate: 1210,
    stockNumber: "IH-FTL-1708",
    engine: "Detroit DD13 (410 HP)",
    transmission: "10-Speed Manual",
    location: "Kansas City, MO",
    mileage: 612300,
    images: [
      {
        src: IMG_PARKED,
        alt: "Freightliner Cascadia day cab parked on the road",
      },
      {
        src: IMG_ROW,
        alt: "Freightliner Cascadia day cab in a truck row",
      },
    ],
    availability: "Available now",
    lastUpdatedLabel: "Updated 4 days ago",
    inspectionNotes: ["Regional-ready", "Good brakes", "Local work spec"],
    description:
      "Value-priced day cab ready for regional and local work. Strong DD13 power, proven manual drivetrain, and a practical spec for yard moves, dedicated lanes, or city routes.",
  },
  {
    id: "t-007",
    title: "2020 Peterbilt 389 Stand-Up Sleeper",
    year: 2020,
    make: "Peterbilt",
    model: "389",
    price: 169900,
    monthlyEstimate: 2985,
    stockNumber: "IH-PET-2011",
    engine: "Cummins X15 (565 HP)",
    transmission: "18-Speed Manual",
    location: "Oklahoma City, OK",
    mileage: 342150,
    images: [
      {
        src: IMG_LOT,
        alt: "Peterbilt 389 parked in a lot",
      },
      {
        src: IMG_DRIVING,
        alt: "Peterbilt 389 driving down the street",
      },
    ],
    availability: "Available now",
    lastUpdatedLabel: "Listed today",
    inspectionNotes: ["18-speed ready", "Stand-up sleeper", "Heavy-haul confidence"],
    description:
      "Iconic long-hood 389 with big power and an 18-speed for heavy haul confidence. Stand-up sleeper, bold presence, and a spec that turns heads while staying work-ready.",
  },
  {
    id: "t-008",
    title: "2019 Kenworth W900 Studio Sleeper",
    year: 2019,
    make: "Kenworth",
    model: "W900",
    price: 159500,
    monthlyEstimate: 2805,
    stockNumber: "IH-KEN-1915",
    engine: "PACCAR MX-13 (510 HP)",
    transmission: "13-Speed Manual",
    location: "Tulsa, OK",
    mileage: 451800,
    images: [
      {
        src: IMG_DRIVING,
        alt: "Kenworth W900 driving down the street",
      },
      {
        src: IMG_LOT,
        alt: "Kenworth W900 parked in a lot",
      },
    ],
    availability: "On hold",
    lastUpdatedLabel: "Updated 2 weeks ago",
    inspectionNotes: ["Studio sleeper", "No leaks noted", "Dealer-checked"],
    description:
      "W900 with classic styling and a comfortable studio sleeper. Great for drivers who want traditional looks with modern power. Clean spec with a strong reputation for durability.",
  },
  {
    id: "t-009",
    title: "2018 International Lonestar 6x4",
    year: 2018,
    make: "International",
    model: "Lonestar",
    price: 89900,
    monthlyEstimate: 1595,
    stockNumber: "IH-INT-1812",
    engine: "Cummins X15 (450 HP)",
    transmission: "10-Speed Automated",
    location: "St. Louis, MO",
    mileage: 586900,
    images: [
      {
        src: IMG_ROAD,
        alt: "International Lonestar on the road",
      },
      {
        src: IMG_PARKED,
        alt: "International Lonestar parked on the road",
      },
    ],
    availability: "Available now",
    lastUpdatedLabel: "Updated 6 days ago",
    inspectionNotes: ["6x4 traction", "Clean driveline", "Ready to roll"],
    description:
      "Distinctive Lonestar styling with a practical long-haul configuration. Smooth automated shifting, dependable Cummins power, and a comfortable sleeper layout for regional or OTR use.",
  },
  {
    id: "t-010",
    title: "2021 Freightliner Cascadia 126 (APU)",
    year: 2021,
    make: "Freightliner",
    model: "Cascadia 126",
    price: 132900,
    monthlyEstimate: 2335,
    stockNumber: "IH-FTL-2119",
    engine: "Detroit DD15 (505 HP)",
    transmission: "DT12 Automated",
    location: "Charlotte, NC",
    mileage: 355600,
    images: [
      {
        src: IMG_ROW,
        alt: "Freightliner Cascadia 126 in a truck row",
      },
      {
        src: IMG_DRIVING,
        alt: "Freightliner Cascadia 126 driving down the street",
      },
    ],
    availability: "Recently added",
    lastUpdatedLabel: "Listed 3 days ago",
    inspectionNotes: ["APU-friendly", "Fresh inspection", "Modern efficiency spec"],
    description:
      "Well-optioned Cascadia with an APU-friendly sleeper setup and strong DD15 power. Clean spec, comfortable cab, and a great fit for drivers looking for modern efficiency with extra amenities.",
  },
];

