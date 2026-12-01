import TrackedWhatsappLink from "@/app/components/TrackedWhatsappLink";
import SITE_CONFIG from "@/app/siteConfig";
import { tests } from "@/app/data/tests";
import { FiMapPin, FiArrowRight } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

export default function AreasWeServe({ location }) {
  const city = location.city || "Panchkula";
  const isConfirmedCity = (SITE_CONFIG.confirmedServiceAreas || ["Panchkula"])
    .map((c) => c.toLowerCase())
    .includes(city.toLowerCase());
  const areasList = location.areas || ["Sector 21", "Sector 20", "Panchkula"];

  const formatAreaMessage = (area) => {
    const aLower = area.toLowerCase().trim();
    const cLower = city.toLowerCase().trim();
    const otherCities = ["panchkula", "chandigarh", "mohali", "zirakpur", "pinjore", "kalka", "ambala", "patiala", "rajpura"];
    const mentionsCity = aLower === cLower || otherCities.some((c) => aLower.includes(c));
    const placeLabel = mentionsCity ? area : `${area}, ${city}`;
    return `Hi, I want to inquire about booking a blood test in ${placeLabel}. Please share availability and details.`;
  };

  return (
    <section className="bg-slate-50 py-8 sm:py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-[#0A4F8A]">
            <FiMapPin className="h-3.5 w-3.5" />
            Areas Covered
          </span>

          <h2 className="mt-3 text-2xl font-black leading-tight text-slate-900 sm:text-3xl lg:text-4xl">
            {isConfirmedCity
              ? `Diagnostic Services Across ${city} & Nearby Areas`
              : `Sample Collection Inquiries for ${city}`}
          </h2>

          <p className="mt-3 text-xs leading-5 text-slate-600 sm:text-base sm:leading-7">
            {isConfirmedCity
              ? "Click any area below to book home sample collection or inquire about service availability via WhatsApp."
              : `Home sample collection in ${city} is available on request. Click a locality below to confirm availability via WhatsApp.`}
          </p>
        </div>

        {/* Areas Grid */}
        <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 sm:gap-3">
          {areasList.map((area) => (
            <TrackedWhatsappLink
              key={area}
              text={formatAreaMessage(area)}
              location={`location-area-${area.toLowerCase().replace(/\s+/g, "-")}`}
              className="group flex items-center justify-between gap-1.5 rounded-xl border border-slate-200 bg-white p-3 shadow-2xs transition hover:-translate-y-0.5 hover:border-green-400 hover:bg-green-50/50 hover:shadow-md"
            >
              <div className="flex items-center gap-2 min-w-0">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-[#0A4F8A] group-hover:bg-green-600 group-hover:text-white transition-colors">
                  <FiMapPin className="text-xs" />
                </span>

                <span className="truncate text-xs font-semibold text-slate-800 group-hover:text-green-800 sm:text-sm">
                  {area}
                </span>
              </div>

              <FaWhatsapp className="text-xs shrink-0 text-slate-300 group-hover:text-green-600 transition-colors" />
            </TrackedWhatsappLink>
          ))}
        </div>

        {/* Bottom Cards */}
        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-6">
            <h3 className="text-base font-bold text-slate-900 sm:text-lg">
              Healthcare Close to You in {location.city || "Panchkula"}
            </h3>

            <p className="mt-2 text-xs leading-5 text-slate-600 sm:text-sm">
              Whether you live in central {location.city || "Panchkula"} or nearby areas, our diagnostic collection services provide dependable health screening with timely reporting and compassionate patient care.
            </p>

            <div className="mt-4">
              <TrackedWhatsappLink
                text={`Hi, I live in ${location.city || "Panchkula"} and want to inquire about blood testing services.`}
                location={`location-areas-inquire-${location.city}`}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0A4F8A] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-blue-800 sm:text-sm"
              >
                Inquire for Your Area
                <FiArrowRight />
              </TrackedWhatsappLink>
            </div>
          </div>

          <div className="rounded-2xl bg-gradient-to-br from-[#78BE43] via-green-600 to-teal-700 p-4 text-white shadow-lg sm:p-6">
            <h3 className="text-base font-bold sm:text-lg">
              {isConfirmedCity ? "Home Sample Collection Available" : "Home Sample Collection on Request"}
            </h3>

            <p className="mt-2 text-xs leading-5 text-green-100 sm:text-sm">
              {isConfirmedCity
                ? `Doorstep blood sample collection across ${city}. Collection centre at Booth No. 199, Sector 21, Panchkula.`
                : `Home sample collection in ${city} is available on request. Call or WhatsApp ${SITE_CONFIG.phone} to confirm slot availability.`}
            </p>

            <div className="mt-4 flex items-center justify-between gap-4">
              <div className="flex gap-3 text-center">
                <div>
                  <p className="text-lg font-black">{areasList.length}</p>
                  <p className="text-[10px] text-green-100">Areas Listed</p>
                </div>
                <div>
                  <p className="text-lg font-black">{tests.length}</p>
                  <p className="text-[10px] text-green-100">Tests Listed</p>
                </div>
              </div>

              <TrackedWhatsappLink
                text={`Hi, I want to inquire about Home Sample Collection in ${city}.`}
                location={`location-areas-home-collection-whatsapp-${city}`}
                className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-green-800 transition hover:bg-emerald-50 sm:text-sm"
              >
                <FaWhatsapp className="text-green-600" />
                {isConfirmedCity ? "Book Home Collection" : "Confirm on WhatsApp"}
              </TrackedWhatsappLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
