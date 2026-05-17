import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SharedSections";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://jguni.in"),
  title: {
    default: "JG University Ahmedabad | AI, B.Tech, MBA & Future-Ready Programs",
    template: "%s | JG University",
  },
  description:
    "Explore JG University's future-ready programmes in AI, cyber security, business, engineering, computing and applied sciences.",
  keywords: ["JG University", "Ahmedabad University", "BBA", "B.Tech", "MBA", "AI Programs", "Future Ready"],
  openGraph: {
    title: "JG University Ahmedabad",
    description: "Future-ready programmes in AI, cyber security, business, and more.",
    url: "https://jguni.in",
    siteName: "JG University",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "JG University Ahmedabad",
    description: "Explore our future-ready programmes.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "CollegeOrUniversity",
              name: "JG University",
              url: "https://jguni.in",
              address: {
                "@type": "PostalAddress",
                streetAddress: "ASIA Campus, Drive In Road, Thaltej",
                addressLocality: "Ahmedabad",
                addressRegion: "Gujarat",
                postalCode: "380054",
                addressCountry: "IN",
              },
            }),
          }}
        />
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
