import React from 'react'
import TrackingLink from "@/app/components/TrackingLink";

export default function BlogReference({block,index}) {
  return (
      <section key={index} className="my-10 rounded-2xl border border-slate-200 bg-slate-50 p-6">
      <h2 className="mb-2 text-xl sm:text-2xl font-bold text-slate-900">
        Clinical References &amp; Sources
      </h2>
      <p className="mb-4 text-xs sm:text-sm font-medium text-slate-600">
        Information is based on the authoritative clinical sources listed below:
      </p>

      <ul className="space-y-3">
        {block.items.map((item, i) => (
          <li key={i} className="text-sm leading-6 text-slate-700">
            <TrackingLink
              href={item.url}
              tracking={`blog-reference-${item.title}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#0A4F8A] underline underline-offset-2 hover:text-blue-900"
            >
              {item.title}
            </TrackingLink>

            {item.publisher && (
              <span className="text-slate-500"> — {item.publisher}</span>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}
