import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0b1221",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://lumixatech.com"),
  title: {
    default: "LUMIXATECH | Websites, Mobile Apps, AI & Business Software Agency",
    template: "%s | LUMIXATECH",
  },
  description:
    "LUMIXATECH helps businesses grow online with clean websites, mobile apps, smart AI assistants, custom business software, SEO, and modern branding.",
  keywords: [
    "LUMIXATECH",
    "lumixatech.com",
    "website development agency",
    "mobile app development",
    "AI chatbots and automation",
    "custom business software",
    "digital marketing and SEO",
    "branding and UI UX design",
  ],
  authors: [{ name: "LUMIXATECH", url: "https://lumixatech.com" }],
  creator: "LUMIXATECH",
  publisher: "LUMIXATECH",
  alternates: {
    canonical: "https://lumixatech.com",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://lumixatech.com",
    siteName: "LUMIXATECH",
    title: "LUMIXATECH — Websites, Apps, AI & Custom Business Software",
    description:
      "Modern websites, mobile apps, AI automation, and tailored software built to help your business grow smoothly.",
  },
  twitter: {
    card: "summary_large_image",
    title: "LUMIXATECH — Your Digital Growth Partner",
    description:
      "Clean websites, mobile apps, AI assistants, and custom business software built around your real goals.",
  },
  robots: {
    index: true,
    follow: true,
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
      className={`${inter.variable} ${plusJakarta.variable} scroll-smooth`}
    >
      <body className="bg-[#0B1221] text-slate-50 antialiased selection:bg-blue-500/30 selection:text-sky-100">
        {children}
      </body>
    </html>
  );
}
