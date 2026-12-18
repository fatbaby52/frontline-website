import type { Metadata } from "next";
import Link from "next/link";
import {
  Check,
  ArrowRight,
  Building2,
  Home,
  Hospital,
  Moon,
  Wind,
  Download,
  ExternalLink,
  FileText,
} from "lucide-react";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PricingDisplay } from "@/components/equipment/pricing-display";
import { SpecTable } from "@/components/equipment/spec-table";
import { ImageGallery } from "@/components/equipment/image-gallery";
import { CtaBand } from "@/components/sections/cta-band";
import { getEquipmentBySlug } from "@/lib/data/equipment";
import { equipmentJsonLd } from "@/lib/seo";

const machine = getEquipmentBySlug("elise-1200")!;

const applicationIcons = [Building2, Home, Hospital, Moon, Wind];

export const metadata: Metadata = {
  title: "Elise 1200 Cab Electric Skid Steer Rental",
  description: `Rent the ${machine.name}: ${machine.tagline}. $${machine.dailyRate}/day. DVBE certified. Free pickup Salinas & Lodi.`,
  alternates: {
    canonical: "https://frontline.rentals/equipment/elise-1200",
  },
};

export default function Elise1200Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(equipmentJsonLd(machine, "FirstGreen Elise 1200 Electric Skid Steer with Cab")) }}
      />
      {/* Hero */}
      <section className="bg-primary py-16 lg:py-24">
        <Container>
          <div className="grid min-w-0 items-center gap-8 lg:grid-cols-2 lg:gap-12 [&>div]:min-w-0">
            <div>
              <Badge className="mb-4 bg-white/10 text-white hover:bg-white/20">
                {machine.type}
              </Badge>
              <h1 className="font-heading text-3xl font-semibold text-white sm:text-4xl lg:text-5xl">
                {machine.name}
              </h1>
              <p className="mt-3 text-lg text-white/70">{machine.tagline}</p>
              <div className="mt-6">
                <div className="flex items-center gap-3">
                  <PricingDisplay
                    dailyRate={machine.dailyRate}
                    size="lg"
                    className="[&_span]:text-white [&_span.text-muted-foreground]:text-white/60 [&_span.text-primary]:text-white"
                  />
                </div>
                <p className="mt-2 text-sm text-white/50">
                  {machine.weeklyRate}/week for a limited time. Monthly rates available
                </p>
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Button
                  asChild
                  size="lg"
                  variant="lime"
                >
                  <Link href="/quote?equipment=elise-1200">Get a Quote for This Equipment</Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white"
                >
                  <a href="tel:+18312622847">Call (831) 262-2847</a>
                </Button>
              </div>
            </div>
            <ImageGallery
              images={machine.galleryImages || []}
              fallbackSrc={machine.image}
              fallbackAlt={machine.name}
            />
          </div>
        </Container>
      </section>

      {/* Highlights */}
      <section className="py-16 lg:py-24">
        <Container>
          <h2 className="mb-8 font-heading text-2xl font-semibold text-foreground lg:text-3xl">
            Key Highlights
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {machine.highlights.map((highlight) => (
              <div
                key={highlight}
                className="flex items-start gap-3 border border-border bg-card p-4"
              >
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-success" />
                <span className="text-sm text-foreground">{highlight}</span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Specifications */}
      <section className="bg-bg-alt py-16 lg:py-24">
        <Container>
          <h2 className="mb-8 font-heading text-2xl font-semibold text-foreground lg:text-3xl">
            Specifications
          </h2>
          <div className="mx-auto max-w-2xl">
            <SpecTable specifications={machine.specifications} sources={machine.specSources} />
          </div>
        </Container>
      </section>

      {/* Downloads & Resources */}
      <section className="py-16 lg:py-24">
        <Container>
          <h2 className="mb-8 font-heading text-2xl font-semibold text-foreground lg:text-3xl">
            Downloads & Resources
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {machine.brochureUrl && (
              <a
                href={machine.brochureUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 border border-border bg-card p-5 transition-colors hover:border-primary/40"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-primary/10">
                  <FileText className="h-6 w-6 text-primary" />
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-foreground">
                    Product Brochure
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Full specification sheet &amp; features
                  </p>
                </div>
                <Download className="ml-auto h-5 w-5 shrink-0 text-muted-foreground" />
              </a>
            )}
            {machine.manufacturerUrl && (
              <a
                href={machine.manufacturerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 border border-border bg-card p-5 transition-colors hover:border-primary/40"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-primary/10">
                  <ExternalLink className="h-6 w-6 text-primary" />
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-foreground">
                    Manufacturer Page
                  </p>
                  <p className="text-sm text-muted-foreground">
                    First Green Industries official specs
                  </p>
                </div>
                <ArrowRight className="ml-auto h-5 w-5 shrink-0 text-muted-foreground" />
              </a>
            )}
          </div>
        </Container>
      </section>

      {/* What's Included */}
      <section className="py-16 lg:py-24">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <h2 className="mb-6 font-heading text-2xl font-semibold text-foreground lg:text-3xl">
                What&apos;s Included
              </h2>
              <ul className="space-y-3">
                {machine.included.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <Check className="h-5 w-5 shrink-0 text-success" />
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="mb-6 font-heading text-2xl font-semibold text-foreground lg:text-3xl">
                Optional Add-ons
              </h2>
              <ul className="space-y-3">
                {machine.optional.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <ArrowRight className="h-5 w-5 shrink-0 text-primary" />
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* Ideal Applications */}
      <section className="bg-bg-alt py-16 lg:py-24">
        <Container>
          <h2 className="mb-8 text-center font-heading text-2xl font-semibold text-foreground lg:text-3xl">
            Ideal Applications
          </h2>
          <div className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {machine.idealFor.map((use, index) => {
              const Icon = applicationIcons[index % applicationIcons.length];
              return (
                <div
                  key={use}
                  className="flex items-center gap-3 border border-border bg-card p-4"
                >
                  <Icon className="h-5 w-5 shrink-0 text-primary" />
                  <span className="text-sm font-medium text-foreground">
                    {use}
                  </span>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Rental Info */}
      <section className="py-16 lg:py-24">
        <Container>
          <div className="mx-auto max-w-2xl">
            <h2 className="mb-6 text-center font-heading text-2xl font-semibold text-foreground lg:text-3xl">
              Rental Information
            </h2>
            <div className="space-y-4 border border-border bg-card p-6 sm:p-8">
              <div>
                <h3 className="font-semibold text-foreground">Pricing</h3>
                <p className="text-sm text-muted-foreground">
                  ${machine.dailyRate}/day. {machine.weeklyRate}/week for a limited time. Monthly rates available on
                  request. All rates include standard bucket or forks.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Insurance</h3>
                <p className="text-sm text-muted-foreground">
                  Proof of general liability and inland marine coverage
                  required. Certificate of insurance must name Frontline EV
                  Rentals as additional insured.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground">
                  Pickup & Delivery
                </h3>
                <p className="text-sm text-muted-foreground">
                  Free yard pickup in Salinas or Lodi with proof of insurance. Delivery anywhere in California, quoted by distance.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <CtaBand
        headline={`Ready to Rent the ${machine.name}?`}
        subhead="Replies within 2 hours during business hours, Monday to Friday, 9 to 5."
        ctaLabel="Request a Quote"
        ctaHref="/quote?equipment=elise-1200"
      />
    </>
  );
}
