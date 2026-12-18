import type { Equipment } from "@/lib/data/equipment";
import { COMPANY } from "@/lib/constants";

const SITE = "https://frontline.rentals";

// Product and breadcrumb structured data for a machine page, built from lib/data/equipment.ts
export function equipmentJsonLd(machine: Equipment, displayName: string) {
  const url = `${SITE}/equipment/${machine.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        "@id": `${url}#product`,
        name: displayName,
        description: `${machine.tagline}. ${machine.bestFor}.`,
        brand: { "@type": "Brand", name: machine.name.split(" ")[0] },
        image: machine.image ? `${SITE}${machine.image}` : undefined,
        url,
        offers: {
          "@type": "Offer",
          price: String(machine.dailyRate),
          priceCurrency: "USD",
          unitText: "DAY",
          availability: "https://schema.org/InStock",
          seller: {
            "@type": "LocalBusiness",
            "@id": `${SITE}/#business`,
            name: COMPANY.name,
            telephone: COMPANY.phone,
          },
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE },
          { "@type": "ListItem", position: 2, name: "Equipment", item: `${SITE}/equipment` },
          { "@type": "ListItem", position: 3, name: displayName, item: url },
        ],
      },
    ],
  };
}
