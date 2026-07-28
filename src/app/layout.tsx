import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://mishriki.org"),
  title: {
    default: "Eli Mishriki's Home Page // Systems Engineer",
    template: "%s // Eli Mishriki",
  },
  description:
    "Systems engineer focused on infrastructure, automation, and applied AI.",
  keywords: [
    "Eli Mishriki",
    "systems engineer",
    "infrastructure engineer",
    "applied AI",
    "automation",
    "San Diego",
  ],
  authors: [{ name: "Eli Mishriki", url: "https://mishriki.org" }],
  creator: "Eli Mishriki",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Eli Mishriki's Home Page // Systems Engineer",
    description:
      "Infrastructure, automation, applied AI, and a few useful projects.",
    url: "https://mishriki.org",
    siteName: "Eli Mishriki",
    type: "profile",
    locale: "en_US",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Eli Mishriki's retro personal homepage",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Eli Mishriki's Home Page // Systems Engineer",
    description:
      "Infrastructure, automation, applied AI, and a few useful projects.",
    images: [
      {
        url: "/opengraph-image.png",
        alt: "Eli Mishriki's retro personal homepage",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#00002f",
  width: "device-width",
  initialScale: 1,
};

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

const personSchemaJson = JSON.stringify(personSchema).replace(
  /</g,
  "\\u003c",
);

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: personSchemaJson }}
        />
      </body>
    </html>
  );
}
