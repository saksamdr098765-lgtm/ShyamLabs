// app/siteConfig.js

export const SITE_CONFIG = {
  name: "Shyam Labs",
  shortName: "Shyam Labs",
  fullName: "Shyam Budget Friendly Labs",
  legalName: "Shyam Budget Friendly Labs",
  tagline: "Quality Healthcare, Budget Friendly Prices",
  description:
    "Book blood tests, full body checkups, and diagnostic packages with Shyam Labs in Panchkula and Chandigarh. Home sample collection and fast digital reports on WhatsApp.",
  url: "https://www.shyambudgetfriendlylabs.com",
  domain: "www.shyambudgetfriendlylabs.com",
  logo: "/logo.png",
  ogImage: "/og-default.jpg",
  favicon: "/favicon.ico",
  hours: "08:00-17:00",
  hoursShort: "08:00 AM – 05:00 PM",
  openingHoursShort: "Daily: 08:00 AM – 05:00 PM",
  openingHoursDisplay: "Daily (Including Sunday): 08:00 AM – 05:00 PM",
  openingHoursSchema: "Mo-Su 08:00-17:00",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "08:00",
      closes: "17:00",
    },
  ],
  phone: "+919914899300",
  whatsapp: "+919914899300",
  email: "Shyambudgetfriendlylabs@gmail.com",

  // Service Area Configuration (default only Panchkula confirmed)
  confirmedServiceAreas: ["Panchkula"],
  sublineServiceAreas: "Home sample collection in Panchkula. Chandigarh, Mohali and Zirakpur on request.",
  serviceAreaSubline: "Home sample collection in Panchkula. Chandigarh, Mohali and Zirakpur on request.",

  // Fee Policy (null until client confirms no-surcharge policy)
  feePolicyText: null,

  address: {
    line1: "Booth No. 199, Sector 21",
    city: "Panchkula",
    state: "Haryana",
    postalCode: "134117",
    country: "India",
    full: "Booth No. 199, Sector 21, Panchkula, Near Doon Public School, 134117",
  },
  map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3431.5109284091914!2d76.8636953!3d30.675897600000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390f9500032dbeaf%3A0xab7c836a1163472b!2sShyam%20buget%20Friendly%20labs!5e0!3m2!1sen!2sin!4v1781007086450!5m2!1sen!2sin",

  social: {
    instagram: "https://www.instagram.com/shyambudgetfriendlylabs?utm_source=qr",
    facebook: "",
  },

  // Trust & Verification Flags (All default to null/false)
  trustFlags: {
    nablStatus: false,
    nablCertNumber: null,
    partnerLabName: null,
    partnerLabAccreditation: null,
    medicalReviewerName: null,
    medicalReviewerRegNo: null,
    reportTimeText: "Reports typically within 24 hours, depending on the test",
    packageNameRightsConfirmed: false,
    testimonialsVerified: false,
    googleReviewsUrl: null, // Set to Google Maps review link once verified
    trainedPhlebotomistsClaim: false,
    equipmentClaim: null,
    qualityControlClaim: null,
    hoursConfirmed: false,
    legalPagesConfirmed: false,
  },

  // Safe factual fallback copy
  safeCopy: {
    labDescription:
      "Home sample collection for diagnostic tests. Tests are processed at a partner laboratory.",
    nablBadgeText: "Partner Lab Processing",
    facilityNotice:
      "Diagnostic collection centre based at Booth 199, Sector 21, Panchkula. Tests are processed at a partner laboratory.",
    reportDisclaimer:
      "Diagnostic test results are for screening purposes. Please consult your physician for clinical diagnosis and treatment guidance.",
    reportTime: "Reports typically within 24 hours, depending on the test",
    doorstepCoverageText: "Home sample collection available in Panchkula.",
    generalPrepNote:
      "Follow instructions given at booking and on your lab slip; fasting requirements vary by test.",
  },

  // Package Names Rights Flags (Rights to be confirmed by the client)
  packageRights: {
    swasthyaMitra: {
      status: "client decision needed",
      rightsConfirmed: false,
      packages: [
        "swasthya-mitra-premium-package",
        "swasthya-mitra-basic",
        "swasthya-mitra-advance",
        "swasthya-mitra-super",
      ],
    },
    aarogyam: {
      status: "client decision needed",
      rightsConfirmed: false,
      packages: [
        "aarogyam-a-pro",
        "aarogyam-b-pro",
        "aarogyam-c-pro",
        "aarogyam-d-pro",
        "aarogyam-e-pro",
        "aarogyam-xl-pro",
        "aarogyam-x-pro-utsh",
        "aarogyam-tax-saver-basic-utsh",
        "aarogyam-tax-saver-advanced-utsh",
      ],
    },
    jaanch: {
      status: "client decision needed",
      rightsConfirmed: false,
      packages: [
        "jaanch-heart-screening",
        "jaanch-heart-advanced",
        "jaanch-heart-comprehensive",
        "jaanch-thyroid-profile-advanced",
        "jaanch-heat-shield-basic",
        "jaanch-heat-shield-advanced",
      ],
    },
    paleo: {
      status: "client decision needed",
      rightsConfirmed: false,
      packages: ["paleo-profile-basic-new"],
    },
  },
};

export default SITE_CONFIG;
