import { publicOrigin } from "@/lib/site-url";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { Fraunces, Geist } from "next/font/google";
import { cn } from "@/lib/utils";
import { serializeStructuredData } from "@/lib/structured-data";
import { MotionProvider } from "@/components/motion/motion-provider";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});
// The optical-size axis gives large headings their finer cut.
const fraunces = Fraunces({ subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"], variable: "--font-fraunces" });

export const metadata: Metadata = {
  metadataBase: new URL(publicOrigin()),
  title: {
    default: "Purpose Course — Discover. Clarify. Live. Impact.",
    template: "%s · Purpose Course",
  },
  description:
    "Purpose Course offers four learning pathways across twelve progressive levels, with facilitated sessions, aligned assessment and a growing learning community.",
  keywords: [
    "purpose course",
    "purpose discovery",
    "identity",
    "calling",
    "mentorship",
    "online school",
    "Christian leadership",
  ],
  openGraph: {
    title: "Purpose Course — Discover. Clarify. Live. Impact.",
    description:
      "A 15-week journey through Identity, Source, Purpose, Potential and Destiny — with articles, resources and a learning community.",
    siteName: "Purpose Course",
    type: "website",
    images: [{ url: "/images/hero-workshop.jpg", width: 1600, height: 1068, alt: "Participants attending a facilitated workshop" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/images/hero-workshop.jpg"],
    title: "Purpose Course — Discover. Clarify. Live. Impact.",
    description:
      "Four pathways, twelve levels and fifty-one facilitated sessions. Build a life that expresses your God-given assignment.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={cn("font-sans", geist.variable, fraunces.variable)}>
      <body className="min-h-screen bg-paper text-ink antialiased">
        <a href="#main" className="skip-link">Skip to content</a>
        <MotionProvider>
          <div id="main">{children}</div>
        </MotionProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeStructuredData({
              "@context": "https://schema.org",
              "@type": "EducationalOrganization",
              name: "Purpose Course",
              description:
                "Purpose Course is a 15-week journey of purpose discovery in three levels: Foundation, Intermediate and Advanced.",
              email: "schoolofpurposeandleadership@gmail.com",
              telephone: "+256708376997",
              address: { "@type": "PostalAddress", addressCountry: "UG" },
            }),
          }}
        />
      </body>
    </html>
  );
}
