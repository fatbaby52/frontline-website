import Link from "next/link";
import type { Metadata } from "next";
import {
  Truck,
  Clock,
  MapPin,
  Check,
  ArrowRight,
  Phone,
  Zap,
} from "lucide-react";
import { Container } from "@/components/layout/container";
import { CtaBand } from "@/components/sections/cta-band";
import { Button } from "@/components/ui/button";
import { equipment } from "@/lib/data/equipment";
import { COMPANY } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Electric Equipment Delivery in California",
  description:
    "Electric skid steer and mini excavator delivery anywhere in California, quoted by distance. Free yard pickup in Salinas or Lodi.",
  keywords: [
    "electric equipment delivery California",
    "skid steer delivery service",
    "construction equipment delivery CA",
    "equipment rental delivery",
  ],
  alternates: {
    canonical: "https://frontline.rentals/delivery",
  },
  openGraph: {
    images: ["/images/og-frontline.jpg"],
    title: "Statewide Equipment Delivery | Frontline EV Rentals",
    description:
      "Electric equipment delivery anywhere in California, quoted by distance.",
    url: "https://frontline.rentals/delivery",
  },
};

const deliveryBenefits = [
  {
    icon: Clock,
    title: "Quoted Up Front",
    description:
      "Delivery and return pickup are quoted by distance before you book. More notice helps us confirm a machine for your dates.",
  },
  {
    icon: MapPin,
    title: "Statewide Coverage",
    description:
      "From San Diego to the Oregon border. No job site is too far.",
  },
  {
    icon: Truck,
    title: "Free Yard Pickup",
    description:
      "Pick up from our Salinas or Lodi yard at no charge. Proof of insurance is required.",
  },
  {
    icon: Zap,
    title: "Ready to Work",
    description:
      "Equipment arrives charged and ready. We provide operator orientation on delivery.",
  },
];

const regions = [
  {
    name: "Central Coast",
    hub: "Salinas",
    cities: ["Monterey", "Santa Cruz", "Watsonville", "Hollister", "Carmel", "Pacific Grove", "Gilroy"],
  },
  {
    name: "Central Valley",
    hub: "Lodi",
    cities: ["Sacramento", "Stockton", "Modesto", "Fresno", "Manteca", "Tracy", "Turlock", "Merced"],
  },
  {
    name: "Bay Area",
    hub: "Salinas or Lodi",
    cities: ["San Jose", "Oakland", "San Francisco", "Fremont", "Hayward", "Palo Alto", "Berkeley"],
  },
  {
    name: "Southern California",
    hub: "Statewide Delivery",
    cities: ["Los Angeles", "San Diego", "Riverside", "Orange County", "Bakersfield", "Ventura"],
  },
];

export default function DeliveryPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-primary py-20 lg:py-28">

        <Container className="relative">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 border border-white/20 bg-white/10 px-3 py-1.5 text-sm font-medium text-white/90">
              <Truck className="h-4 w-4" />
              Statewide Delivery
            </div>
            <h1 className="font-heading text-4xl font-semibold text-white sm:text-5xl lg:text-6xl">
              Delivery Anywhere in California
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-xl text-white/90">
              Electric skid steers delivered to your job site. Free pickup from Salinas or Lodi, or we bring the equipment to you.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
              <Link
                href="/quote"
                className="inline-flex h-14 items-center justify-center gap-2 bg-lime px-8 text-base font-semibold text-ink transition-colors duration-200 hover:bg-accent-hover"
              >
                Get Delivery Quote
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
          </div>
        </Container>
      </section>

      {/* Benefits */}
      <section className="py-16 lg:py-24">
        <Container>
          <div className="mx-auto max-w-5xl">
            <h2 className="text-center font-heading text-3xl font-semibold text-foreground lg:text-4xl">
              How Delivery Works
            </h2>
            <div className="mt-12 grid gap-6 sm:grid-cols-2">
              {deliveryBenefits.map((benefit) => (
                <div
                  key={benefit.title}
                  className="border border-border bg-card p-6"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center bg-primary/10">
                    <benefit.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-foreground">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-muted-foreground">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Pickup Options */}
      <section className="bg-muted py-16 lg:py-24">
        <Container>
          <div className="mx-auto max-w-4xl">
            <h2 className="text-center font-heading text-3xl font-semibold text-foreground lg:text-4xl">
              Pickup or Delivery
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-muted-foreground">
              Choose the option that works best for your project
            </p>

            <div className="mt-12 grid gap-6 sm:grid-cols-2">
              {/* Free Pickup */}
              <div className="border border-primary bg-paper p-8">
                <div className="mb-4 inline-flex bg-teal-light px-3 py-1 text-sm font-medium text-primary">
                  Free
                </div>
                <h3 className="font-heading text-2xl font-semibold text-foreground">
                  Yard Pickup
                </h3>
                <p className="mt-2 text-muted-foreground">
                  Pick up equipment from our Salinas or Lodi yard at no charge. Proof of insurance is required.
                </p>
                <ul className="mt-6 space-y-3">
                  {[
                    "No delivery fee",
                    "Address sent with your confirmed reservation",
                    "Operator orientation included",
                    "Flexible pickup times",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <Check className="h-5 w-5 text-primary" />
                      <span className="text-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex gap-4">
                  <Button asChild variant="outline" className="flex-1">
                    <Link href="/salinas-rentals">Salinas</Link>
                  </Button>
                  <Button asChild variant="outline" className="flex-1">
                    <Link href="/lodi-rentals">Lodi</Link>
                  </Button>
                </div>
              </div>

              {/* Delivery */}
              <div className="border border-border bg-paper p-8">
                <div className="mb-4 inline-flex bg-primary/10 px-4 py-1 text-sm font-semibold text-primary">
                  Statewide
                </div>
                <h3 className="font-heading text-2xl font-semibold text-foreground">
                  Job Site Delivery
                </h3>
                <p className="mt-2 text-muted-foreground">
                  We deliver to your job site anywhere in California for a fee quoted by distance.
                </p>
                <ul className="mt-6 space-y-3">
                  {[
                    "Fee quoted by distance before you book",
                    "Equipment arrives charged",
                    "On-site orientation available",
                    "Return pickup included in the quote",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <Check className="h-5 w-5 text-primary" />
                      <span className="text-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
                <Button asChild className="mt-8 w-full">
                  <Link href="/quote">Get Delivery Quote</Link>
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Service Regions */}
      <section className="py-16 lg:py-24">
        <Container>
          <div className="mx-auto max-w-5xl">
            <h2 className="text-center font-heading text-3xl font-semibold text-foreground lg:text-4xl">
              Areas We Serve
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-muted-foreground">
              Delivery available throughout California. These are common service areas.
            </p>

            <div className="mt-12 grid gap-6 sm:grid-cols-2">
              {regions.map((region) => (
                <div
                  key={region.name}
                  className="border border-border bg-card p-6"
                >
                  <div className="flex items-center gap-3">
                    <MapPin className="h-5 w-5 text-primary" />
                    <h3 className="font-heading text-lg font-semibold text-foreground">
                      {region.name}
                    </h3>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Hub: {region.hub}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {region.cities.map((city) => (
                      <span
                        key={city}
                        className="bg-muted px-3 py-1 text-sm text-foreground"
                      >
                        {city}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-8 text-center text-muted-foreground">
              Do not see your area listed? We still deliver there. Contact us for a quote.
            </p>
          </div>
        </Container>
      </section>

      {/* Equipment */}
      <section className="bg-teal-light py-16 lg:py-24">
        <Container>
          <div className="mx-auto max-w-4xl">
            <h2 className="text-center font-heading text-3xl font-semibold text-foreground lg:text-4xl">
              Equipment Available for Delivery
            </h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {equipment.map((item) => (
                <div
                  key={item.slug}
                  className="bg-paper p-6 shadow-sm"
                >
                  <h3 className="font-heading text-lg font-semibold text-foreground">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">{item.type}</p>
                  <p className="mt-4 font-semibold text-foreground">{item.weeklyRate}/week, limited time</p>
                  <p className="mt-4 text-2xl font-semibold text-primary">
                    ${item.dailyRate}
                    <span className="text-base font-normal text-muted-foreground">
                      /day
                    </span>
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {item.unitsAvailable} in fleet
                  </p>
                  <Button asChild className="mt-4 w-full">
                    <Link href={`/equipment/${item.slug}`}>View Details</Link>
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* How to Schedule */}
      <section className="py-16 lg:py-24">
        <Container>
          <div className="mx-auto max-w-3xl">
            <h2 className="text-center font-heading text-3xl font-semibold text-foreground lg:text-4xl">
              How to Schedule Delivery
            </h2>
            <div className="mt-12 grid gap-8 sm:grid-cols-3">
              <div className="text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center bg-teal-light font-heading text-xl font-semibold text-primary">
                  1
                </div>
                <h3 className="mt-4 font-heading text-lg font-semibold text-foreground">
                  Request a Quote
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Tell us your job site location, dates, and equipment needs.
                </p>
              </div>
              <div className="text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center bg-teal-light font-heading text-xl font-semibold text-primary">
                  2
                </div>
                <h3 className="mt-4 font-heading text-lg font-semibold text-foreground">
                  Confirm Details
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  We provide a delivery quote and confirm availability.
                </p>
              </div>
              <div className="text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center bg-teal-light font-heading text-xl font-semibold text-primary">
                  3
                </div>
                <h3 className="mt-4 font-heading text-lg font-semibold text-foreground">
                  Equipment Arrives
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Equipment arrives charged and ready on the agreed date.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Final CTA */}
      <CtaBand
        headline="Need Equipment Delivered to Your Job Site?"
        subhead="Get a delivery quote. More notice helps us confirm your dates."
        ctaLabel="Get Delivery Quote"
        ctaHref="/quote"
        secondaryCtaLabel="Call Us"
        secondaryCtaHref="tel:+18312622847"
      />
    </>
  );
}
