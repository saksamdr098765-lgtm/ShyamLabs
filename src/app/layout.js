import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Script from "next/script";
import { SITE_CONFIG } from "./siteConfig";
import FloatingButtons from "./components/FixedButtons";
import Footer from "./components/Footer";
import { layoutSchema } from "@/schema/layoutSchema";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});


const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: "Shyam Labs – Diagnostic Centre & Blood Tests in Panchkula",
    template: "%s | Shyam Labs",
  },
  description:
    "Book blood tests and health checkups with Shyam Labs. Home sample collection in Panchkula. Chandigarh, Mohali and Zirakpur on request. Fast digital reports on WhatsApp.",
  metadataBase: new URL("https://www.shyambudgetfriendlylabs.com/"),
  alternates: {
    canonical: "https://www.shyambudgetfriendlylabs.com/",
  },
  openGraph: {
    title: "Shyam Budget Friendly Labs",
    description: "Diagnostic services and home sample collection in Panchkula. Chandigarh, Mohali and Zirakpur on request.",
    url: "https://www.shyambudgetfriendlylabs.com/",
    siteName: "Shyam Labs",
    type: "website",
    images: [
      {
        url: "/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "Shyam Budget Friendly Labs",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shyam Budget Friendly Labs",
    description: "Diagnostic services and home sample collection in Panchkula. Chandigarh, Mohali and Zirakpur on request.",
    images: ["/og-default.jpg"],
  },
};
export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
         <Script
        src={`https://www.googletagmanager.com/gtag/js?id=G-GD0EY5KGY1`}
        strategy="afterInteractive"
      />

      <Script id="ga-script" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());

          gtag('config', 'G-GD0EY5KGY1');
          gtag('config', 'AW-18240277765');
        `}
      </Script>
      <FloatingButtons></FloatingButtons>
        <Navbar></Navbar>
        {children}
      <Footer></Footer>
      {layoutSchema.map((schema, index) => (
        <script
          key={schema["@id"] || index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema),
          }}
        />
      ))}

        </body>
    </html>
  );
}



