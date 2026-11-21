"use client";

import { motion } from "framer-motion";
import {
  FaQuoteRight,
  FaStar,
  FaCheckCircle,
  FaHeartbeat,
  FaShieldAlt,
  FaClock,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { SITE_CONFIG } from "../siteConfig";

const testimonials = [
  {
    name: "Rahul Sharma",
    review:
      "The entire process was smooth, from sample collection to report delivery. Results arrived on time.",
  },
  {
    name: "Priya Verma",
    review:
      "Home collection was very convenient and the phlebotomist was professional and polite.",
  },
  {
    name: "Amit Singh",
    review:
      "Reports were clear and delivered via WhatsApp. Reliable diagnostic service.",
  },
];

export default function Testimonials() {
  const isVerified = SITE_CONFIG?.trustFlags?.testimonialsVerified;
  const reviewsUrl = SITE_CONFIG?.trustFlags?.googleReviewsUrl;

  if (!isVerified) {
    return (
      <section className="relative py-20 lg:py-28 bg-white overflow-hidden">
        {/* Grid */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(#0A4F8A 1px, transparent 1px),
              linear-gradient(90deg, #0A4F8A 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
        />

        {/* Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[700px] w-[700px] bg-gradient-to-r from-green-100/40 to-blue-100/40 blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-5">
          {/* Main Commitment Banner */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-[36px] border border-slate-100 bg-white shadow-xl p-8 md:p-14"
          >
            <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
              <div>
                <span className="inline-flex px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-[#0A4F8A] text-xs font-bold uppercase tracking-wider">
                  PATIENT-FIRST CARE
                </span>

                <h2 className="mt-4 text-3xl sm:text-5xl font-black text-slate-900 leading-tight">
                  Committed To
                  <span className="block text-[#0A4F8A]">
                    Reliable Diagnostic Care.
                  </span>
                </h2>

                <p className="mt-4 text-slate-600 max-w-xl text-sm sm:text-base leading-relaxed">
                  From convenient doorstep sample collection to clear digital reports, we are dedicated to making pathology testing transparent, accessible, and stress-free for families across Panchkula, Chandigarh, Mohali, and Zirakpur.
                </p>
              </div>

              <div className="flex flex-col items-center sm:items-start lg:items-center gap-3">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-slate-50 border border-slate-200 text-slate-700 text-xs font-bold">
                  <FaMapMarkerAlt className="text-[#0A4F8A]" />
                  <span>Booth 199, Sector 21, Panchkula</span>
                </div>

                {reviewsUrl ? (
                  <a
                    href={reviewsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#0A4F8A] px-5 py-3 text-xs font-bold text-white shadow-sm hover:bg-[#08345c] transition"
                  >
                    Read Google Reviews
                  </a>
                ) : (
                  <a
                    href="https://maps.app.goo.gl/Q2mWu4SqPah42o3R9"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-slate-100 hover:bg-slate-200 px-5 py-3 text-xs font-bold text-slate-800 transition"
                  >
                    <FaMapMarkerAlt className="text-[#0A4F8A]" />
                    Find Us on Google Maps
                  </a>
                )}
              </div>
            </div>
          </motion.div>

          {/* Pillars of Patient Trust */}
          <div className="grid md:grid-cols-3 gap-6 mt-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-3xl border border-slate-100 bg-white shadow-sm p-7"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-[#0A4F8A]">
                <FaShieldAlt size={22} />
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-900">
                Trained Phlebotomists
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Experienced phlebotomy staff ensure gentle, hygienic doorstep blood and sample collection using sterile, single-use vacuum collection tubes.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="rounded-3xl border border-slate-100 bg-white shadow-sm p-7"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-[#78BE43]">
                <FaClock size={22} />
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-900">
                Timely Digital Reports
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Standard reporting typically within 24 hours depending on the investigation, delivered conveniently via WhatsApp and Email.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="rounded-3xl border border-slate-100 bg-white shadow-sm p-7"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-50 text-[#0A4F8A]">
                <FaHeartbeat size={22} />
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-900">
                Budget-Friendly Pricing
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Affordable diagnostic rates without hidden convenience fees or doorstep surcharges across Panchkula and surrounding Tricity areas.
              </p>
            </motion.div>
          </div>

          {/* Bottom Trust Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10">
            {[
              "Trained Phlebotomists",
              "Partner Lab Quality",
              "Digital Reports",
              "Doorstep Collection",
            ].map((item) => (
              <div
                key={item}
                className="rounded-2xl bg-slate-50 border border-slate-200/80 p-4 text-center font-semibold text-xs text-slate-700 shadow-2xs"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative py-24 lg:py-32 bg-white overflow-hidden">
      {/* Grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(#0A4F8A 1px, transparent 1px),
            linear-gradient(90deg, #0A4F8A 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[700px] w-[700px] bg-gradient-to-r from-green-100/40 to-blue-100/40 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-5">
        {/* Trust Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-[36px] border border-slate-100 bg-white shadow-xl p-8 md:p-14"
        >
          <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
            <div>
              <div className="flex items-center gap-2 text-[#78BE43]">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} />
                ))}
              </div>

              <h2 className="mt-4 text-4xl md:text-6xl font-black text-slate-900">
                Patient Feedback &amp;
                <span className="block text-[#0A4F8A]">
                  Diagnostic Care
                </span>
              </h2>

              <p className="mt-5 text-slate-600 max-w-xl">
                Accurate diagnostics, quick reporting, and patient-first care have made Shyam Labs a trusted healthcare partner.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Reviews */}
        <div className="grid lg:grid-cols-3 gap-6 mt-12">
          {/* Featured */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 rounded-[36px] bg-gradient-to-br from-[#0A4F8A] to-[#08345c] p-10 text-white relative overflow-hidden"
          >
            <FaQuoteRight className="text-6xl text-white/10" />

            <p className="mt-8 text-2xl leading-relaxed max-w-3xl">
              "{testimonials[0].review}"
            </p>

            <div className="mt-10">
              <h4 className="font-bold text-xl">
                {testimonials[0].name}
              </h4>
            </div>
          </motion.div>

          {/* Side Reviews */}
          <div className="space-y-6">
            {testimonials.slice(1).map((item) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="rounded-[30px] border border-slate-100 bg-white shadow-md p-7"
              >
                <FaQuoteRight className="text-[#0A4F8A]" />

                <p className="mt-4 text-slate-600 leading-relaxed">
                  "{item.review}"
                </p>

                <div className="mt-6 pt-4 border-t border-slate-100">
                  <p className="font-bold text-slate-900">
                    {item.name}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
