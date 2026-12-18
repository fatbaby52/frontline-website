import type { MetadataRoute } from "next";

// Update when page content changes, so search engines see real change dates
const LAST_UPDATED = new Date("2026-12-18");

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://frontline.rentals";

  return [
    { url: baseUrl, lastModified: LAST_UPDATED, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/equipment`, lastModified: LAST_UPDATED, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/equipment/elise-1200`, lastModified: LAST_UPDATED, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/equipment/elise-1200-cbl`, lastModified: LAST_UPDATED, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/equipment/jcb-19c-1e`, lastModified: LAST_UPDATED, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/salinas-rentals`, lastModified: LAST_UPDATED, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/lodi-rentals`, lastModified: LAST_UPDATED, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/electric-skid-steer-salinas`, lastModified: LAST_UPDATED, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/electric-skid-steer-lodi`, lastModified: LAST_UPDATED, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/zero-emission-equipment-california`, lastModified: LAST_UPDATED, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/delivery`, lastModified: LAST_UPDATED, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/dvbe-equipment-rental`, lastModified: LAST_UPDATED, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/dvbe-participation`, lastModified: LAST_UPDATED, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/utility-public-works`, lastModified: LAST_UPDATED, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/quote`, lastModified: LAST_UPDATED, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/for-contractors`, lastModified: LAST_UPDATED, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/services/drone-lidar`, lastModified: LAST_UPDATED, changeFrequency: "monthly", priority: 0.6 },
    { url: `${baseUrl}/services/project-management`, lastModified: LAST_UPDATED, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/faq`, lastModified: LAST_UPDATED, changeFrequency: "monthly", priority: 0.6 },
    { url: `${baseUrl}/contact`, lastModified: LAST_UPDATED, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/about`, lastModified: LAST_UPDATED, changeFrequency: "monthly", priority: 0.5 },
  ];
}
