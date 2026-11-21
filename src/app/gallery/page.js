import GalleryClient from "./GalleryClient";

export const metadata = {
  title: "Gallery",
  description:
    "View our collection centre facilities and diagnostic services at Shyam Budget Friendly Labs in Panchkula.",
  alternates: {
    canonical: "https://www.shyambudgetfriendlylabs.com/gallery",
  },
  openGraph: {
    title: "Lab Gallery | Shyam Labs",
    description: "Collection centre facilities and diagnostic services in Panchkula.",
    url: "https://www.shyambudgetfriendlylabs.com/gallery",
    siteName: "Shyam Labs",
    images: [
      {
        url: "/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "Shyam Budget Friendly Labs Gallery",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lab Gallery | Shyam Labs",
    description: "Collection centre facilities and diagnostic services in Panchkula.",
    images: ["/og-default.jpg"],
  },
};

export default function GalleryPage() {
  return <GalleryClient />;
}
