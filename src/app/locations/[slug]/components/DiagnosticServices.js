import { services } from "@/app/data/services";
import SITE_CONFIG from "@/app/siteConfig";
import TrackingLink from "@/app/components/TrackingLink";
import {
  FiArrowRight,
  FiCheckCircle,
  FiActivity,
} from "react-icons/fi";

export default function DiagnosticServices({ location }) {
  const availableServices = (services || []).filter((service) =>
    (location.services || []).includes(service.slug)
  );
  const isConfirmedCity = (SITE_CONFIG.confirmedServiceAreas || ["Panchkula"])
    .map((c) => c.toLowerCase())
    .includes((location.city || "").toLowerCase());

  const features = [
    "Partner Lab Processing",
    "Home Sample Collection",
    "Digital Reports on WhatsApp",
    "Collection Centre in Panchkula",
    "Clear Price Listing",
    `Open ${SITE_CONFIG.openingHoursDisplay}`,
  ];

  return (
    <section className="bg-slate-50 py-8 sm:py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-[#0A4F8A]">
            Diagnostic Services
          </span>

          <h2 className="mt-3 text-2xl font-black leading-tight text-slate-900 sm:text-3xl lg:text-4xl">
            {isConfirmedCity
              ? `Diagnostic Services in ${location.city || "Panchkula"}`
              : `Sample Collection Services for ${location.city} (On Request)`}
          </h2>

          <p className="mt-3 text-xs leading-5 text-slate-600 sm:text-base sm:leading-7">
            {SITE_CONFIG.safeCopy.labDescription}
          </p>
        </div>

        {/* Services Grid */}
        <div className="mt-6 grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-3">
          {availableServices.map((service) => (
            <TrackingLink
              key={service.slug}
              href={`/services/${service.slug}`}
              tracking={`location-diagnostic-service-${service.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-3.5 sm:p-5 shadow-2xs transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
            >
              <div>
                <div className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-blue-100 text-[#0A4F8A] group-hover:bg-[#0A4F8A] group-hover:text-white transition-colors">
                  <FiActivity className="text-lg sm:text-xl" />
                </div>

                <h3 className="mt-3 text-sm font-bold text-slate-900 group-hover:text-[#0A4F8A] sm:text-base">
                  {service.title}
                </h3>

                <p className="mt-1 text-xs leading-5 text-slate-600 sm:text-sm">
                  {service.shortDescription}
                </p>
              </div>

              <div className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#0A4F8A] sm:text-sm">
                <span>View Service Details</span>
                <FiArrowRight className="text-xs transition-transform group-hover:translate-x-0.5" />
              </div>
            </TrackingLink>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-8 rounded-2xl bg-white p-4 shadow-xs ring-1 ring-slate-200 sm:p-7 lg:flex lg:items-center lg:justify-between">
          <div>
            <h3 className="text-lg font-bold text-slate-900 sm:text-xl">
              Why Choose Our Diagnostic Services?
            </h3>

            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {features.map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <FiCheckCircle className="text-xs text-[#78BE43] shrink-0" />
                  <span className="text-xs text-slate-700 font-medium">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 shrink-0 lg:mt-0">
            <TrackingLink
              href="/contact"
              tracking={`location-diagnostic-book-${location.city}`}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0A4F8A] px-5 py-3 text-xs font-bold text-white transition hover:bg-blue-800 sm:w-auto sm:text-sm"
            >
              Book Test in {location.city || "Panchkula"}
              <FiArrowRight />
            </TrackingLink>
          </div>
        </div>
      </div>
    </section>
  );
}
