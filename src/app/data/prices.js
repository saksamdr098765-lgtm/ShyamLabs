import { getTestPrice, tests } from "./tests";

export const prices = [
  {
    slug: "blood-test-price-panchkula",
    seo: {
      title: "Blood Test Price in Panchkula | Full Price List",
      description:
        "Check blood test prices in Panchkula — CBC, Thyroid, Diabetes, Lipid Profile, Vitamin D & more, starting from ₹99, with doorstep home sample collection.",
      keywords: [
        "blood test price panchkula",
        "blood test cost panchkula",
        "blood test price list panchkula",
        "cheap blood test near me panchkula",
      ],
    },
    hero: {
      badge: "Partner Lab Processing",
      title: "Blood Test Price in Panchkula",
      subtitle:
        "Transparent pricing on blood tests in Panchkula with partner laboratory processing and doorstep home sample collection.",
      image: "/prices/blood-test.webp",
    },
    priceCard: {
      actualPrice: 400,
      offerPrice: 300,
      offerText: "Starting Price",
      reportTime: "Same Day (12-24 Hrs)",
      fasting: "Varies by Test",
      sampleType: "Blood",
      homeCollection: true,
      labVisit: true,
      includes: {
        title: "Every Booking Includes",
        items: [
          "Home sample collection available; confirm charges when booking.",
          "Digital Report on WhatsApp & Email",
          "No Advance Payment Required",
        ],
      },
    },
    whyGetTest: {
      title: "Why Get a Blood Test in Panchkula",
      description:
        "Regular blood testing helps detect health conditions early and supports timely medical decisions for you and your family.",
      reasons: [
        {
          title: "Early Detection of Health Issues",
          description: "Identifies diabetes, anemia, thyroid disorders, and infections before symptoms worsen.",
        },
        {
          title: "Monitor Ongoing Conditions",
          description: "Track chronic conditions like diabetes and thyroid disorders with regular follow-up testing.",
        },
        {
          title: "Convenient & Affordable",
          description: "Home sample collection and transparent pricing make routine screening accessible for every family.",
        },
      ],
    },
    faqs: [
      {
        question: "How much does a blood test cost in Panchkula?",
        answer: "Individual blood tests in Panchkula start from ₹49, with routine tests priced affordably at Shyam Budget Friendly Labs.",
      },
      {
        question: "Is home sample collection available in Panchkula?",
        answer: "Yes, doorstep home sample collection is provided across Panchkula at no extra charge.",
      },
    ],
    relatedTests: [
      "thyroid-profile-test",
      "platelet-count",
      "blood-sugar-test"
    ],
    interlinks: {
      badge: "Included Services & Local Availability",
      heading: "What's Included & Nearby Availability",
      description: "Checking blood test prices? Explore what is included in this price and verify local availability near you in Panchkula.",
      items: [
        {
          title: "What's Included in This Price?",
          subtitle: "Blood Test Service Details",
          description: "Understand everything included in our blood testing service — from sterile sample collection to automated laboratory analysis",
          href: "/tests",
          icon: "FiActivity",
          badge: "Service Details",
          badgeColor: "bg-teal-100 text-teal-800 border-teal-200",
          btnText: "Explore Service Included",
          tracking: "price-interlink-service",
        },
        {
          title: "Available Near You in Panchkula",
          subtitle: "Location & Home Collection",
          description: "Check our diagnostic lab center, doorstep home sample collection coverage across Panchkula.",
          href: "/locations/panchkula",
          icon: "FiMapPin",
          badge: "Panchkula Location",
          badgeColor: "bg-sky-100 text-sky-800 border-sky-200",
          btnText: "Visit Panchkula Hub",
          tracking: "price-interlink-location",
        },
      ],
    },
    cta: {
      title: "Book Your Blood Test in Panchkula Today",
      description: "Affordable pricing, fast digital reports, and doorstep home sample collection across Panchkula.",
      offerPrice: 300,
      actualPrice: 400,
      buttonText: "Book a Test",
      testName: "Blood Test",
      blogUrl: "/blogs",
      serviceUrl: "/tests",
      locationUrl: "/locations/panchkula",
      packageUrl: "/packages",
      highlights: ["Home Sample Collection", "Digital Report", "Affordable Rate", "Fast Turnaround"],
    },
  },
 {
   slug: "cbc-test-price-chandigarh",
 
   seo: {
     title: "CBC Test Price in Chandigarh | Book CBC Blood Test",
 
     description:
       `Check CBC test price in Chandigarh starting at ₹${getTestPrice('cbc-test')}, with home sample collection, digital reports & convenient online booking.`,
 
     keywords: [
       "cbc test price chandigarh",
       "cbc test cost chandigarh",
       "cbc blood test price chandigarh",
       "cbc test price near me",
       "affordable cbc test chandigarh",
       "cbc test price list chandigarh",
       "cbc test panchkula",
       "cbc test mohali",
       "cbc test tricity",
     ],
   },
 
   hero: {
     badge: "Quality Testing Standards",
 
     title: "CBC Test Price in Chandigarh",
 
     subtitle:
       "Check the CBC (Complete Blood Count) test price in Chandigarh with accurate testing and convenient doorstep home sample collection from Shyam Labs.",
 
     image: "/prices/cbc-test.webp",
   },
 
   priceCard: {
     actualPrice: 300,
     offerPrice: getTestPrice('cbc-test'),
     offerText: "Offer Price",
     reportTime: "24 Hours",
     fasting: "Not Required",
     sampleType: "Blood",
     homeCollection: true,
     labVisit: true,
 
     includes: {
       title: "Every Booking Includes",
 
       items: [
         "Home sample collection available; confirm charges when booking.",
         "Digital Report on WhatsApp & Email",
         "No Advance Payment Required",
       ],
     },
   },
 
   whyGetTest: {
     title: "Why Get a CBC Test in Chandigarh",
 
     description:
       "A CBC test is one of the most useful starting points for understanding your overall blood health, whether you have symptoms or just want a routine check.",
 
     reasons: [
       {
         title: "Early Detection of Common Issues",
         description:
           "Helps identify anemia, infections, and clotting concerns before symptoms become serious.",
       },
       {
         title: "Useful for Routine & Pre-Surgery Screening",
         description:
           "Commonly ordered as part of an annual health checkup, before surgery, or during pregnancy monitoring.",
       },
       {
         title: "Convenient & Affordable",
         description:
           "Home sample collection and transparent pricing make it easy to get tested without visiting a lab in person.",
       },
     ],
   },
 
   faqs: [
     {
       question: "How much does a CBC test cost in Chandigarh?",
       answer:
         `The CBC test is available at an offer price of ₹${getTestPrice('cbc-test')} at Shyam Labs, with home sample collection available subject to service coverage.`,
     },
     {
       question: "Is home sample collection available in Chandigarh?",
       answer:
         "Yes, Shyam Labs provides doorstep home sample collection across Chandigarh and nearby Tricity areas, subject to service availability.",
     },
     {
       question: "Do I need to pay in advance to book a CBC test?",
       answer:
         "No advance payment is required — you can pay at the time of sample collection or according to the payment option provided during booking.",
     },
     {
       question: "How soon will I get my CBC report after booking?",
       answer:
         "Reports are typically delivered digitally within 24 hours of sample collection.",
     },
   ],
 
   relatedTests:[
    "cbc-test",
  "platelet-count",
  "absolute-eosinophil-count",
  "esr-test",
  "peripheral-blood-film",
  "bleeding-time-clotting-time",
  "blood-group-test",
  "dengue-test",
  "mp-antigen-test",
],
 
   interlinks: {
     badge: "Included Services & Chandigarh Availability",
 
     heading: "What's Included & Chandigarh Availability",
 
     description:
       "Checking the CBC test price? Explore what's included in this price and confirm home collection availability near you in Chandigarh and the Tricity.",
 
     items: [
       {
         title: "What's Included in This Price?",
         subtitle: "CBC Test Service Details",
 
         description:
           "See everything included in your CBC test — from sample collection to laboratory analysis and report delivery.",
 
         href: "/tests/cbc-test",
 
         icon: "FiActivity",
 
         badge: "Test Details",
 
         badgeColor:
           "bg-teal-100 text-teal-800 border-teal-200",
 
         btnText: "Explore Test Details",
 
         tracking: "price-interlink-service",
       },
 
       {
         title: "CBC Test Available in Chandigarh",
 
         subtitle: "Location & Home Collection",
 
         description:
           "Check CBC test home sample collection availability across Chandigarh and nearby Tricity areas.",
 
         href: "/locations/cbc-test-in-chandigarh",
 
         icon: "FiMapPin",
 
         badge: "Chandigarh Location",
 
         badgeColor:
           "bg-sky-100 text-sky-800 border-sky-200",
 
         btnText: "Visit Chandigarh Page",
 
         tracking: "price-interlink-location",
       },
     ],
   },
 
   cta: {
     title: "Book Your CBC Test in Chandigarh Today",
 
     description:
       "Affordable pricing, fast digital reports, and convenient doorstep home sample collection across Chandigarh and the Tricity.",
 
     offerPrice: getTestPrice('cbc-test'),
 
     actualPrice: 300,
 
     buttonText: "Book a Test",
 
     testName: "CBC Test",
 
     blogUrl: "/blogs/complete-blood-count-cbc-test",
 
     serviceUrl: "/locations/cbc-test-in-chandigarh",
 
     locationUrl: "/tests/cbc-test",
 
     packageUrl: "/packages",
 
     highlights: [
       "Home Sample Collection",
       "Digital Report",
       "Affordable Rate",
       "Fast Turnaround",
     ],
   },
 },
 {
  slug: "thyroid-test-price-chandigarh",

  seo: {
    // 49 characters
    title: "Thyroid Test Price in Chandigarh | Book T3 T4 TSH",
    description: `Check thyroid test price in Chandigarh starting at ₹${getTestPrice('thyroid-profile-test')}, with home sample collection, digital reports & convenient online booking.`,
    keywords: [
      "thyroid test price chandigarh",
      "thyroid test cost chandigarh",
      "thyroid blood test price chandigarh",
      "thyroid test price near me",
      "affordable thyroid test chandigarh",
      "thyroid test price list chandigarh",
      "thyroid test panchkula",
      "thyroid test mohali",
      "thyroid test tricity",
    ],
  },

  hero: {
    badge: "Quality Testing Standards",

    title: "Thyroid Test Price in Chandigarh",

    subtitle:
      "Check the Thyroid Profile Test (TSH, T3, T4) price in Chandigarh with accurate testing and convenient doorstep home sample collection from Shyam Labs.",

    image: "/prices/thyroid-test.webp",
  },

  priceCard: {
    actualPrice: 549,
    offerPrice: getTestPrice('thyroid-profile-test'),
    offerText: "Offer Price",
    reportTime: "24 Hours",
    fasting: "Not Required",
    sampleType: "Blood",
    homeCollection: true,
    labVisit: true,

    includes: {
      title: "Every Booking Includes",
      items: [
        "Home sample collection available; confirm charges when booking.",
        "Digital Report on WhatsApp & Email",
        "No Advance Payment Required",
      ],
    },
  },

  whyGetTest: {
    title: "Why Get a Thyroid Test in Chandigarh",
    description:
      "Thyroid disorders develop gradually and are easy to mistake for everyday tiredness — a simple blood test is the only reliable way to check.",

    reasons: [
      {
        title: "Catches Hidden Hormonal Imbalance",
        description:
          "Helps identify hypothyroidism or hyperthyroidism before symptoms become severe.",
      },
      {
        title: "Useful for Fatigue, Weight & Hair Concerns",
        description:
          "Commonly ordered when experiencing unexplained fatigue, weight changes, or hair fall.",
      },
      {
        title: "Convenient & Affordable",
        description:
          "Home sample collection and transparent pricing make it easy to get tested without visiting a lab in person.",
      },
    ],
  },

  faqs: [
    {
      question: "How much does a thyroid test cost in Chandigarh?",
      answer: `The thyroid profile test is available at an offer price of ₹${getTestPrice('thyroid-profile-test')} at Shyam Labs, with home sample collection available subject to service coverage.`,
    },
    {
      question: "Is home sample collection available in Chandigarh?",
      answer:
        "Yes, Shyam Labs provides doorstep home sample collection across Chandigarh and nearby Tricity areas, subject to service availability.",
    },
    {
      question: "Do I need to pay in advance to book a thyroid test?",
      answer:
        "No advance payment is required — you can pay at the time of sample collection or according to the payment option provided during booking.",
    },
    {
      question: "How soon will I get my thyroid report after booking?",
      answer:
        "Reports are typically delivered digitally within 24 hours of sample collection.",
    },
  ],

  relatedTests: [
    "thyroid-profile-test",
    "hba1c-test",
    "lipid-profile",
    "vitamin-d-test",
    "vitamin-b12-test",
    "kidney-function-test",
    "liver-function-test",
  ],

  interlinks: {
    badge: "Included Services & Chandigarh Availability",

    heading: "What's Included & Chandigarh Availability",

    description:
      "Checking the thyroid test price? Explore what's included in this price and confirm home collection availability near you in Chandigarh and the Tricity.",

    items: [
      {
        title: "What's Included in This Price?",
        subtitle: "Thyroid Test Service Details",
        description:
          "See everything included in your thyroid test — from sample collection to laboratory analysis and report delivery.",
        href: "/tests/thyroid-profile-test",
        icon: "FiActivity",
        badge: "Test Details",
        badgeColor: "bg-teal-100 text-teal-800 border-teal-200",
        btnText: "Explore Test Details",
        tracking: "price-interlink-service",
      },
      {
        title: "Thyroid Test Available in Chandigarh",
        subtitle: "Location & Home Collection",
        description:
          "Check thyroid test home sample collection availability across Chandigarh and nearby Tricity areas.",
        href: "/locations/thyroid-test-in-chandigarh",
        icon: "FiMapPin",
        badge: "Chandigarh Location",
        badgeColor: "bg-sky-100 text-sky-800 border-sky-200",
        btnText: "Visit Chandigarh Page",
        tracking: "price-interlink-location",
      },
    ],
  },

  cta: {
    title: "Book Your Thyroid Test in Chandigarh Today",

    description:
      "Affordable pricing, fast digital reports, and convenient doorstep home sample collection across Chandigarh and the Tricity.",

    offerPrice: getTestPrice('thyroid-profile-test'),

    actualPrice: 549,

    buttonText: "Book a Test",

    testName: "Thyroid Test",

    blogUrl: "/blogs/thyroid-test-symptoms-guide",

    serviceUrl: "/locations/thyroid-test-in-chandigarh",

    locationUrl: "/tests/thyroid-profile-test",

    packageUrl: "/packages",

    highlights: ["Home Sample Collection", "Digital Report", "Affordable Rate", "Fast Turnaround"],
  },
},
{
  slug: "lipid-profile-test-price-chandigarh",
 
  seo: {
    // 49 characters
    title: "Lipid Profile Test Price in Chandigarh | Book Now",
    description: `Check lipid profile test price in Chandigarh starting at ₹${getTestPrice('lipid-profile')}, with home sample collection, digital reports & fasting guidance.`,
    keywords: [
      "lipid profile test price chandigarh",
      "cholesterol test price chandigarh",
      "lipid profile test cost chandigarh",
      "lipid profile test price near me",
      "affordable lipid profile test chandigarh",
      "lipid profile test price list chandigarh",
      "lipid profile test panchkula",
      "lipid profile test mohali",
      "lipid profile test tricity",
    ],
  },
 
  hero: {
    badge: "Quality Testing Standards",
 
    title: "Lipid Profile Test Price in Chandigarh",
 
    subtitle:
      "Check the Lipid Profile (Cholesterol) test price in Chandigarh with accurate testing and convenient doorstep home sample collection from Shyam Labs.",
 
    image: "/prices/lipid-profile-test.webp",
  },
 
  priceCard: {
    actualPrice: 650,
    offerPrice: getTestPrice('lipid-profile'),
    offerText: "Offer Price",
    reportTime: "24 Hours",
    fasting: "9-12 Hours Recommended",
    sampleType: "Blood",
    homeCollection: true,
    labVisit: true,
 
    includes: {
      title: "Every Booking Includes",
      items: [
        "Home sample collection available; confirm charges when booking.",
        "Digital Report on WhatsApp & Email",
        "No Advance Payment Required",
      ],
    },
  },
 
  whyGetTest: {
    title: "Why Get a Lipid Profile Test in Chandigarh",
    description:
      "High cholesterol has no symptoms, which makes the lipid profile one of the most useful preventive tests whether you have risk factors or just want a routine check.",
 
    reasons: [
      {
        title: "Catches Hidden Cardiovascular Risk",
        description:
          "Helps identify high LDL, low HDL, or elevated triglycerides before symptoms ever appear.",
      },
      {
        title: "Useful for Routine & Risk-Factor Screening",
        description:
          "Commonly ordered for annual checkups, diabetes, hypertension, or a family history of heart disease.",
      },
      {
        title: "Convenient & Affordable",
        description:
          "Home sample collection and transparent pricing make it easy to get tested without visiting a lab in person.",
      },
    ],
  },
 
  faqs: [
    {
      question: "How much does a lipid profile test cost in Chandigarh?",
      answer: `The lipid profile test is available at an offer price of ₹${getTestPrice('lipid-profile')} at Shyam Labs, with home sample collection available subject to service coverage.`,
    },
    {
      question: "Is fasting required before the lipid profile test?",
      answer:
        "Yes, 9-12 hours of fasting is recommended for accurate results. Our team will guide you on timing when you book.",
    },
    {
      question: "Is home sample collection available in Chandigarh?",
      answer:
        "Yes, Shyam Labs provides doorstep home sample collection across Chandigarh and nearby Tricity areas, subject to service availability.",
    },
    {
      question: "How soon will I get my lipid profile report after booking?",
      answer:
        "Reports are typically delivered digitally within 24 hours of sample collection.",
    },
  ],
 
  relatedTests: [
    "lipid-profile",
    "total-cholesterol",
    "triglycerides-test",
    "hdl-cholesterol",
    "ldl-cholesterol",
    "vldl-cholesterol",
  ],
 
  interlinks: {
    badge: "Included Services & Chandigarh Availability",
 
    heading: "What's Included & Chandigarh Availability",
 
    description:
      "Checking the lipid profile test price? Explore what's included in this price and confirm home collection availability near you in Chandigarh and the Tricity.",
 
    items: [
      {
        title: "What's Included in This Price?",
        subtitle: "Lipid Profile Test Service Details",
        description:
          "See everything included in your lipid profile test — from fasting guidance to sample collection and report delivery.",
        href: "/tests/lipid-profile",
        icon: "FiActivity",
        badge: "Test Details",
        badgeColor: "bg-teal-100 text-teal-800 border-teal-200",
        btnText: "Explore Test Details",
        tracking: "price-interlink-service",
      },
      {
        title: "Lipid Profile Test Available in Chandigarh",
        subtitle: "Location & Home Collection",
        description:
          "Check lipid profile test home sample collection availability across Chandigarh and nearby Tricity areas.",
        href: "/locations/lipid-profile-test-in-chandigarh",
        icon: "FiMapPin",
        badge: "Chandigarh Location",
        badgeColor: "bg-sky-100 text-sky-800 border-sky-200",
        btnText: "Visit Chandigarh Page",
        tracking: "price-interlink-location",
      },
    ],
  },
 
  cta: {
    title: "Book Your Lipid Profile Test in Chandigarh Today",
 
    description:
      "Affordable pricing, fast digital reports, and convenient doorstep home sample collection across Chandigarh and the Tricity.",
 
    offerPrice: getTestPrice('lipid-profile'),
 
    actualPrice: 650,
 
    buttonText: "Book a Test",
 
    testName: "Lipid Profile Test",
 
    blogUrl: "/blogs/cholesterol-lipid-profile-test-guide",
 
    serviceUrl: "/locations/lipid-profile-test-in-chandigarh",
 
    locationUrl: "/tests/lipid-profile",
 
    packageUrl: "/packages",
 
    highlights: ["Home Sample Collection", "Digital Report", "Affordable Rate", "Fast Turnaround"],
  },
},
{
  slug: "liver-function-test-price-chandigarh",

  seo: {
    // 49 characters
    title: "Liver Function Test Price in Chandigarh | Book LFT",
    description: `Check liver function test (LFT) price in Chandigarh starting at ₹${getTestPrice('liver-function-test')}, with home sample collection, digital reports & easy online booking.`,
    keywords: [
      "liver function test price chandigarh",
      "lft test price chandigarh",
      "liver function test cost chandigarh",
      "lft test price near me",
      "affordable liver function test chandigarh",
      "liver profile test price chandigarh",
      "liver function test panchkula",
      "liver function test mohali",
      "liver function test tricity",
    ],
  },

  hero: {
    badge: "Quality Testing Standards",

    title: "Liver Function Test (LFT) Price in Chandigarh",

    subtitle:
      "Check the Liver Function Test price in Chandigarh with accurate testing and convenient doorstep home sample collection from Shyam Labs.",

    image: "/prices/liver-function-test.webp",
  },

  priceCard: {
    actualPrice: 525,
    offerPrice: getTestPrice('liver-function-test'),
    offerText: "Offer Price",
    reportTime: "24 Hours",
    fasting: "Usually Not Required",
    sampleType: "Blood",
    homeCollection: true,
    labVisit: true,

    includes: {
      title: "Every Booking Includes",
      items: [
        "Home sample collection available; confirm charges when booking.",
        "Digital Report on WhatsApp & Email",
        "No Advance Payment Required",
      ],
    },
  },

  whyGetTest: {
    title: "Why Get a Liver Function Test in Chandigarh",
    description:
      "Liver disease often causes no symptoms until it is advanced, which makes a simple blood test the most reliable way to check how your liver is doing.",

    reasons: [
      {
        title: "Catches Liver Stress Early",
        description:
          "Helps identify raised liver enzymes from fatty liver, alcohol, infection, or medicines before symptoms appear.",
      },
      {
        title: "Useful for Jaundice, Fatigue & Medication Monitoring",
        description:
          "Commonly ordered for yellow eyes, unexplained tiredness, abdominal discomfort, or when taking long-term medicines.",
      },
      {
        title: "Convenient & Affordable",
        description:
          "Home sample collection and transparent pricing make it easy to get tested without visiting a lab in person.",
      },
    ],
  },

  faqs: [
    {
      question: "How much does a liver function test cost in Chandigarh?",
      answer: `The liver function test is available at an offer price of ₹${getTestPrice('liver-function-test')} at Shyam Labs, with home sample collection available subject to service coverage.`,
    },
    {
      question: "What is included in the LFT price?",
      answer:
        "The LFT covers SGOT, SGPT, ALP, total, direct and indirect bilirubin, total protein, albumin, globulin, and the A/G ratio, along with a digital report.",
    },
    {
      question: "Is home sample collection available in Chandigarh?",
      answer:
        "Yes, Shyam Labs provides doorstep home sample collection across Chandigarh and nearby Tricity areas, subject to service availability.",
    },
    {
      question: "Do I need to pay in advance to book a liver function test?",
      answer:
        "No advance payment is required — you can pay at the time of sample collection or according to the payment option provided during booking.",
    },
    {
      question: "How soon will I get my LFT report after booking?",
      answer:
        "Reports are typically delivered digitally within 24 hours of sample collection.",
    },
  ],

  relatedTests: [
    "liver-function-test",
    "sgot-test",
    "sgpt-test",
    "bilirubin-total",
    "alkaline-phosphatase-test",
    "serum-albumin",
    "kidney-function-test",
    "hbsag-test",
  ],

  interlinks: {
    badge: "Included Services & Chandigarh Availability",

    heading: "What's Included & Chandigarh Availability",

    description:
      "Checking the LFT price? Explore what's included in this price and confirm home collection availability near you in Chandigarh and the Tricity.",

    items: [
      {
        title: "What's Included in This Price?",
        subtitle: "Liver Function Test Service Details",
        description:
          "See everything included in your LFT — from sample collection to laboratory analysis and report delivery.",
        href: "/tests/liver-function-test",
        icon: "FiActivity",
        badge: "Test Details",
        badgeColor: "bg-teal-100 text-teal-800 border-teal-200",
        btnText: "Explore Test Details",
        tracking: "price-interlink-service",
      },
      {
        title: "Liver Function Test Available in Chandigarh",
        subtitle: "Location & Home Collection",
        description:
          "Check LFT home sample collection availability across Chandigarh and nearby Tricity areas.",
        href: "/locations/liver-function-test-in-chandigarh",
        icon: "FiMapPin",
        badge: "Chandigarh Location",
        badgeColor: "bg-sky-100 text-sky-800 border-sky-200",
        btnText: "Visit Chandigarh Page",
        tracking: "price-interlink-location",
      },
    ],
  },

  cta: {
    title: "Book Your Liver Function Test in Chandigarh Today",

    description:
      "Affordable pricing, fast digital reports, and convenient doorstep home sample collection across Chandigarh and the Tricity.",

    offerPrice: getTestPrice('liver-function-test'),

    actualPrice: 525,

    buttonText: "Book a Test",

    testName: "Liver Function Test",

    blogUrl: "/blogs/liver-health-lft-test-guide",

    serviceUrl: "/locations/liver-function-test-in-chandigarh",

    locationUrl: "/tests/liver-function-test",

    packageUrl: "/packages",

    highlights: ["Home Sample Collection", "Digital Report", "Affordable Rate", "Fast Turnaround"],
  },
},
 {
  slug: "vitamin-d-test-price-chandigarh",

  seo: {
    // 47 characters
    title: "Vitamin D Test Price in Chandigarh | Book 25-OH",
    description: `Check vitamin D test price in Chandigarh starting at ₹${getTestPrice('vitamin-d-test')}, with home sample collection, digital reports & no fasting needed.`,
    keywords: [
      "vitamin d test price chandigarh",
      "vitamin d test cost chandigarh",
      "vitamin d3 test price chandigarh",
      "vitamin d test price near me",
      "affordable vitamin d test chandigarh",
      "25 hydroxy vitamin d test price",
      "vitamin d test panchkula",
      "vitamin d test mohali",
      "vitamin d test tricity",
    ],
  },

  hero: {
    badge: "Quality Testing Standards",

    title: "Vitamin D Test Price in Chandigarh",

    subtitle:
      "Check the Vitamin D (25-OH) test price in Chandigarh with accurate testing and convenient doorstep home sample collection from Shyam Labs.",

    image: "/prices/vitamin-d-test.webp",
  },

  priceCard: {
    actualPrice: 675,
    offerPrice: getTestPrice('vitamin-d-test'),
    offerText: "Offer Price",
    reportTime: "24 Hours",
    fasting: "Not Required",
    sampleType: "Blood",
    homeCollection: true,
    labVisit: true,

    includes: {
      title: "Every Booking Includes",
      items: [
        "Home sample collection available; confirm charges when booking.",
        "Digital Report on WhatsApp & Email",
        "No Advance Payment Required",
      ],
    },
  },

  whyGetTest: {
    title: "Why Get a Vitamin D Test in Chandigarh",
    description:
      "Low vitamin D is very common and often silent. A simple blood test is the only reliable way to know your level before starting any supplement.",

    reasons: [
      {
        title: "Finds Hidden Deficiency",
        description:
          "Helps identify low vitamin D that may be behind tiredness, body ache, or bone pain.",
      },
      {
        title: "Guides Safe Supplementation",
        description:
          "Knowing your level helps your doctor choose the right dose and avoid taking too much.",
      },
      {
        title: "Convenient & Affordable",
        description:
          "Home sample collection, no fasting, and transparent pricing make it easy to get tested without visiting a lab.",
      },
    ],
  },

  faqs: [
    {
      question: "How much does a vitamin D test cost in Chandigarh?",
      answer: `The vitamin D test is available at an offer price of ₹${getTestPrice('vitamin-d-test')} at Shyam Labs, with home sample collection available subject to service coverage.`,
    },
    {
      question: "Why is a vitamin D test costlier than other basic tests?",
      answer:
        "It uses specialised analyser reagents and is run in smaller volumes than routine tests like CBC or blood sugar. We keep the price affordable and include home collection.",
    },
    {
      question: "Is fasting needed before the vitamin D test?",
      answer:
        "No, fasting is not required. You can have the test at any time of day.",
    },
    {
      question: "Is home sample collection available in Chandigarh?",
      answer:
        "Yes, Shyam Labs provides doorstep home sample collection across Chandigarh and nearby Tricity areas, subject to service availability.",
    },
    {
      question: "How soon will I get my vitamin D report after booking?",
      answer:
        "Reports are typically delivered digitally within 24 hours of sample collection.",
    },
  ],

  relatedTests: [
    "vitamin-d-test",
    "vitamin-b12-test",
    "serum-calcium",
    "alkaline-phosphatase-test",
    "thyroid-profile-test",
    "cbc-test",
  ],

  interlinks: {
    badge: "Included Services & Chandigarh Availability",

    heading: "What's Included & Chandigarh Availability",

    description:
      "Checking the vitamin D test price? Explore what's included in this price and confirm home collection availability near you in Chandigarh and the Tricity.",

    items: [
      {
        title: "What's Included in This Price?",
        subtitle: "Vitamin D Test Service Details",
        description:
          "See everything included in your vitamin D test — from sample collection to laboratory analysis and report delivery.",
        href: "/tests/vitamin-d-test",
        icon: "FiActivity",
        badge: "Test Details",
        badgeColor: "bg-teal-100 text-teal-800 border-teal-200",
        btnText: "Explore Test Details",
        tracking: "price-interlink-service",
      },
      {
        title: "Vitamin D Test Available in Chandigarh",
        subtitle: "Location & Home Collection",
        description:
          "Check vitamin D test home sample collection availability across Chandigarh and nearby Tricity areas.",
        href: "/locations/vitamin-d-test-in-chandigarh",
        icon: "FiMapPin",
        badge: "Chandigarh Location",
        badgeColor: "bg-sky-100 text-sky-800 border-sky-200",
        btnText: "Visit Chandigarh Page",
        tracking: "price-interlink-location",
      },
    ],
  },

  cta: {
    title: "Book Your Vitamin D Test in Chandigarh Today",

    description:
      "Affordable pricing, fast digital reports, and convenient doorstep home sample collection across Chandigarh and the Tricity.",

    offerPrice: getTestPrice('vitamin-d-test'),

    actualPrice: 675,

    buttonText: "Book a Test",

    testName: "Vitamin D Test",

    blogUrl: "/blogs/vitamin-d-test-guide",

    serviceUrl: "/locations/vitamin-d-test-in-chandigarh",

    locationUrl: "/tests/vitamin-d-test",

    packageUrl: "/packages",

    highlights: ["Home Sample Collection", "Digital Report", "Affordable Rate", "Fast Turnaround"],
  },
},
{
  slug: "dengue-test-price-chandigarh",

  seo: {
    // 50 characters
    title: "Dengue Test Price in Chandigarh | Book NS1 IgM IgG",
    description: `Check dengue test price in Chandigarh starting at ₹${getTestPrice('dengue-test')}, with home sample collection, digital reports & easy online booking.`,
    keywords: [
      "dengue test price chandigarh",
      "dengue test cost chandigarh",
      "dengue blood test price chandigarh",
      "ns1 antigen test price",
      "dengue test price near me",
      "dengue serology test cost",
      "dengue test panchkula",
      "dengue test mohali",
      "dengue test tricity",
    ],
  },

  hero: {
    badge: "Quality Testing Standards",

    title: "Dengue Test Price in Chandigarh",

    subtitle:
      "Check the Dengue Test (NS1, IgM & IgG) price in Chandigarh with accurate testing and convenient doorstep home sample collection from Shyam Labs.",

    image: "/prices/dengue-test.webp",
  },

  priceCard: {
    actualPrice: 900,
    offerPrice: getTestPrice('dengue-test'),
    offerText: "Offer Price",
    reportTime: "24 Hours",
    fasting: "Not Required",
    sampleType: "Blood",
    homeCollection: true,
    labVisit: true,

    includes: {
      title: "Every Booking Includes",
      items: [
        "Home sample collection available; confirm charges when booking.",
        "Digital Report on WhatsApp & Email",
        "No Advance Payment Required",
      ],
    },
  },

  whyGetTest: {
    title: "Why Get a Dengue Test in Chandigarh",
    description:
      "Dengue can look like any other fever in the first days. A quick blood test confirms it early, so you can get the right care and monitoring in time.",

    reasons: [
      {
        title: "Confirms Dengue Early",
        description:
          "NS1 detects the virus in the first days of fever, before antibodies appear.",
      },
      {
        title: "Separates Dengue from Other Fevers",
        description:
          "Helps your doctor tell dengue apart from malaria, typhoid, or a common viral fever.",
      },
      {
        title: "Convenient & Affordable",
        description:
          "Home sample collection and transparent pricing mean you can get tested while resting at home.",
      },
    ],
  },

  faqs: [
    {
      question: "How much does a dengue test cost in Chandigarh?",
      answer: `The dengue test is available at an offer price of ₹${getTestPrice('dengue-test')} at Shyam Labs, with home sample collection available subject to service coverage.`,
    },
    {
      question: "What does the dengue test price include?",
      answer:
        "It covers dengue NS1 antigen, IgM, and IgG testing with a digital report. A CBC and platelet count are separate tests that doctors commonly add.",
    },
    {
      question: "Is home sample collection available in Chandigarh?",
      answer:
        "Yes, Shyam Labs provides doorstep home sample collection across Chandigarh and nearby Tricity areas, subject to service availability.",
    },
    {
      question: "Do I need to pay in advance to book a dengue test?",
      answer:
        "No advance payment is required — you can pay at the time of sample collection or according to the payment option provided during booking.",
    },
    {
      question: "How soon will I get my dengue report after booking?",
      answer:
        "Reports are typically delivered digitally within 24 hours of sample collection.",
    },
  ],

  relatedTests: [
    "dengue-test",
    "platelet-count",
    "cbc-test",
    "mp-antigen-test",
    "typhidot-test",
    "widal-test",
  ],

  interlinks: {
    badge: "Included Services & Chandigarh Availability",

    heading: "What's Included & Chandigarh Availability",

    description:
      "Checking the dengue test price? Explore what's included in this price and confirm home collection availability near you in Chandigarh and the Tricity.",

    items: [
      {
        title: "What's Included in This Price?",
        subtitle: "Dengue Test Service Details",
        description:
          "See everything included in your dengue test — from sample collection to laboratory analysis and report delivery.",
        href: "/tests/dengue-test",
        icon: "FiActivity",
        badge: "Test Details",
        badgeColor: "bg-teal-100 text-teal-800 border-teal-200",
        btnText: "Explore Test Details",
        tracking: "price-interlink-service",
      },
      {
        title: "Dengue Test Available in Chandigarh",
        subtitle: "Location & Home Collection",
        description:
          "Check dengue test home sample collection availability across Chandigarh and nearby Tricity areas.",
        href: "/locations/dengue-test-in-chandigarh",
        icon: "FiMapPin",
        badge: "Chandigarh Location",
        badgeColor: "bg-sky-100 text-sky-800 border-sky-200",
        btnText: "Visit Chandigarh Page",
        tracking: "price-interlink-location",
      },
    ],
  },

  cta: {
    title: "Book Your Dengue Test in Chandigarh Today",

    description:
      "Affordable pricing, fast digital reports, and convenient doorstep home sample collection across Chandigarh and the Tricity.",

    offerPrice: getTestPrice('dengue-test'),

    actualPrice: 900,

    buttonText: "Book a Test",

    testName: "Dengue Test",

    blogUrl: "/blogs/dengue-test-symptoms-guide",

    serviceUrl: "/locations/dengue-test-in-chandigarh",

    locationUrl: "/tests/dengue-test",

    packageUrl: "/packages",

    highlights: ["Home Sample Collection", "Digital Report", "Affordable Rate", "Fast Turnaround"],
  },
},
{
  slug: "typhoid-test-price-chandigarh",

  seo: {
    // 51 characters
    title: "Typhoid Test Price in Chandigarh | Widal & Typhidot",
    description: `Check typhoid test price in Chandigarh: Widal from ₹${getTestPrice('widal-test')}, Typhidot ₹${getTestPrice('typhidot-test')}, with home sample collection & digital reports.`,
    keywords: [
      "typhoid test price chandigarh",
      "typhoid test cost chandigarh",
      "widal test price chandigarh",
      "typhidot test price chandigarh",
      "typhoid blood test price",
      "typhoid test price near me",
      "typhoid test panchkula",
      "typhoid test mohali",
      "typhoid test tricity",
    ],
  },

  hero: {
    badge: "Quality Testing Standards",

    title: "Typhoid Test Price in Chandigarh",

    subtitle:
      "Check Widal and Typhidot typhoid test prices in Chandigarh with accurate testing and convenient doorstep home sample collection from Shyam Labs.",

    image: "/prices/typhoid-test.webp",
  },

  priceCard: {
    actualPrice: 300,
    offerPrice: getTestPrice('widal-test'),
    offerText: "Starting Price",
    reportTime: "24 Hours",
    fasting: "Not Required",
    sampleType: "Blood",
    homeCollection: true,
    labVisit: true,

    includes: {
      title: "Every Booking Includes",
      items: [
        "Home sample collection available; confirm charges when booking.",
        "Digital Report on WhatsApp & Email",
        "No Advance Payment Required",
      ],
    },
  },

  whyGetTest: {
    title: "Why Get a Typhoid Test in Chandigarh",
    description:
      "A fever that lasts several days with weakness and stomach upset needs a proper test — typhoid is treatable, but it needs the right antibiotic at the right time.",

    reasons: [
      {
        title: "Confirms the Cause of a Long Fever",
        description:
          "Helps your doctor tell typhoid apart from dengue, malaria, or a common viral fever.",
      },
      {
        title: "Two Tests for Different Stages",
        description:
          "Typhidot can turn positive from about day 2-3 of fever, while Widal is more useful after about a week.",
      },
      {
        title: "Convenient & Affordable",
        description:
          "Home sample collection and transparent pricing mean you can get tested while resting at home.",
      },
    ],
  },

  faqs: [
    {
      question: "How much does a typhoid test cost in Chandigarh?",
      answer: `At Shyam Labs the Widal test is ₹${getTestPrice('widal-test')} and the Typhidot test is ₹${getTestPrice('typhidot-test')}, with home sample collection available subject to service coverage.`,
    },
    {
      question: "Which typhoid test should I choose, Widal or Typhidot?",
      answer:
        "Typhidot gives an earlier, quick result, while Widal is more useful after the first week of fever. Your doctor will advise based on how many days of fever you have had.",
    },
    {
      question: "Is a CBC included in the typhoid test price?",
      answer:
        "No, a CBC is a separate test that doctors commonly add to monitor the illness.",
    },
    {
      question: "Is home sample collection available in Chandigarh?",
      answer:
        "Yes, Shyam Labs provides doorstep home sample collection across Chandigarh and nearby Tricity areas, subject to service availability.",
    },
    {
      question: "Do I need to pay in advance to book a typhoid test?",
      answer:
        "No advance payment is required — you can pay at the time of sample collection or according to the payment option provided during booking.",
    },
    {
      question: "How soon will I get my typhoid test report after booking?",
      answer:
        "Reports are typically delivered digitally within 24 hours of sample collection.",
    },
  ],

  relatedTests: [
    "widal-test",
    "typhidot-test",
    "cbc-test",
    "dengue-test",
    "mp-antigen-test",
    "stool-examination",
  ],

  interlinks: {
    badge: "Included Services & Chandigarh Availability",

    heading: "What's Included & Chandigarh Availability",

    description:
      "Checking the typhoid test price? Explore both tests, what's included, and confirm home collection availability near you in Chandigarh and the Tricity.",

    items: [
      {
        title: "Widal Test Details",
        subtitle: "Widal Test Service Details",
        description:
          "See what the Widal test measures, the titre chart, and how to prepare.",
        href: "/tests/widal-test",
        icon: "FiActivity",
        badge: "Widal Test",
        badgeColor: "bg-teal-100 text-teal-800 border-teal-200",
        btnText: "Explore Widal Test",
        tracking: "price-interlink-widal",
      },
      {
        title: "Typhidot Test Details",
        subtitle: "Typhidot IgM & IgG Service Details",
        description:
          "See what Typhidot IgM and IgG detect, how early it turns positive, and how to prepare.",
        href: "/tests/typhidot-test",
        icon: "FiActivity",
        badge: "Typhidot Test",
        badgeColor: "bg-teal-100 text-teal-800 border-teal-200",
        btnText: "Explore Typhidot Test",
        tracking: "price-interlink-typhidot",
      },
      {
        title: "Typhoid Test Available in Chandigarh",
        subtitle: "Location & Home Collection",
        description:
          "Check typhoid test home sample collection availability across Chandigarh and nearby Tricity areas.",
        href: "/locations/typhoid-test-in-chandigarh",
        icon: "FiMapPin",
        badge: "Chandigarh Location",
        badgeColor: "bg-sky-100 text-sky-800 border-sky-200",
        btnText: "Visit Chandigarh Page",
        tracking: "price-interlink-location",
      },
    ],
  },

  cta: {
    title: "Book Your Typhoid Test in Chandigarh Today",

    description:
      "Affordable pricing, fast digital reports, and convenient doorstep home sample collection across Chandigarh and the Tricity.",

    offerPrice: getTestPrice('widal-test'),

    actualPrice: 300,

    buttonText: "Book a Test",

    testName: "Typhoid Test",

    blogUrl: "/blogs/typhoid-test-symptoms-guide",

    serviceUrl: "/locations/typhoid-test-in-chandigarh",

    locationUrl: "/tests/widal-test",

    packageUrl: "/packages",

    highlights: ["Home Sample Collection", "Digital Report", "Affordable Rate", "Fast Turnaround"],
  },
},
{
  slug: "hba1c-test-price-chandigarh",

  seo: {
    // 44 characters
    title: "HbA1c Test Price in Chandigarh | Book Online",
    description: `Check HbA1c test price in Chandigarh starting at ₹${getTestPrice('hba1c-test')}, with home sample collection, no fasting needed & digital reports.`,
    keywords: [
      "hba1c test price chandigarh",
      "hba1c test cost chandigarh",
      "hba1c test price near me",
      "glycated hemoglobin test price",
      "affordable hba1c test chandigarh",
      "diabetes test price chandigarh",
      "hba1c test panchkula",
      "hba1c test mohali",
      "hba1c test tricity",
    ],
  },

  hero: {
    badge: "Quality Testing Standards",

    title: "HbA1c Test Price in Chandigarh",

    subtitle:
      "Check the HbA1c (glycated hemoglobin) test price in Chandigarh with accurate testing and convenient doorstep home sample collection from Shyam Labs.",

    image: "/prices/hba1c-test.webp",
  },

  priceCard: {
    actualPrice: 525,
    offerPrice: getTestPrice('hba1c-test'),
    offerText: "Offer Price",
    reportTime: "24 Hours",
    fasting: "Not Required",
    sampleType: "Blood",
    homeCollection: true,
    labVisit: true,

    includes: {
      title: "Every Booking Includes",
      items: [
        "Home sample collection available; confirm charges when booking.",
        "Digital Report on WhatsApp & Email",
        "No Advance Payment Required",
      ],
    },
  },

  whyGetTest: {
    title: "Why Get an HbA1c Test in Chandigarh",
    description:
      "Diabetes and prediabetes often cause no symptoms. HbA1c is the simplest way to see your 2-3 month average sugar, with no fasting needed.",

    reasons: [
      {
        title: "Screens for Prediabetes and Diabetes",
        description:
          "Helps catch high blood sugar early, when lifestyle changes work best.",
      },
      {
        title: "Tracks Diabetes Control",
        description:
          "Shows whether your treatment is working over the past 2-3 months, not just on one day.",
      },
      {
        title: "Convenient & Affordable",
        description:
          "No fasting, home sample collection, and transparent pricing make it easy to test at a time that suits you.",
      },
    ],
  },

  faqs: [
    {
      question: "How much does an HbA1c test cost in Chandigarh?",
      answer: `The HbA1c test is available at an offer price of ₹${getTestPrice('hba1c-test')} at Shyam Labs, with home sample collection available subject to service coverage.`,
    },
    {
      question: "Is fasting needed before the HbA1c test?",
      answer:
        "No, fasting is not required. You can have the test at any time of day.",
    },
    {
      question: "Is home sample collection available in Chandigarh?",
      answer:
        "Yes, Shyam Labs provides doorstep home sample collection across Chandigarh and nearby Tricity areas, subject to service availability.",
    },
    {
      question: "Do I need to pay in advance to book an HbA1c test?",
      answer:
        "No advance payment is required — you can pay at the time of sample collection or according to the payment option provided during booking.",
    },
    {
      question: "How soon will I get my HbA1c report after booking?",
      answer:
        "Reports are typically delivered digitally within 24 hours of sample collection.",
    },
  ],

  relatedTests: [
    "hba1c-test",
    "blood-sugar-test",
    "glucose-tolerance-test",
    "kidney-function-test",
    "lipid-profile",
    "urine-examination",
  ],

  interlinks: {
    badge: "Included Services & Chandigarh Availability",

    heading: "What's Included & Chandigarh Availability",

    description:
      "Checking the HbA1c test price? Explore what's included in this price and confirm home collection availability near you in Chandigarh and the Tricity.",

    items: [
      {
        title: "What's Included in This Price?",
        subtitle: "HbA1c Test Service Details",
        description:
          "See everything included in your HbA1c test — from sample collection to laboratory analysis and report delivery.",
        href: "/tests/hba1c-test",
        icon: "FiActivity",
        badge: "Test Details",
        badgeColor: "bg-teal-100 text-teal-800 border-teal-200",
        btnText: "Explore Test Details",
        tracking: "price-interlink-service",
      },
      {
        title: "HbA1c Test Available in Chandigarh",
        subtitle: "Location & Home Collection",
        description:
          "Check HbA1c test home sample collection availability across Chandigarh and nearby Tricity areas.",
        href: "/locations/hba1c-test-in-chandigarh",
        icon: "FiMapPin",
        badge: "Chandigarh Location",
        badgeColor: "bg-sky-100 text-sky-800 border-sky-200",
        btnText: "Visit Chandigarh Page",
        tracking: "price-interlink-location",
      },
    ],
  },

  cta: {
    title: "Book Your HbA1c Test in Chandigarh Today",

    description:
      "Affordable pricing, fast digital reports, and convenient doorstep home sample collection across Chandigarh and the Tricity.",

    offerPrice: getTestPrice('hba1c-test'),

    actualPrice: 525,

    buttonText: "Book a Test",

    testName: "HbA1c Test",

    blogUrl: "/blogs/hba1c-diabetes-test-guide",

    serviceUrl: "/locations/hba1c-test-in-chandigarh",

    locationUrl: "/tests/hba1c-test",

    packageUrl: "/packages",

    highlights: ["Home Sample Collection", "Digital Report", "Affordable Rate", "Fast Turnaround"],
  },
},
{
  slug: "vitamin-b12-test-price-chandigarh",

  seo: {
    // 50 characters
    title: "Vitamin B12 Test Price in Chandigarh | Book Online",
    description: `Check vitamin B12 test price in Chandigarh starting at ₹${getTestPrice('vitamin-b12-test')}, with home sample collection, digital reports & easy online booking.`,
    keywords: [
      "vitamin b12 test price chandigarh",
      "vitamin b12 test cost chandigarh",
      "vitamin b12 blood test price",
      "vitamin b12 test price near me",
      "affordable vitamin b12 test chandigarh",
      "vitamin d3 and b12 test price",
      "vitamin b12 test panchkula",
      "vitamin b12 test mohali",
      "vitamin b12 test tricity",
    ],
  },

  hero: {
    badge: "Quality Testing Standards",

    title: "Vitamin B12 Test Price in Chandigarh",

    subtitle:
      "Check the Vitamin B12 test price in Chandigarh with accurate testing and convenient doorstep home sample collection from Shyam Labs.",

    image: "/prices/vitamin-b12-test.webp",
  },

  priceCard: {
    actualPrice: 600,
    offerPrice: getTestPrice('vitamin-b12-test'),
    offerText: "Offer Price",
    reportTime: "24 Hours",
    fasting: "Usually Not Required",
    sampleType: "Blood",
    homeCollection: true,
    labVisit: true,

    includes: {
      title: "Every Booking Includes",
      items: [
        "Home sample collection available; confirm charges when booking.",
        "Digital Report on WhatsApp & Email",
        "No Advance Payment Required",
      ],
    },
  },

  whyGetTest: {
    title: "Why Get a Vitamin B12 Test in Chandigarh",
    description:
      "Low B12 is very common and can cause lasting nerve problems if missed. A simple blood test shows your level before you start any supplement.",

    reasons: [
      {
        title: "Finds Hidden Deficiency",
        description:
          "Helps identify low B12 behind tiredness, tingling, anemia, or memory problems.",
      },
      {
        title: "Important for Vegetarians and Metformin Users",
        description:
          "Vegetarians, older adults, and people on long-term metformin or acid-reducing medicines are most at risk.",
      },
      {
        title: "Convenient & Affordable",
        description:
          "Home sample collection and transparent pricing make it easy to get tested without visiting a lab in person.",
      },
    ],
  },

  faqs: [
    {
      question: "How much does a vitamin B12 test cost in Chandigarh?",
      answer: `The vitamin B12 test is available at an offer price of ₹${getTestPrice('vitamin-b12-test')} at Shyam Labs, with home sample collection available subject to service coverage.`,
    },
    {
      question: "Is there a combined vitamin D and B12 package?",
      answer:
        "Yes, our Vitamin D & B12 Combo checks both together, which is often better value if you need both tests. See the packages page for the current price.",
    },
    {
      question: "Is fasting needed before the vitamin B12 test?",
      answer:
        "Usually not. Tell us about any B12 supplements, injections, or biotin when you book.",
    },
    {
      question: "Is home sample collection available in Chandigarh?",
      answer:
        "Yes, Shyam Labs provides doorstep home sample collection across Chandigarh and nearby Tricity areas, subject to service availability.",
    },
    {
      question: "How soon will I get my vitamin B12 report after booking?",
      answer:
        "Reports are typically delivered digitally within 24 hours of sample collection.",
    },
  ],

  relatedTests: [
    "vitamin-b12-test",
    "vitamin-d-test",
    "cbc-test",
    "peripheral-blood-film",
    "hba1c-test",
    "thyroid-profile-test",
  ],

  interlinks: {
    badge: "Included Services & Chandigarh Availability",

    heading: "What's Included & Chandigarh Availability",

    description:
      "Checking the vitamin B12 test price? Explore what's included in this price and confirm home collection availability near you in Chandigarh and the Tricity.",

    items: [
      {
        title: "What's Included in This Price?",
        subtitle: "Vitamin B12 Test Service Details",
        description:
          "See everything included in your vitamin B12 test — from sample collection to laboratory analysis and report delivery.",
        href: "/tests/vitamin-b12-test",
        icon: "FiActivity",
        badge: "Test Details",
        badgeColor: "bg-teal-100 text-teal-800 border-teal-200",
        btnText: "Explore Test Details",
        tracking: "price-interlink-service",
      },
      {
        title: "Vitamin B12 Test Available in Chandigarh",
        subtitle: "Location & Home Collection",
        description:
          "Check vitamin B12 test home sample collection availability across Chandigarh and nearby Tricity areas.",
        href: "/locations/vitamin-b12-test-in-chandigarh",
        icon: "FiMapPin",
        badge: "Chandigarh Location",
        badgeColor: "bg-sky-100 text-sky-800 border-sky-200",
        btnText: "Visit Chandigarh Page",
        tracking: "price-interlink-location",
      },
    ],
  },

  cta: {
    title: "Book Your Vitamin B12 Test in Chandigarh Today",

    description:
      "Affordable pricing, fast digital reports, and convenient doorstep home sample collection across Chandigarh and the Tricity.",

    offerPrice: getTestPrice('vitamin-b12-test'),

    actualPrice: 600,

    buttonText: "Book a Test",

    testName: "Vitamin B12 Test",

    blogUrl: "/blogs/vitamin-b12-test-guide",

    serviceUrl: "/locations/vitamin-b12-test-in-chandigarh",

    locationUrl: "/tests/vitamin-b12-test",

    packageUrl: "/packages",

    highlights: ["Home Sample Collection", "Digital Report", "Affordable Rate", "Fast Turnaround"],
  },
},
{
  slug: "kidney-function-test-price-chandigarh",

  seo: {
    // 51 characters
    title: "KFT Test Price in Chandigarh | Kidney Function Test",
    description: `Check KFT (kidney function test) price in Chandigarh starting at ₹${getTestPrice('kidney-function-test')}, with home sample collection, digital reports & easy online booking.`,
    keywords: [
      "kft test price chandigarh",
      "kidney function test price chandigarh",
      "kft test cost chandigarh",
      "rft test price",
      "kft test price near me",
      "kft with electrolytes test price",
      "kft test panchkula",
      "kft test mohali",
      "kft test tricity",
    ],
  },

  hero: {
    badge: "Quality Testing Standards",

    title: "KFT (Kidney Function Test) Price in Chandigarh",

    subtitle:
      "Check the Kidney Function Test (KFT / RFT) price in Chandigarh with accurate testing and convenient doorstep home sample collection from Shyam Labs.",

    image: "/prices/kidney-function-test.webp",
  },

  priceCard: {
    actualPrice: 750,
    offerPrice: getTestPrice('kidney-function-test'),
    offerText: "Offer Price",
    reportTime: "24 Hours",
    fasting: "Usually Not Required",
    sampleType: "Blood",
    homeCollection: true,
    labVisit: true,

    includes: {
      title: "Every Booking Includes",
      items: [
        "Home sample collection available; confirm charges when booking.",
        "Digital Report on WhatsApp & Email",
        "No Advance Payment Required",
      ],
    },
  },

  whyGetTest: {
    title: "Why Get a Kidney Function Test in Chandigarh",
    description:
      "Kidney disease usually causes no symptoms until it is advanced. A simple blood test shows how well your kidneys are working, so problems can be caught early.",

    reasons: [
      {
        title: "Early Check for Diabetes & High BP",
        description:
          "Helps catch kidney strain from diabetes or high blood pressure, the two leading causes of kidney disease.",
      },
      {
        title: "Checks Creatinine, Urea, Uric Acid & Electrolytes",
        description:
          "One report covers the main markers of kidney function and fluid balance.",
      },
      {
        title: "Convenient & Affordable",
        description:
          "Home sample collection and transparent pricing make it easy to get tested without visiting a lab in person.",
      },
    ],
  },

  faqs: [
    {
      question: "How much does a KFT test cost in Chandigarh?",
      answer: `The kidney function test is available at an offer price of ₹${getTestPrice('kidney-function-test')} at Shyam Labs, with home sample collection available subject to service coverage.`,
    },
    {
      question: "What is included in the KFT price?",
      answer:
        "The KFT covers blood urea, BUN, creatinine, eGFR, uric acid, and electrolytes (sodium, potassium, chloride), along with a digital report. A urine routine test is a separate test.",
    },
    {
      question: "Is fasting needed before the KFT?",
      answer:
        "Usually not. Avoid a heavy cooked-meat meal, protein or creatine supplements, and intense exercise on the day.",
    },
    {
      question: "Is home sample collection available in Chandigarh?",
      answer:
        "Yes, Shyam Labs provides doorstep home sample collection across Chandigarh and nearby Tricity areas, subject to service availability.",
    },
    {
      question: "Do I need to pay in advance to book a KFT?",
      answer:
        "No advance payment is required — you can pay at the time of sample collection or according to the payment option provided during booking.",
    },
    {
      question: "How soon will I get my KFT report after booking?",
      answer:
        "Reports are typically delivered digitally within 24 hours of sample collection.",
    },
  ],

  relatedTests: [
    "kidney-function-test",
    "serum-creatinine",
    "blood-urea",
    "uric-acid-test",
    "electrolyte-profile",
    "urine-examination",
    "hba1c-test",
  ],

  interlinks: {
    badge: "Included Services & Chandigarh Availability",

    heading: "What's Included & Chandigarh Availability",

    description:
      "Checking the KFT price? Explore what's included in this price and confirm home collection availability near you in Chandigarh and the Tricity.",

    items: [
      {
        title: "What's Included in This Price?",
        subtitle: "Kidney Function Test Service Details",
        description:
          "See everything included in your KFT — from sample collection to laboratory analysis and report delivery.",
        href: "/tests/kidney-function-test",
        icon: "FiActivity",
        badge: "Test Details",
        badgeColor: "bg-teal-100 text-teal-800 border-teal-200",
        btnText: "Explore Test Details",
        tracking: "price-interlink-service",
      },
      {
        title: "KFT Available in Chandigarh",
        subtitle: "Location & Home Collection",
        description:
          "Check KFT home sample collection availability across Chandigarh and nearby Tricity areas.",
        href: "/locations/kidney-function-test-in-chandigarh",
        icon: "FiMapPin",
        badge: "Chandigarh Location",
        badgeColor: "bg-sky-100 text-sky-800 border-sky-200",
        btnText: "Visit Chandigarh Page",
        tracking: "price-interlink-location",
      },
    ],
  },

  cta: {
    title: "Book Your Kidney Function Test in Chandigarh Today",

    description:
      "Affordable pricing, fast digital reports, and convenient doorstep home sample collection across Chandigarh and the Tricity.",

    offerPrice: getTestPrice('kidney-function-test'),

    actualPrice: 750,

    buttonText: "Book a Test",

    testName: "Kidney Function Test",

    blogUrl: "/blogs/kidney-function-test-kft-guide",

    serviceUrl: "/locations/kidney-function-test-in-chandigarh",

    locationUrl: "/tests/kidney-function-test",

    packageUrl: "/packages",

    highlights: ["Home Sample Collection", "Digital Report", "Affordable Rate", "Fast Turnaround"],
  },
},
{
  slug: "malaria-test-price-chandigarh",

  seo: {
    // 50 characters
    title: "Malaria Test Price in Chandigarh | MP Antigen Test",
    description: `Check malaria test price in Chandigarh starting at ₹${getTestPrice('mp-antigen-test')}, with home sample collection, digital reports & easy online booking.`,
    keywords: [
      "malaria test price chandigarh",
      "malaria test cost chandigarh",
      "mp test price",
      "malaria antigen test price",
      "malaria test price near me",
      "malaria test price in india",
      "malaria test panchkula",
      "malaria test mohali",
      "malaria test tricity",
    ],
  },

  hero: {
    badge: "Quality Testing Standards",

    title: "Malaria Test Price in Chandigarh",

    subtitle:
      "Check the Malaria Antigen (MP) test price in Chandigarh with accurate testing and convenient doorstep home sample collection from Shyam Labs.",

    image: "/prices/malaria-test.webp",
  },

  priceCard: {
    actualPrice: 225,
    offerPrice: getTestPrice('mp-antigen-test'),
    offerText: "Offer Price",
    reportTime: "24 Hours",
    fasting: "Not Required",
    sampleType: "Blood",
    homeCollection: true,
    labVisit: true,

    includes: {
      title: "Every Booking Includes",
      items: [
        "Home sample collection available; confirm charges when booking.",
        "Digital Report on WhatsApp & Email",
        "No Advance Payment Required",
      ],
    },
  },

  whyGetTest: {
    title: "Why Get a Malaria Test in Chandigarh",
    description:
      "Fever with chills in the monsoon season can be malaria, and falciparum malaria can turn serious quickly. A quick blood test gives a clear answer so treatment can start in time.",

    reasons: [
      {
        title: "Quick, Clear Answer",
        description:
          "The rapid antigen test shows whether vivax or falciparum malaria parasites are present.",
      },
      {
        title: "Separates Malaria from Other Fevers",
        description:
          "Helps your doctor tell malaria apart from dengue, typhoid, or a common viral fever.",
      },
      {
        title: "Convenient & Affordable",
        description:
          "Home sample collection and transparent pricing mean you can get tested while resting at home.",
      },
    ],
  },

  faqs: [
    {
      question: "How much does a malaria test cost in Chandigarh?",
      answer: `The malaria antigen test is available at an offer price of ₹${getTestPrice('mp-antigen-test')} at Shyam Labs, with home sample collection available subject to service coverage.`,
    },
    {
      question: "What is included in the malaria test price?",
      answer:
        "It covers Plasmodium vivax and falciparum antigen testing with a digital report. A CBC and platelet count are separate tests that doctors commonly add.",
    },
    {
      question: "Is fasting needed before the malaria test?",
      answer:
        "No, fasting is not required. Test as soon as you have fever with chills.",
    },
    {
      question: "Is home sample collection available in Chandigarh?",
      answer:
        "Yes, Shyam Labs provides doorstep home sample collection across Chandigarh and nearby Tricity areas, subject to service availability.",
    },
    {
      question: "Do I need to pay in advance to book a malaria test?",
      answer:
        "No advance payment is required — you can pay at the time of sample collection or according to the payment option provided during booking.",
    },
    {
      question: "How soon will I get my malaria report after booking?",
      answer:
        "Reports are typically delivered digitally within 24 hours of sample collection.",
    },
  ],

  relatedTests: [
    "mp-antigen-test",
    "cbc-test",
    "platelet-count",
    "dengue-test",
    "typhidot-test",
    "widal-test",
  ],

  interlinks: {
    badge: "Included Services & Chandigarh Availability",

    heading: "What's Included & Chandigarh Availability",

    description:
      "Checking the malaria test price? Explore what's included in this price and confirm home collection availability near you in Chandigarh and the Tricity.",

    items: [
      {
        title: "What's Included in This Price?",
        subtitle: "Malaria Test Service Details",
        description:
          "See everything included in your malaria test — from sample collection to laboratory analysis and report delivery.",
        href: "/tests/mp-antigen-test",
        icon: "FiActivity",
        badge: "Test Details",
        badgeColor: "bg-teal-100 text-teal-800 border-teal-200",
        btnText: "Explore Test Details",
        tracking: "price-interlink-service",
      },
      {
        title: "Malaria Test Available in Chandigarh",
        subtitle: "Location & Home Collection",
        description:
          "Check malaria test home sample collection availability across Chandigarh and nearby Tricity areas.",
        href: "/locations/malaria-test-in-chandigarh",
        icon: "FiMapPin",
        badge: "Chandigarh Location",
        badgeColor: "bg-sky-100 text-sky-800 border-sky-200",
        btnText: "Visit Chandigarh Page",
        tracking: "price-interlink-location",
      },
    ],
  },

  cta: {
    title: "Book Your Malaria Test in Chandigarh Today",

    description:
      "Affordable pricing, fast digital reports, and convenient doorstep home sample collection across Chandigarh and the Tricity.",

    offerPrice: getTestPrice('mp-antigen-test'),

    actualPrice: 225,

    buttonText: "Book a Test",

    testName: "Malaria Test",

    blogUrl: "/blogs/malaria-test-symptoms-treatment-guide",

    serviceUrl: "/locations/malaria-test-in-chandigarh",

    locationUrl: "/tests/mp-antigen-test",

    packageUrl: "/packages",

    highlights: ["Home Sample Collection", "Digital Report", "Affordable Rate", "Fast Turnaround"],
  },
},
 {
  slug: "blood-sugar-test-price-chandigarh",

  seo: {
    // 50 characters
    title: "Blood Sugar Test Price in Chandigarh | Book Online",
    description: `Check blood sugar test price in Chandigarh starting at ₹${getTestPrice('blood-sugar-test')}, with home sample collection, digital reports & easy online booking.`,
    keywords: [
      "blood sugar test price chandigarh",
      "sugar test price chandigarh",
      "blood sugar test cost chandigarh",
      "ppbs test price",
      "fasting blood sugar test price",
      "blood sugar test price near me",
      "blood sugar test panchkula",
      "blood sugar test mohali",
      "blood sugar test tricity",
    ],
  },

  hero: {
    badge: "Quality Testing Standards",

    title: "Blood Sugar Test Price in Chandigarh",

    subtitle:
      "Check the Blood Sugar (Fasting, PP & Random) test price in Chandigarh with accurate testing and convenient doorstep home sample collection from Shyam Labs.",

    image: "/prices/blood-sugar-test.webp",
  },

  priceCard: {
    actualPrice: 99,
    offerPrice: getTestPrice('blood-sugar-test'),
    offerText: "Offer Price",
    reportTime: "24 Hours",
    fasting: "Required for Fasting Sugar Only",
    sampleType: "Blood",
    homeCollection: true,
    labVisit: true,

    includes: {
      title: "Every Booking Includes",
      items: [
        "Home sample collection available; confirm charges when booking.",
        "Digital Report on WhatsApp & Email",
        "No Advance Payment Required",
      ],
    },
  },

  whyGetTest: {
    title: "Why Get a Blood Sugar Test in Chandigarh",
    description:
      "Diabetes and prediabetes often cause no symptoms. A blood sugar test is the simplest and most affordable way to check, whether you have risk factors or just want a routine screen.",

    reasons: [
      {
        title: "Quick, Affordable Diabetes Screening",
        description:
          "Fasting, post-meal, or random sugar gives a fast read on your glucose.",
      },
      {
        title: "Helps You Monitor Diabetes",
        description:
          "Track how your diet, medicines, and lifestyle are affecting your sugar.",
      },
      {
        title: "Convenient & Affordable",
        description:
          "Home sample collection and transparent pricing make it easy to get tested at the right time, such as early morning for fasting.",
      },
    ],
  },

  faqs: [
    {
      question: "How much does a blood sugar test cost in Chandigarh?",
      answer: `The blood sugar test is available at an offer price of ₹${getTestPrice('blood-sugar-test')} at Shyam Labs, with home sample collection available subject to service coverage.`,
    },
    {
      question: "Is the price for one sugar test or all three?",
      answer:
        "The price covers one test: fasting, post-prandial, or random sugar. If you book more than one, each is charged separately. HbA1c is a separate test.",
    },
    {
      question: "Is fasting needed before the blood sugar test?",
      answer:
        "Only for fasting sugar (8-12 hours, plain water allowed). Random sugar needs no fasting, and the PP test is done 2 hours after a meal.",
    },
    {
      question: "Is home sample collection available in Chandigarh?",
      answer:
        "Yes, Shyam Labs provides doorstep home sample collection across Chandigarh and nearby Tricity areas, subject to service availability.",
    },
    {
      question: "Do I need to pay in advance to book a blood sugar test?",
      answer:
        "No advance payment is required — you can pay at the time of sample collection or according to the payment option provided during booking.",
    },
    {
      question: "How soon will I get my blood sugar report after booking?",
      answer:
        "Reports are typically delivered digitally within 24 hours of sample collection.",
    },
  ],

  relatedTests: [
    "blood-sugar-test",
    "hba1c-test",
    "glucose-tolerance-test",
    "glucose-challenge-test",
    "lipid-profile",
    "kidney-function-test",
  ],

  interlinks: {
    badge: "Included Services & Chandigarh Availability",

    heading: "What's Included & Chandigarh Availability",

    description:
      "Checking the blood sugar test price? Explore what's included in this price and confirm home collection availability near you in Chandigarh and the Tricity.",

    items: [
      {
        title: "What's Included in This Price?",
        subtitle: "Blood Sugar Test Service Details",
        description:
          "See everything included in your blood sugar test — from sample collection to laboratory analysis and report delivery.",
        href: "/tests/blood-sugar-test",
        icon: "FiActivity",
        badge: "Test Details",
        badgeColor: "bg-teal-100 text-teal-800 border-teal-200",
        btnText: "Explore Test Details",
        tracking: "price-interlink-service",
      },
      {
        title: "Blood Sugar Test Available in Chandigarh",
        subtitle: "Location & Home Collection",
        description:
          "Check blood sugar test home sample collection availability across Chandigarh and nearby Tricity areas.",
        href: "/locations/blood-sugar-test-in-chandigarh",
        icon: "FiMapPin",
        badge: "Chandigarh Location",
        badgeColor: "bg-sky-100 text-sky-800 border-sky-200",
        btnText: "Visit Chandigarh Page",
        tracking: "price-interlink-location",
      },
    ],
  },

  cta: {
    title: "Book Your Blood Sugar Test in Chandigarh Today",

    description:
      "Affordable pricing, fast digital reports, and convenient doorstep home sample collection across Chandigarh and the Tricity.",

    offerPrice: getTestPrice('blood-sugar-test'),

    actualPrice: 99,

    buttonText: "Book a Test",

    testName: "Blood Sugar Test",

    blogUrl: "/blogs/blood-sugar-test-guide",

    serviceUrl: "/locations/blood-sugar-test-in-chandigarh",

    locationUrl: "/tests/blood-sugar-test",

    packageUrl: "/packages",

    highlights: ["Home Sample Collection", "Digital Report", "Affordable Rate", "Fast Turnaround"],
  },
},
{
  slug: "urine-test-price-chandigarh",

  seo: {
    // 52 characters
    title: "Urine Test Price in Chandigarh | Urine Routine & R/M",
    description: `Check urine routine test price in Chandigarh starting at ₹${getTestPrice('urine-examination')}, with easy sample collection, digital reports & online booking.`,
    keywords: [
      "urine test price chandigarh",
      "urine routine test price chandigarh",
      "urine test cost chandigarh",
      "urine r m test price",
      "urinalysis test price",
      "urine test price near me",
      "urine test panchkula",
      "urine test mohali",
      "urine test tricity",
    ],
  },

  hero: {
    badge: "Quality Testing Standards",

    title: "Urine Test Price in Chandigarh",

    subtitle:
      "Check the Urine Routine & Microscopy (Urine R/M) test price in Chandigarh with accurate testing and convenient sample collection from Shyam Labs.",

    image: "/prices/urine-test.webp",
  },

  priceCard: {
    actualPrice: 165,
    offerPrice: getTestPrice('urine-examination'),
    offerText: "Offer Price",
    reportTime: "24 Hours",
    fasting: "Not Required",
    sampleType: "Urine",
    homeCollection: true,
    labVisit: true,

    includes: {
      title: "Every Booking Includes",
      items: [
        "18 Parameters Including Microscopy",
        "Digital Report on WhatsApp & Email",
        "No Advance Payment Required",
      ],
    },
  },

  whyGetTest: {
    title: "Why Get a Urine Test in Chandigarh",
    description:
      "A single urine sample is a quick, affordable first check for urinary infection, kidney problems, diabetes, and liver issues.",

    reasons: [
      {
        title: "Checks for UTI and Kidney Problems",
        description:
          "Pus cells, bacteria, protein, and blood in urine are early clues to infection or kidney trouble.",
      },
      {
        title: "Useful for Diabetes and Routine Checkups",
        description:
          "Sugar and ketones in urine can flag high blood sugar, and it is a standard part of annual health checkups.",
      },
      {
        title: "Quick & Affordable",
        description:
          "No fasting needed, and the report is usually ready the same day.",
      },
    ],
  },

  faqs: [
    {
      question: "How much does a urine test cost in Chandigarh?",
      answer: `The urine routine and microscopy test is available at an offer price of ₹${getTestPrice('urine-examination')} at Shyam Labs.`,
    },
    {
      question: "What is included in the urine test price?",
      answer:
        "It covers 18 parameters: colour, appearance, pH, specific gravity, protein, glucose, ketones, blood, bilirubin, urobilinogen, nitrite, leukocyte esterase, RBC, pus cells, epithelial cells, casts, crystals, and bacteria. Urine culture is a separate test.",
    },
    {
      question: "Is fasting needed before the urine test?",
      answer:
        "No, fasting is not required. A first-morning midstream sample is best.",
    },
    {
      question: "Can I collect the urine sample at home?",
      answer:
        "Yes, in a sterile container using the midstream method. Ask us at booking about doorstep pickup in your area.",
    },
    {
      question: "Do I need to pay in advance to book a urine test?",
      answer:
        "No advance payment is required — you can pay at the time of sample handover or according to the payment option provided during booking.",
    },
    {
      question: "How soon will I get my urine report?",
      answer:
        "Reports are typically delivered digitally within 24 hours of the sample reaching the lab.",
    },
  ],

  relatedTests: [
    "urine-examination",
    "kidney-function-test",
    "blood-sugar-test",
    "hba1c-test",
    "liver-function-test",
    "cbc-test",
  ],

  interlinks: {
    badge: "Included Services & Chandigarh Availability",

    heading: "What's Included & Chandigarh Availability",

    description:
      "Checking the urine test price? Explore what's included in this price and confirm sample collection availability near you in Chandigarh and the Tricity.",

    items: [
      {
        title: "What's Included in This Price?",
        subtitle: "Urine Test Service Details",
        description:
          "See all 18 parameters in your urine test, how to collect the sample, and how to prepare.",
        href: "/tests/urine-examination",
        icon: "FiActivity",
        badge: "Test Details",
        badgeColor: "bg-teal-100 text-teal-800 border-teal-200",
        btnText: "Explore Test Details",
        tracking: "price-interlink-service",
      },
      {
        title: "Urine Test Available in Chandigarh",
        subtitle: "Location & Sample Collection",
        description:
          "Check urine test sample collection availability across Chandigarh and nearby Tricity areas.",
        href: "/locations/urine-test-in-chandigarh",
        icon: "FiMapPin",
        badge: "Chandigarh Location",
        badgeColor: "bg-sky-100 text-sky-800 border-sky-200",
        btnText: "Visit Chandigarh Page",
        tracking: "price-interlink-location",
      },
    ],
  },

  cta: {
    title: "Book Your Urine Test in Chandigarh Today",

    description:
      "Affordable pricing, fast digital reports, and convenient sample collection across Chandigarh and the Tricity.",

    offerPrice: getTestPrice('urine-examination'),

    actualPrice: 165,

    buttonText: "Book a Test",

    testName: "Urine Test",

    blogUrl: "/blogs/urine-routine-test-guide",

    serviceUrl: "/locations/urine-test-in-chandigarh",

    locationUrl: "/tests/urine-examination",

    packageUrl: "/packages",

    highlights: ["Easy Sample Collection", "Digital Report", "Affordable Rate", "Fast Turnaround"],
  },
},
{
  slug: "full-body-checkup-price-panchkula",
  seo: {
    title: "Full Body Checkup Price in Panchkula | ₹799 to ₹1,800",
    description: "Check full body checkup price in Panchkula for the Executive package (₹1,800) and options from ₹799, with home sample collection, digital reports & easy booking.",
    keywords: [
      "full body checkup price in panchkula", "full body checkup cost in panchkula", "full body checkup price",
      "full body test price", "complete body checkup price", "whole body checkup price",
      "full body checkup under 1000", "full body checkup package price", "full body checkup near me",
    ],
  },
  hero: {
    badge: "Quality Testing Standards",
    title: "Full Body Checkup Price in Panchkula",
    subtitle: "Check the full body checkup price in Panchkula and book with home sample collection or a walk-in at Sector 21 with Shyam Labs.",
    image: "/prices/full-body-checkup-price-panchkula.webp",
  },
  priceCard: {
    actualPrice: 2500, offerPrice: 1800, offerText: "Offer Price", reportTime: "24-48 Hours",
    fasting: "10-12 Hours", sampleType: "Blood", homeCollection: true, labVisit: true,
    includes: { title: "Every Booking Includes", items: ["Home Sample Collection Available", "Digital Report on WhatsApp & Email", "No Advance Payment Required"] },
  },
  whyGetTest: {
    title: "Why Get a Full Body Checkup in Panchkula",
    description: "Raised sugar, cholesterol or thyroid levels can go unnoticed for years. One sample visit lets you review them together.",
    reasons: [
      { title: "Spots Silent Changes", description: "Checks sugar, HbA1c, lipids and thyroid, which often shift before you feel unwell." },
      { title: "Covers Key Organs", description: "Liver, kidney, blood count, iron, vitamin and cardiac risk tests give your doctor a wider picture." },
      { title: "Choose What You Need", description: "The Executive package is ₹1,800; smaller options start at ₹799." },
    ],
  },
  faqs: [
    { question: "How much does a full body checkup cost in Panchkula?", answer: "The Executive Full Body Checkup is ₹1,800. Smaller options are ₹799, ₹999 and ₹1,199." },
    { question: "Is there a full body checkup under ₹1000?", answer: "Yes. ₹799 covers blood count, sugar, HbA1c, thyroid, liver, kidney, lipid, iron and urine. ₹999 adds vitamin D and B12." },
    { question: "Is home sample collection available in Panchkula?", answer: "Yes, home sample collection is available in Panchkula. Confirm any collection charge when you book." },
    { question: "Is fasting required?", answer: "Yes, fast for 10-12 hours. Plain water is allowed. Ask your doctor about diabetes medicines." },
    { question: "How soon will I get my report?", answer: "Reports are typically delivered digitally within 24-48 hours of sample collection." },
  ],
  relatedTests: ["cbc-test", "blood-sugar-test", "hba1c-test", "lipid-profile", "thyroid-profile-test", "liver-function-test", "kidney-function-test", "urine-examination"],
  interlinks: {
    badge: "Included Services & Local Availability",
    heading: "What's Included & Nearby Availability",
    description: "Checking the full body checkup price? See what is included and how to book near you.",
    items: [
      { title: "What's Included in This Price?", subtitle: "Full Body Checkup Details", description: "See every test, preparation and report time.", href: "/packages/executive-full-body-checkup", icon: "FiActivity", badge: "Package Details", badgeColor: "bg-teal-100 text-teal-800 border-teal-200", btnText: "Explore Package", tracking: "price-interlink-service" },
      { title: "Available Near You in Panchkula", subtitle: "Location & Home Collection", description: "Find our Sector 21 centre and collection coverage.", href: "/locations/panchkula", icon: "FiMapPin", badge: "Panchkula Location", badgeColor: "bg-sky-100 text-sky-800 border-sky-200", btnText: "Visit Panchkula Page", tracking: "price-interlink-location" },
    ],
  },
  cta: {
    title: "Book Your Full Body Checkup in Panchkula Today",
    description: "Clear pricing, digital reports and home sample collection across Panchkula.",
    offerPrice: 1800, actualPrice: 2500, buttonText: "Book a Test", testName: "Full Body Checkup",
    blogUrl: "/blogs/full-body-checkup-test-list", serviceUrl: "/packages/executive-full-body-checkup",
    locationUrl: "/locations/panchkula", packageUrl: "/packages",
    highlights: ["Home Sample Collection", "Digital Report", "Affordable Rate", "Fast Turnaround"],
  },
}
];





