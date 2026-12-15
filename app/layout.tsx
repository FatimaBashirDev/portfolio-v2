import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import Navbar from "@/components/Navbar";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const title = "Fatima Bashir | B2B Business Development & AI Automation";
const description =
  "I generate and qualify leads, write cold email and LinkedIn outreach, and build n8n and LLM workflows that automate lead handling.";

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-v2-one-inky-28.vercel.app"),
  title,
  description,
  openGraph: {
    title,
    description:
      "AI automation workflows and B2B outreach. See the demo videos and case studies.",
    url: "https://portfolio-v2-one-inky-28.vercel.app",
    siteName: "Fatima Bashir",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Fatima Bashir — B2B Business Development & AI Automation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        suppressHydrationWarning
        className={`${spaceGrotesk.variable} bg-page font-sans text-muted antialiased`}
      >
        <Navbar />
        {children}
      </body>
    </html>
  );
}
