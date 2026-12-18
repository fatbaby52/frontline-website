import Link from "next/link";
import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { COMPANY } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="py-24 lg:py-32">
      <Container>
        <div className="max-w-2xl">
          <h1 className="font-heading text-4xl font-bold text-foreground lg:text-5xl">
            We could not find that page
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            The machines are still here. Pick one below, or call {COMPANY.phone}.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="lime">
              <Link href="/equipment">See Equipment and Rates</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/quote">Request a Quote</Link>
            </Button>
            <Button asChild variant="outline">
              <a href={COMPANY.phoneHref}>Call {COMPANY.phone}</a>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
