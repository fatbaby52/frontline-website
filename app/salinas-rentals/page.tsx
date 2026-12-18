import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, MapPin, Check, Phone, Zap, Volume2, ShieldCheck, Truck, CheckCircle } from "lucide-react";
import { Container } from "@/components/layout/container";
import { EquipmentCard } from "@/components/equipment/equipment-card";
import { CtaBand } from "@/components/sections/cta-band";
import { Button } from "@/components/ui/button";
import { equipment } from "@/lib/data/equipment";
import { COMPANY } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Electric Equipment Rental in Salinas, CA",
  description:
    "Electric skid steer rental in Salinas, California. Zero emission construction equipment for Monterey County contractors. DVBE certified. Free yard pickup.",
  keywords: [
    "electric skid steer rental Salinas",
    "zero emission equipment rental Salinas",
    "electric construction equipment Monterey County",
    "skid steer rental Central Coast",
    "DVBE equipment rental Salinas",
  ],
  alternates: {
    canonical: "https://frontline.rentals/salinas-rentals",
  },
  openGraph: {
    images: ["/images/og-frontline.jpg"],
    title: "Electric Equipment Rental in Salinas, CA | Frontline EV Rentals",
    description:
      "Rent zero emission electric skid steers in Salinas with free yard pickup. DVBE certified for government contractors.",
    url: "https://frontline.rentals/salinas-rentals",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Frontline EV Rentals - Salinas",
  description:
    "Electric skid steer rentals serving Salinas, Monterey County, and the Central Coast. Zero emission equipment, DVBE certified, free yard pickup.",
  url: "https://frontline.rentals/salinas-rentals",
  telephone: "(831) 262-2847",
  email: "alex@frontline.rentals",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Salinas",
    addressRegion: "CA",
    addressCountry: "US",
  },
  areaServed: [
    { "@type": "City", name: "Salinas" },
    { "@type": "City", name: "Monterey" },
    { "@type": "City", name: "Santa Cruz" },
    { "@type": "City", name: "Watsonville" },
    { "@type": "City", name: "Hollister" },
    { "@type": "City", name: "Carmel" },
    { "@type": "City", name: "Pacific Grove" },
  ],
  priceRange: "$450-$525/day",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Electric Equipment Rentals",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Product",
          name: "FirstGreen Elise 1200 Electric Skid Steer",
        },
        price: "525",
        priceCurrency: "USD",
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Product",
          name: "FirstGreen Elise 1200 CBL Electric Skid Steer",
        },
        price: "450",
        priceCurrency: "USD",
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Product",
          name: "JCB 19C-1E Electric Mini Excavator",
        },
        price: "450",
        priceCurrency: "USD",
      },
    ],
  },
};

const useCases = [
  "Agricultural facility work",
  "Winery and vineyard projects",
  "Indoor warehouse operations",
  "Residential developments",
  "School and campus construction",
  "Hospital and healthcare facilities",
  "Coastal and environmentally sensitive sites",
  "Municipal and public works projects",
];

const whyElectricSalinas = [
  {
    icon: Zap,
    title: "Zero Emissions",
    text: "Work indoors at agricultural facilities, warehouses, and processing plants without exhaust concerns.",
  },
  {
    icon: Volume2,
    title: "Low Noise",
    text: "Operate near wineries, residential areas, and tourist destinations without disrupting neighbors.",
  },
  {
    icon: ShieldCheck,
    title: "DVBE Certified",
    text: "Count your rental toward DVBE participation goals on Monterey County and state projects.",
  },
  {
    icon: Truck,
    title: "Free Local Pickup",
    text: "Pick up from our Salinas yard at no charge with proof of insurance. The address is sent with your confirmed reservation. Delivery available throughout the Central Coast.",
  },
];

export default function SalinasRentalsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-primary py-20 lg:py-28">

        <Container className="relative">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 border border-white/20 bg-white/10 px-3 py-1.5 text-sm font-medium text-white/90">
              <MapPin className="h-4 w-4" />
              Free Yard Pickup in Salinas
            </div>
            <h1 className="font-heading text-4xl font-semibold text-white sm:text-5xl lg:text-6xl">
              Electric Equipment Rental in Salinas, California
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-xl text-white/90">
              Zero emission construction equipment for Monterey County and Central Coast contractors. Quiet, powerful, and ready for compliance-driven jobs.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
              <Link
                href="/quote"
                className="inline-flex h-14 items-center justify-center gap-2 bg-lime px-8 text-base font-semibold text-ink transition-colors duration-200 hover:bg-accent-hover"
              >
                Check Availability
                <ArrowRight className="h-5 w-5" />
              </Link>
              <a
                href={COMPANY.phoneHref}
                className="inline-flex h-14 items-center justify-center gap-2 border border-white/30 px-8 text-base font-medium text-white transition-colors duration-200 hover:border-white/60 hover:bg-white/10"
              >
                <Phone className="h-5 w-5" />
                {COMPANY.phone}
              </a>
            </div>
            <p className="mt-4 text-sm text-white/80">
              Available now. Call or message us to check current fleet availability.
            </p>
          </div>
        </Container>
      </section>

      {/* Available Now in Salinas */}
      <section className="border-b border-border bg-paper py-8">
        <Container>
          <div className="mx-auto max-w-4xl">
            <div className="flex flex-col items-center gap-6 text-center lg:flex-row lg:text-left">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-teal-light">
                <CheckCircle className="h-8 w-8 text-primary" />
              </div>
              <div className="flex-1">
                <h2 className="font-heading text-2xl font-semibold text-foreground">
                  Available Now in Salinas
                </h2>
                <p className="mt-2 text-muted-foreground">
                  Frontline EV Rentals has electric skid steers in fleet, charged, tested, and ready for work. Contact us now to check current availability for Salinas and Monterey County jobs.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <Button asChild>
                  <a href={COMPANY.phoneHref}>
                    <Phone className="h-4 w-4" />
                    Call Now
                  </a>
                </Button>
                <Button asChild variant="outline">
                  <Link href="/quote">Check Availability</Link>
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Why Local Renters Choose Frontline */}
      <section className="py-12 lg:py-16">
        <Container>
          <div className="mx-auto max-w-4xl">
            <h2 className="text-center font-heading text-2xl font-semibold text-foreground lg:text-3xl">
              Why Local Renters Choose Frontline
            </h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                "Electric equipment on hand",
                "Practical support",
                "Salinas-based access",
                "Better fit for low-noise and emissions-sensitive work",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 border border-border bg-card p-4"
                >
                  <Check className="h-5 w-5 shrink-0 text-primary" />
                  <span className="text-sm font-medium text-foreground">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Why Electric in Salinas */}
      <section className="py-16 lg:py-24">
        <Container>
          <div className="mx-auto max-w-5xl">
            <h2 className="text-center font-heading text-3xl font-semibold text-foreground lg:text-4xl">
              Why Contractors Choose Electric in Salinas
            </h2>
            <p className="mx-auto mt-4 max-w-3xl text-center text-lg text-muted-foreground">
              Electric skid steers are the right choice for Monterey County jobs where noise, emissions, and compliance matter.
            </p>

            <div className="mt-12 grid gap-6 sm:grid-cols-2">
              {whyElectricSalinas.map((item) => (
                <div
                  key={item.title}
                  className="border border-border bg-card p-6"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center bg-primary/10">
                    <item.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-muted-foreground">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Equipment */}
      <section className="bg-muted py-16 lg:py-24">
        <Container>
          <div className="mb-12 text-center">
            <h2 className="font-heading text-3xl font-semibold text-foreground lg:text-4xl">
              Equipment Available in Salinas
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Electric skid steers ready for pickup or delivery to your Central Coast job site
            </p>
          </div>
          <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-2">
            {equipment.map((item) => (
              <EquipmentCard key={item.slug} equipment={item} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <p className="text-muted-foreground">
              Pricing: <span className="font-semibold text-foreground">$450-$525/day</span> depending on model. Weekly and monthly rates available.
            </p>
          </div>
        </Container>
      </section>

      {/* Use Cases */}
      <section className="py-16 lg:py-24">
        <Container>
          <div className="mx-auto max-w-4xl">
            <h2 className="text-center font-heading text-3xl font-semibold text-foreground lg:text-4xl">
              Common Applications in Monterey County
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
              Electric skid steers are ideal for these Salinas and Central Coast job types
            </p>
            <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {useCases.map((useCase) => (
                <div
                  key={useCase}
                  className="flex items-center gap-3 border border-border bg-card p-4"
                >
                  <Check className="h-5 w-5 shrink-0 text-primary" />
                  <span className="text-sm font-medium text-foreground">{useCase}</span>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Who We Serve */}
      <section className="bg-teal-light py-16 lg:py-24">
        <Container>
          <div className="mx-auto max-w-4xl">
            <h2 className="text-center font-heading text-3xl font-semibold text-foreground lg:text-4xl">
              Who Rents from Frontline in Salinas
            </h2>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                "General contractors",
                "Landscaping companies",
                "Agricultural operations",
                "Utility contractors",
                "Municipal public works",
                "Property developers",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 bg-paper p-4 shadow-sm"
                >
                  <Check className="h-5 w-5 text-primary" />
                  <span className="font-medium text-foreground">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Service Area */}
      <section className="py-16 lg:py-24">
        <Container>
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="font-heading text-3xl font-semibold text-foreground lg:text-4xl">
              Areas We Serve from Salinas
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Free pickup from our Salinas yard. Delivery available throughout Monterey County and the Central Coast.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              {[
                "Salinas",
                "Monterey",
                "Santa Cruz",
                "Watsonville",
                "Hollister",
                "Carmel",
                "Pacific Grove",
                "Marina",
                "Seaside",
                "Gilroy",
                "Castroville",
                "Prunedale",
              ].map((city) => (
                <span
                  key={city}
                  className="bg-primary/10 px-5 py-2 text-sm font-medium text-primary"
                >
                  {city}
                </span>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* How to Rent */}
      <section className="bg-muted py-16 lg:py-24">
        <Container>
          <div className="mx-auto max-w-3xl">
            <h2 className="text-center font-heading text-3xl font-semibold text-foreground lg:text-4xl">
              How to Rent in Salinas
            </h2>
            <div className="mt-12 grid gap-8 sm:grid-cols-3">
              <div className="text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center bg-teal-light font-heading text-xl font-semibold text-primary">
                  1
                </div>
                <h3 className="mt-4 font-heading text-lg font-semibold text-foreground">
                  Tell Us Your Job
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Location, dates, and what kind of work you are doing.
                </p>
              </div>
              <div className="text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center bg-teal-light font-heading text-xl font-semibold text-primary">
                  2
                </div>
                <h3 className="mt-4 font-heading text-lg font-semibold text-foreground">
                  Get Matched
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  We recommend the right machine and confirm availability.
                </p>
              </div>
              <div className="text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center bg-teal-light font-heading text-xl font-semibold text-primary">
                  3
                </div>
                <h3 className="mt-4 font-heading text-lg font-semibold text-foreground">
                  Pick Up or Deliver
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Free pickup in Salinas or delivery to your job site.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Final CTA */}
      <CtaBand
        headline="Need Electric Equipment in Salinas?"
        subhead="Check availability or get a quote. Free pickup from our Salinas yard."
        ctaLabel="Check Availability"
        ctaHref="/quote"
        secondaryCtaLabel="Get a Quote"
        secondaryCtaHref="/quote"
      />
    </>
  );
}
