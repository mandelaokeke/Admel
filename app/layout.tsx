import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const siteUrl = "https://admel-xi.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Admel — Technology that moves business forward",
    template: "%s | Admel",
  },
  description:
    "Admel is an IT solutions company delivering web, cloud, SaaS, AI, networking, security, and technology advisory services.",
  icons: {
    icon: "/admel-mark.png",
    shortcut: "/admel-mark.png",
    apple: "/admel-mark.png",
  },
  openGraph: {
    title: "Admel — Driving Innovation, Delivering IT Solutions",
    description:
      "One technology partner for web, cloud, SaaS, AI, networking, and IT strategy.",
    url: siteUrl,
    siteName: "Admel",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og.png",
        width: 1731,
        height: 909,
        alt: "Admel — One partner. Every layer connected.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Admel — Driving Innovation, Delivering IT Solutions",
    description:
      "One technology partner for web, cloud, SaaS, AI, networking, and IT strategy.",
    images: ["/og.png"],
  },
  category: "technology",
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Admel",
  url: siteUrl,
  logo: `${siteUrl}/admel-mark.png`,
  email: "admeltech@gmail.com",
  telephone: "+2348116910807",
  description:
    "An IT solutions company delivering web, cloud, SaaS, AI, networking, security, and technology advisory services.",
  founder: [
    { "@type": "Person", name: "Mandela Jude-Okeke" },
    { "@type": "Person", name: "Adams Uthman" },
  ],
  knowsAbout: [
    "Web development",
    "Software as a Service",
    "Cloud computing",
    "Artificial intelligence",
    "Network infrastructure",
    "Cybersecurity",
    "IT consulting",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c"),
          }}
        />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
