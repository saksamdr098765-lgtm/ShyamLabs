import TrackingLink from "@/app/components/TrackingLink";
import TrackedWhatsappLink from "@/app/components/TrackedWhatsappLink";
import SITE_CONFIG from "@/app/siteConfig";
import {
  FiHome,
  FiArrowRight,
  FiCheckCircle,
  FiCalendar,
  FiClock,
  FiShield,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

export default function HomeCollection({ location }) {
  const city = location.city || "Panchkula";
  const isConfirmedCity = (SITE_CONFIG.confirmedServiceAreas || ["Panchkula"])
    .map((c) => c.toLowerCase())
    .includes(city.toLowerCase());

  const benefits = [
    isConfirmedCity ? "Home Sample Collection" : "On-Request Home Collection",
    "Partner Lab Processing",
    "Digital Reports",
    "Sector 21 Panchkula Centre",
    "Published Test Prices",
    "WhatsApp Scheduling",
  ];

  const steps = [
    {
      icon: FiCalendar,
      title: "Book Appointment",
      text: isConfirmedCity
        ? "Choose a convenient date & time for sample collection."
        : `Call or WhatsApp to confirm home collection availability in ${city}.`,
    },
    {
      icon: FiHome,
      title: "Sample Collection",
      text: "Sample collected at your doorstep or at Booth 199, Sector 21, Panchkula.",
    },
    {
      icon: FiShield,
      title: "Partner Lab Processing",
      text: "Tests are processed at a partner laboratory.",
    },
    {
      icon: FiClock,
      title: "Receive Reports",
      text: SITE_CONFIG.trustFlags.reportTimeText,
    },
  ];

  return (
    <section className="bg-white py-8 sm:py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-6 lg:grid-cols-[1fr_400px] lg:gap-10">
          {/* Left */}
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-[#0A4F8A]">
              <FiHome className="h-3.5 w-3.5" />
              Home Sample Collection
            </span>

            <h2 className="mt-3 text-2xl font-black leading-tight text-slate-900 sm:text-3xl lg:text-4xl">
              {isConfirmedCity
                ? `Home Blood Sample Collection in ${city}`
                : `Home Sample Collection Inquiries in ${city}`}
            </h2>

            <p className="mt-3 text-xs leading-5 text-slate-600 sm:text-base sm:leading-7">
              {isConfirmedCity
                ? "Home sample collection is available in Panchkula. Tests are processed at a partner laboratory."
                : `Home sample collection in ${city} is available on request. Contact us via call or WhatsApp to confirm slot availability, or visit Booth No. 199, Sector 21, Panchkula.`}
            </p>

            {/* Benefits */}
            <div className="mt-4 grid grid-cols-2 gap-2 sm:gap-3">
              {benefits.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-2.5 shadow-2xs"
                >
                  <FiCheckCircle className="h-4 w-4 shrink-0 text-[#78BE43]" />
                  <span className="text-xs font-medium text-slate-800 sm:text-sm">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="mt-5 flex flex-wrap gap-2.5">
              <TrackedWhatsappLink
                text={`Hi, I want to book Home Sample Collection in ${location.city || "Panchkula"}.`}
                location={`location-home-collection-whatsapp-${location.city}`}
                className="inline-flex items-center gap-2 rounded-xl bg-green-600 px-5 py-3 text-xs font-bold text-white transition hover:bg-green-700 sm:text-sm"
              >
                <FaWhatsapp className="text-base" />
                Book via WhatsApp
              </TrackedWhatsappLink>

              <TrackingLink
                href="/services/home-sample-collection"
                tracking={`location-home-collection-learn-more-${location.city}`}
                className="inline-flex items-center gap-2 rounded-xl border border-[#0A4F8A] bg-blue-50 px-5 py-3 text-xs font-bold text-[#0A4F8A] transition hover:bg-[#0A4F8A] hover:text-white sm:text-sm"
              >
                <span>Home Collection Process</span>
                <FiArrowRight />
              </TrackingLink>
            </div>
          </div>

          {/* Right */}
          <div className="rounded-2xl bg-gradient-to-br from-[#0A4F8A] via-blue-900 to-slate-900 p-4 text-white shadow-xl sm:p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15">
              <FiHome className="h-6 w-6" />
            </div>

            <h3 className="mt-3 text-lg font-bold sm:text-xl">
              How It Works
            </h3>

            <div className="mt-4 space-y-2.5">
              {steps.map((step) => {
                const Icon = step.icon;

                return (
                  <div
                    key={step.title}
                    className="flex gap-3 rounded-xl bg-white/10 p-2.5 backdrop-blur"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/15">
                      <Icon className="h-4 w-4" />
                    </div>

                    <div>
                      <h4 className="text-xs font-bold text-white sm:text-sm">
                        {step.title}
                      </h4>
                      <p className="mt-0.5 text-[11px] text-blue-100 leading-4">
                        {step.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
