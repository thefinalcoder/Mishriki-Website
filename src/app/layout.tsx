import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { MotionObserver } from "@/components/MotionObserver";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mishriki.org"),
  title: {
    default: "Eli Mishriki — Systems Engineer",
    template: "%s | Eli Mishriki",
  },
  description:
    "Systems engineer working across infrastructure, automation, and applied AI.",
  keywords: [
    "Eli Mishriki",
    "systems engineer",
    "infrastructure engineer",
    "applied AI",
    "infrastructure automation",
    "San Diego",
  ],
  authors: [{ name: "Eli Mishriki", url: "https://mishriki.org" }],
  creator: "Eli Mishriki",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Eli Mishriki — Systems Engineer",
    description:
      "Infrastructure, automation, applied AI, and the engineering work behind reliable systems.",
    url: "https://mishriki.org",
    siteName: "Eli Mishriki",
    type: "profile",
    locale: "en_US",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Eli Mishriki — Systems Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Eli Mishriki — Systems Engineer",
    description:
      "Infrastructure, automation, applied AI, and the engineering work behind reliable systems.",
    images: [
      {
        url: "/opengraph-image.png",
        alt: "Eli Mishriki — Systems Engineer",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  colorScheme: "dark light",
  themeColor: "#0b1017",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Eli Mishriki",
    url: "https://mishriki.org",
    image: "https://mishriki.org/eli-mishriki.jpg",
    jobTitle: "System Engineer",
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "San Diego State University",
    },
    sameAs: [
      "https://www.linkedin.com/in/elimishriki",
      "https://github.com/thefinalcoder",
    ],
    knowsAbout: [
      "Systems Engineering",
      "Infrastructure Automation",
      "Applied Artificial Intelligence",
      "Cloud Infrastructure",
      "Computer Networking",
    ],
  };

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body>
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        <MotionObserver />
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
