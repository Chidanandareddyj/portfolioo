import type { Metadata } from "next";
import { Geist_Mono, Instrument_Serif, Luxurious_Script, Raleway } from "next/font/google";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
});

const raleway = Raleway({
  variable: "--font-raleway-face",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const luxuriousScript = Luxurious_Script({
  variable: "--font-luxurious-script",
  subsets: ["latin"],
  weight: "400",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://www.chidanandareddy.tech";
const title = "Chidananda Reddy - Full Stack Engineer";
const description =
  "Full-stack developer building web and AI-powered applications. Selected work includes Byte Learn, OptionPilot, Feature Review, and codehand.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "Chidananda Reddy",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${raleway.variable} ${luxuriousScript.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full overflow-x-hidden tracking-[0.02em]">{children}</body>
    </html>
  );
}
