import Link from "next/link";
import Image from "next/image";
import { blogs } from "@/app/data/blogs";
import { FaArrowRight } from "react-icons/fa";
import SITE_CONFIG from "@/app/siteConfig";
import PageBreadcrumb from "@/app/components/PageBreadcrumb";
import { blogsSchema } from "@/schema/blogsSchema";

export const metadata = {
  title: "Health Blogs & Diagnostic Insights",
  description:
    "Read helpful guides on blood tests, normal ranges, preventive healthcare, and diagnostic test awareness from Shyam Budget Friendly Labs.",
  alternates: {
    canonical: `${SITE_CONFIG.url}/blogs`,
  },
  openGraph: {
    title: "Health Blogs & Diagnostic Insights",
    description:
      "Helpful articles on blood tests, normal ranges, preventive healthcare, and wellness.",
    url: `${SITE_CONFIG.url}/blogs`,
    siteName: SITE_CONFIG.name,
    images: [
      {
        url: "/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "Shyam Budget Friendly Labs Blog",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Health Blogs & Diagnostic Insights",
    description:
      "Helpful articles on blood tests, normal ranges, preventive healthcare, and wellness.",
    images: ["/og-default.jpg"],
  },
};

export default function BlogPage() {
  return (
    <main className="bg-white min-h-screen">
      {blogsSchema.map((schema, index) => (
        <script
          key={schema["@id"] || index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema),
          }}
        />
      ))}
      {/* Grid Background */}
      <div
        className="fixed inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(#0A4F8A 1px, transparent 1px), linear-gradient(90deg, #0A4F8A 1px, transparent 1px)",
          backgroundSize: "70px 70px",
        }}
      />

      {/* Hero */}
      <section className="pt-28 pb-12 sm:pt-32 sm:pb-16 lg:pt-36 relative">
        <div className="max-w-7xl mx-auto px-5">
          <PageBreadcrumb
            items={[
              { name: "Home", href: "/" },
              { name: "Blogs", href: "/blogs" },
            ]}
          />
          <span className="text-xs font-bold uppercase tracking-wider text-[#78BE43]">
            SHYAM LABS
          </span>

          <h1 className="mt-3 text-3xl sm:text-4xl md:text-6xl font-black text-slate-900 max-w-4xl">
            Health Insights & Diagnostic Awareness
          </h1>

          <p className="mt-4 text-slate-600 max-w-2xl text-sm sm:text-base">
            Expert articles about blood tests, preventive healthcare, pathology diagnostics and wellness guidance.
          </p>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-5 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {(blogs || []).map((blog) => (
            <Link
              key={blog.slug}
              href={`/blogs/${blog.slug}`}
              className="group bg-white border shadow-xl border-slate-100 rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-50 flex items-center justify-center p-2">
                  <Image
                    src={blog.coverImage || blog.image || "/og-default.jpg"}
                    alt={blog.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-contain p-1 group-hover:scale-105 transition duration-500"
                  />
                </div>

                <div className="p-6">
                  <span className="text-[#78BE43] text-xs font-bold uppercase tracking-wider">
                    {blog.publishedAt || blog.date || "Latest Update"}
                  </span>

                  <h2 className="mt-2 text-lg font-bold text-slate-900 group-hover:text-[#0A4F8A]">
                    {blog.title}
                  </h2>

                  <p className="mt-2 text-slate-600 text-xs leading-5 line-clamp-3">
                    {blog.excerpt || blog.description}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-0">
                <div className="flex items-center gap-2 text-[#0A4F8A] text-xs font-bold">
                  Read Article
                  <FaArrowRight className="group-hover:translate-x-1 transition" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}