import type { Metadata } from "next";
import { Instrument_Serif, Manrope, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/theme-provider";

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://pinehills.edu.pk";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Pine Hills — Where Future Leaders Begin | Abbottabad",
    template: "%s · Pine Hills",
  },
  description:
    "Pine Hills is a premier educational institution in Abbottabad, Pakistan, nurturing future leaders from Grade 6 through FSc. Academic excellence, world-class facilities, and a campus designed for brilliance.",
  keywords: [
    "Pine Hills Abbottabad",
    "best school Abbottabad",
    "FSc college Pakistan",
    "Matric school",
    "Grade 6 to FSc",
    "Pine Hills College",
    "FBISE results",
    "BISE Abbottabad",
    "premium education Pakistan",
  ],
  authors: [{ name: "Pine Hills" }],
  creator: "Pine Hills",
  icons: {
    icon: "/pinehills-logo.png",
    apple: "/pinehills-logo.png",
  },
  openGraph: {
    title: "Pine Hills — Where Future Leaders Begin",
    description:
      "A premier campus in Abbottabad for Grade 6 through FSc. Academic excellence, cinematic facilities, and a culture of brilliance.",
    url: siteUrl,
    siteName: "Pine Hills",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pine Hills — Where Future Leaders Begin",
    description:
      "A premier campus in Abbottabad for Grade 6 through FSc. Academic excellence, cinematic facilities, and a culture of brilliance.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "Pine Hills",
  alternateName: "Pine Hills Abbottabad",
  url: siteUrl,
  logo: `${siteUrl}/pinehills-logo.png`,
  description:
    "Premier educational institution in Abbottabad, Pakistan for Grade 6 through FSc.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Abbottabad",
    addressRegion: "Khyber Pakhtunkhwa",
    addressCountry: "PK",
  },
  sameAs: ["https://pinehills.edu.pk"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${instrumentSerif.variable} ${manrope.variable} ${geistMono.variable} antialiased bg-background text-foreground font-sans`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
