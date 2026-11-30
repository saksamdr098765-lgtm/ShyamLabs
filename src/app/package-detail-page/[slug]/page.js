import { notFound } from "next/navigation";
import PackageDetailPage from "./packagedetailpageClient";
import packagesData from "@/app/packagesData";

const EXCLUDED_PACKAGE_SLUGS = new Set([
  "home-sample-collection",
  "fasting-blood-sugar",
  "random-blood-sugar",
  "lipid-profile-test",
  "vitamin-d3-vitamin-b12-screening",
]);

export async function generateStaticParams() {
  return packagesData
    .filter((pac) => !EXCLUDED_PACKAGE_SLUGS.has(pac.slug))
    .map((pac) => ({
      slug: pac.slug,
    }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;

  const packageData = packagesData.find(
    (pkg) => pkg.slug === slug && !EXCLUDED_PACKAGE_SLUGS.has(pkg.slug)
  );

  if (!packageData) {
    return {
      title: "Package Not Found",
    };
  }

  const rawTitle = packageData.seo?.title || packageData.name;
  const cleanTitle = rawTitle
    .replace(/\s*\|\s*(Shyam Labs|Shyam Budget Friendly Labs|Shyam Pathology Lab)\s*$/i, "")
    .trim();

  const description =
    packageData.shortDescription ||
    packageData.description ||
    `Book ${packageData.name} with home sample collection in Panchkula from Shyam Labs. Digital reports delivered on WhatsApp.`;

  const url = `https://www.shyambudgetfriendlylabs.com/package-detail-page/${slug}`;

  return {
    title: cleanTitle,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: cleanTitle,
      description,
      url,
      siteName: "Shyam Labs",
      images: [
        {
          url: "/og-default.jpg",
          width: 1200,
          height: 630,
          alt: packageData.name,
        },
      ],
      locale: "en_IN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: cleanTitle,
      description,
      images: ["/og-default.jpg"],
    },
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const packageData = packagesData.find(
    (pkg) => pkg.slug === slug && !EXCLUDED_PACKAGE_SLUGS.has(pkg.slug)
  );

  if (!packageData) {
    notFound();
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://www.shyambudgetfriendlylabs.com/",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Health Packages",
                item: "https://www.shyambudgetfriendlylabs.com/packages",
              },
              {
                "@type": "ListItem",
                position: 3,
                name: packageData.name,
                item: `https://www.shyambudgetfriendlylabs.com/package-detail-page/${packageData.slug}`,
              },
            ],
          }),
        }}
      />
      <PackageDetailPage packageData={packageData} />
    </>
  );
}
