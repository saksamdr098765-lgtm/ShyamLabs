"use client"
import { SITE_CONFIG } from '@/app/siteConfig'
import React, { useState } from 'react'
const { fullName, address, map } = SITE_CONFIG
export default function Location() {
  const [showMap, setShowMap] = useState(false)
  const addressText =
    typeof address === "object"
      ? (address.full || `${address.line1}, ${address.city}`)
      : address

  return (
    <div className="border-t border-slate-200 py-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-6">
        <div>
          <span className="text-sm font-semibold tracking-wider text-[#15803d] uppercase">
            Visit Our Collection Centre
          </span>

          <h3 className="mt-2 text-2xl md:text-3xl font-black text-slate-900">
            {fullName}
          </h3>

          <p className="mt-2 text-slate-600">
            {addressText}
          </p>
        </div>

        <a
          href="https://maps.app.goo.gl/Q2mWu4SqPah42o3R9"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center gap-3 px-6 py-3 rounded-full bg-[#0A4F8A] text-white font-medium hover:bg-[#08345c] transition"
        >
          Get Directions
        </a>
      </div>

      <div className="overflow-hidden rounded-[32px] border border-slate-200 shadow-lg bg-slate-50 h-[350px]">
        {showMap ? (
          <iframe
            src={map}
            title="Shyam Labs Location Map"
            width="100%"
            height="350"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-4 p-6 text-center">
            <p className="max-w-md text-sm font-medium text-slate-700">
              {addressText}
            </p>
            <button
              type="button"
              onClick={() => setShowMap(true)}
              className="min-h-[44px] cursor-pointer rounded-full bg-[#0A4F8A] px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#08345c] transition"
            >
              Load Interactive Google Map
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
