import type { Metadata } from "next";
import Script from "next/script";
import { Inter, Space_Mono } from "next/font/google";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ChatWidget } from "@/components/chat/chat-widget";
import "./globals.css";

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const spaceMono = Space_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://frontline.rentals"),
  title: {
    default: "Electric Construction Equipment Rental California | Frontline",
    template: "%s | Frontline EV Rentals",
  },
  description:
    "Rent electric skid steers and mini excavators in California. Zero emissions, whisper quiet. DVBE certified for government contractors. Free pickup Salinas & Lodi.",
  keywords: [
    "electric skid steer rental",
    "electric mini excavator rental",
    "JCB 19C-1E rental",
    "DVBE equipment rental",
    "California skid steer",
    "zero emission construction equipment",
    "electric construction equipment",
    "Salinas equipment rental",
    "Lodi equipment rental",
  ],
  authors: [{ name: "Frontline EV Rentals" }],
  creator: "Frontline EV Rentals",
  publisher: "Frontline EV Rentals",
  openGraph: {
    title: "Electric Construction Equipment Rental | Frontline EV Rentals",
    description:
      "Rent electric skid steers and mini excavators in California. Zero emissions, full power. DVBE certified for government contractors.",
    url: "https://frontline.rentals",
    siteName: "Frontline EV Rentals",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/images/og-frontline.jpg",
        width: 1200,
        height: 630,
        alt: "Frontline EV Rentals - Electric Construction Equipment",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Electric Construction Equipment Rental | Frontline EV Rentals",
    description:
      "Rent electric skid steers and mini excavators in California. Zero emissions, full power. DVBE certified.",
    images: ["/images/og-frontline.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "SjMBuuW3vklC-arT0XDj4Ec_DSLeY20WY09I_mnVGyU",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <Script
        src="https://www.googletagmanager.com/gtag/js?id=G-B6SFYE4JKQ"
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-B6SFYE4JKQ');
        `}
      </Script>
      <body
        className={`${inter.variable} ${spaceMono.variable} antialiased`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground focus:outline-none focus:ring-2 focus:ring-ring"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="min-h-screen">{children}</main>
        <Footer />
        <ChatWidget />

        {/* Hidden forms for Netlify Forms detection */}
        <form name="chat-lead" data-netlify="true" netlify-honeypot="bot-field" hidden>
          <input type="hidden" name="form-name" value="chat-lead" />
          <input type="text" name="name" />
          <input type="email" name="email" />
          <input type="tel" name="phone" />
          <input type="text" name="question" />
          <input type="text" name="answer" />
        </form>
        <form name="search-lead" data-netlify="true" netlify-honeypot="bot-field" hidden>
          <input type="hidden" name="form-name" value="search-lead" />
          <input type="text" name="name" />
          <input type="email" name="email" />
          <input type="tel" name="phone" />
          <input type="text" name="question" />
          <input type="text" name="answer" />
        </form>
        <form name="contact" data-netlify="true" netlify-honeypot="bot-field" hidden>
          <input type="hidden" name="form-name" value="contact" />
          <input type="text" name="name" />
          <input type="email" name="email" />
          <input type="tel" name="phone" />
          <input type="text" name="subject" />
          <textarea name="message"></textarea>
        </form>
        <form name="quote-request" data-netlify="true" netlify-honeypot="bot-field" hidden>
          <input type="hidden" name="form-name" value="quote-request" />
          <input type="text" name="equipment" />
          <input type="text" name="projectType" />
          <input type="text" name="projectLocation" />
          <input type="text" name="zipCode" />
          <input type="text" name="startDate" />
          <input type="text" name="duration" />
          <input type="text" name="deliveryPreference" />
          <input type="text" name="companyName" />
          <input type="text" name="contactName" />
          <input type="email" name="email" />
          <input type="tel" name="phone" />
          <input type="text" name="hearAboutUs" />
          <textarea name="notes"></textarea>
          <input type="checkbox" name="needDvbeDocs" />
        </form>
      </body>
    </html>
  );
}
