import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://admel-xi.vercel.app"),
  title: {
    default: "Admel — Technology that moves business forward",
    template: "%s | Admel",
  },
  description:
    "Admel is an IT solutions company delivering web, cloud, SaaS, AI, networking, security, and technology advisory services.",
  icons: {
    icon: "/admel-mark.png",
    shortcut: "/admel-mark.png",
  },
  openGraph: {
    title: "Admel — Driving Innovation, Delivering IT Solutions",
    description:
      "One technology partner for web, cloud, SaaS, AI, networking, and IT strategy.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
