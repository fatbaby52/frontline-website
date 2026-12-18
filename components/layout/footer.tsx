import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin } from "lucide-react";
import { Container } from "./container";
import { COMPANY } from "@/lib/constants";

const CURRENT_YEAR = new Date().getFullYear();

const footerLinks = [
  {
    title: "Equipment",
    links: [
      { name: "All equipment", href: "/equipment" },
      { name: "Elise 1200 (Cab)", href: "/equipment/elise-1200" },
      { name: "Elise 1200 CBL", href: "/equipment/elise-1200-cbl" },
      { name: "JCB 19C-1E excavator", href: "/equipment/jcb-19c-1e" },
    ],
  },
  {
    title: "Locations",
    links: [
      { name: "Salinas rentals", href: "/salinas-rentals" },
      { name: "Lodi rentals", href: "/lodi-rentals" },
      { name: "Skid steer rental, Salinas", href: "/electric-skid-steer-salinas" },
      { name: "Skid steer rental, Lodi", href: "/electric-skid-steer-lodi" },
      { name: "Zero-emission equipment", href: "/zero-emission-equipment-california" },
      { name: "Statewide delivery", href: "/delivery" },
    ],
  },
  {
    title: "For contractors",
    links: [
      { name: "DVBE equipment rental", href: "/dvbe-equipment-rental" },
      { name: "DVBE participation support", href: "/dvbe-participation" },
      { name: "Utility and public works", href: "/utility-public-works" },
      { name: "Contractor info", href: "/for-contractors" },
    ],
  },
  {
    title: "Company",
    links: [
      { name: "About", href: "/about" },
      { name: "FAQ", href: "/faq" },
      { name: "Contact", href: "/contact" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-teal-dark text-on-dark/70">
      <Container>
        <div className="py-16 lg:py-20">
          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-6 lg:gap-8">
            {/* Company info */}
            <div className="lg:col-span-2">
              <Link href="/" className="inline-flex items-center gap-3" aria-label="Frontline EV Rentals home">
                <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-white" aria-hidden="true">
                  <Image
                    src="/images/logo.png"
                    alt=""
                    width={116}
                    height={116}
                    className="absolute -left-[34px] -top-[19px] h-[116px] w-[116px] max-w-none"
                  />
                </span>
                <span className="text-lg font-extrabold tracking-tight text-on-dark">Frontline EV Rentals</span>
              </Link>
              <p className="mt-4 max-w-sm text-on-dark/70">
                Electric construction equipment rentals for California contractors.
                DVBE certified.
              </p>
              <div className="mt-6 space-y-3">
                <a
                  href={COMPANY.phoneHref}
                  className="flex items-center gap-3 text-on-dark/70 transition-colors hover:text-on-dark"
                >
                  <Phone className="h-4 w-4" />
                  {COMPANY.phone}
                </a>
                <a
                  href={COMPANY.emailHref}
                  className="flex items-center gap-3 text-on-dark/70 transition-colors hover:text-on-dark"
                >
                  <Mail className="h-4 w-4" />
                  {COMPANY.email}
                </a>
                <div className="flex items-center gap-3 text-on-dark/70">
                  <MapPin className="h-4 w-4" />
                  Salinas & Lodi, California
                </div>
              </div>
            </div>

            {/* Link columns */}
            {footerLinks.map((group) => (
              <nav key={group.title} aria-label={`${group.title} links`}>
                <p className="text-sm font-medium text-on-dark">{group.title}</p>
                <ul className="mt-4 space-y-3">
                  {group.links.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        className="text-on-dark/70 transition-colors hover:text-on-dark"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          {/* Bottom */}
          <div className="mt-14 flex flex-col items-center justify-between gap-6 border-t border-on-dark/10 pt-8 sm:flex-row">
            <div className="flex flex-wrap items-center gap-4">
              <span className="flex items-center gap-2 text-sm font-medium text-on-dark before:h-1.5 before:w-1.5 before:rounded-full before:bg-lime">
                DVBE Certified
              </span>
              <span className="text-xs text-on-dark/60">
                CA {COMPANY.certificationId} • CAGE {COMPANY.cageCode}
              </span>
              <a
                href="https://www.veteranownedbusiness.com"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-opacity hover:opacity-80"
              >
                <Image
                  src="/images/veteran-owned-badge.png"
                  alt="Veteran Owned Business"
                  width={80}
                  height={72}
                  className="h-12 w-auto"
                />
              </a>
            </div>
            <p className="text-xs text-on-dark/60">
              © {CURRENT_YEAR} {COMPANY.name}
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
