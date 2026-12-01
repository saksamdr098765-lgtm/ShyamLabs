import TrackingLink from "@/app/components/TrackingLink";
import TrackedPhoneLink from "@/app/components/TrackedPhoneLink";
import TrackedWhatsappLink from "@/app/components/TrackedWhatsappLink";
import SITE_CONFIG from "@/app/siteConfig";
import { tests } from "@/app/data/tests";
import {
  FiArrowRight,
  FiPhone,
  FiActivity,
  FiCheckCircle,
  FiShield,
  FiClock,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

const benefits = [
  "Published Blood Test List",
  "Preventive Health Packages",
  "Home Sample Collection",
  "Digital Reports",
];

const whyUsItems = [
  {
    icon: FiShield,
    title: "Partner Lab Processing",
    text: "Tests are processed at a partner laboratory.",
  },
  {
    icon: FiClock,
    title: "Digital Report Delivery",
    text: SITE_CONFIG.trustFlags.reportTimeText,
  },
  {
    icon: FiCheckCircle,
    title: "Collection Centre",
    text: `${SITE_CONFIG.address.line1}, ${SITE_CONFIG.address.city} (${SITE_CONFIG.openingHoursShort}).`,
  },
];

export default function CTA({ location }) {
  const isConfirmedCity = (SITE_CONFIG.confirmedServiceAreas || ["Panchkula"])
    .map((c) => c.toLowerCase())
    .includes((location.city || "").toLowerCase());

  return (
    <section className="bg-white py-8 sm:py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0A4F8A] via-blue-900 to-slate-900 p-5 text-white shadow-xl sm:rounded-3xl sm:p-8 lg:p-10">
          {/* Background Glow */}
          <div className="absolute -left-20 -bottom-20 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute -right-20 -top-20 h-48 w-48 rounded-full bg-white/10 blur-2xl" />

          <div className="relative grid gap-6 lg:grid-cols-[1fr_360px] lg:items-center lg:gap-10">
            {/* Left */}
            <div>
              <span className="inline-flex items-center rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur">
                Collection Centre &amp; Partner Lab Processing
              </span>

              <h2 className="mt-3 text-2xl font-black leading-tight text-white sm:text-3xl lg:text-4xl">
                Book Your Diagnostic Test in{" "}
                <span className="text-green-300">{location.city || "Panchkula"}</span>
              </h2>

              <p className="mt-3 text-xs leading-5 text-blue-100 sm:text-base sm:leading-7">
                {isConfirmedCity
                  ? "Visit Booth No. 199, Sector 21, Panchkula or schedule home sample collection across Panchkula."
                  : `Home sample collection in ${location.city} is available on request. Call or WhatsApp to confirm availability.`}
              </p>

              {/* Benefits */}
              <div className="mt-4 grid grid-cols-2 gap-2">
                {benefits.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 rounded-xl bg-white/10 p-2.5 backdrop-blur"
                  >
                    <FiCheckCircle className="text-[#78BE43] text-xs shrink-0" />
                    <span className="text-xs font-medium text-white">{item}</span>
                  </div>
                ))}
              </div>

              {/* Buttons */}
              <div className="mt-5 flex flex-wrap gap-2.5">
                <TrackingLink
                  href="/packages"
                  tracking={`location-cta-packages-${location.city}`}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#15803d] px-5 py-3 text-xs font-bold text-white transition hover:bg-[#166534] sm:text-sm"
                >
                  View Packages
                  <FiArrowRight />
                </TrackingLink>

                <TrackedWhatsappLink
                  text={`Hi, I want to book a diagnostic test in ${location.city || "Panchkula"}.`}
                  location={`location-cta-whatsapp-${location.city}`}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-600 px-5 py-3 text-xs font-bold text-white transition hover:bg-green-700 sm:text-sm"
                >
                  <FaWhatsapp className="text-base" />
                  WhatsApp
                </TrackedWhatsappLink>

                <TrackedPhoneLink
                  phone={SITE_CONFIG.phone}
                  tracking={`location-cta-call-${location.city}`}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/5 px-5 py-3 text-xs font-bold text-white backdrop-blur transition hover:bg-white/10 sm:text-sm"
                >
                  <FiPhone className="text-xs" />
                  Call Now
                </TrackedPhoneLink>
              </div>
            </div>

            {/* Right Card */}
            <div className="rounded-xl bg-white/10 p-4 backdrop-blur-xl sm:rounded-2xl sm:p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15">
                <FiActivity className="text-2xl" />
              </div>

              <h3 className="mt-3 text-lg font-bold">
                Why Patients Choose Us
              </h3>

              <div className="mt-4 space-y-3">
                {whyUsItems.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div key={item.title} className="flex gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10">
                        <Icon className="text-sm" />
                      </div>

                      <div>
                        <h4 className="text-xs font-bold text-white sm:text-sm">
                          {item.title}
                        </h4>
                        <p className="mt-0.5 text-xs text-blue-100 leading-4">
                          {item.text}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Stats */}
              <div className="mt-4 grid grid-cols-2 gap-2 border-t border-white/15 pt-3 text-center">
                <div>
                  <span className="block text-xl font-black sm:text-2xl">
                    {tests.length}
                  </span>
                  <p className="text-[10px] text-blue-100">Tests Listed</p>
                </div>

                <div>
                  <span className="block text-xl font-black sm:text-2xl">
                    Digital
                  </span>
                  <p className="text-[10px] text-blue-100">WhatsApp Reports</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
