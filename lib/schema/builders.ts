import type {
  BreadcrumbList,
  FAQPage,
  LocalBusiness,
  Organization,
  Question,
  WebPage,
  WebSite,
  WithContext,
} from "schema-dts";
import { absoluteUrl, getSiteUrl, siteConfig } from "@/lib/site-config";
import type { FaqItem } from "@/lib/site-config";

function organizationId(): string {
  return `${getSiteUrl()}/#organization`;
}

function websiteId(): string {
  return `${getSiteUrl()}/#website`;
}

export function buildOrganization(): WithContext<Organization | LocalBusiness> {
  const url = getSiteUrl();
  const base: WithContext<Organization> = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": organizationId(),
    name: siteConfig.legalName.startsWith("[Owner")
      ? siteConfig.businessName
      : siteConfig.legalName,
    alternateName: siteConfig.businessName,
    url,
    description: siteConfig.shortDescription,
    email: siteConfig.contact.email.startsWith("[Owner")
      ? undefined
      : siteConfig.contact.email,
    telephone: siteConfig.contact.phone.startsWith("[Owner")
      ? undefined
      : siteConfig.contact.phone,
  };

  if (!siteConfig.isLocalBusiness) {
    return base;
  }

  const address = siteConfig.address;
  if (address.street.startsWith("[Owner")) {
    return base;
  }

  const localBusiness: WithContext<LocalBusiness> = {
    ...base,
    "@type": "LocalBusiness",
    address: {
      "@type": "PostalAddress",
      streetAddress: address.street,
      addressLocality: address.city,
      addressRegion: address.region,
      postalCode: address.postalCode,
      addressCountry: address.country,
    },
    areaServed: siteConfig.serviceArea.startsWith("[Owner")
      ? undefined
      : siteConfig.serviceArea,
  };

  return localBusiness;
}

export function buildWebSite(): WithContext<WebSite> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId(),
    name: siteConfig.businessName,
    description: siteConfig.shortDescription,
    url: getSiteUrl(),
    publisher: { "@id": organizationId() },
    inLanguage: siteConfig.defaultLocale,
  };
}

export function buildWebPage({
  path,
  name,
  description,
}: {
  path: string;
  name: string;
  description: string;
}): WithContext<WebPage> {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${absoluteUrl(path)}#webpage`,
    url: absoluteUrl(path),
    name,
    description,
    isPartOf: { "@id": websiteId() },
    about: { "@id": organizationId() },
    inLanguage: siteConfig.defaultLocale,
  };
}

export function buildBreadcrumbList(
  items: { name: string; path: string }[],
): WithContext<BreadcrumbList> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildFaqPage(faq: FaqItem[]): WithContext<FAQPage> | null {
  const eligible = faq.filter(
    (item) =>
      !item.answer.includes("[Owner:") &&
      !item.question.includes("[Owner:"),
  );

  if (eligible.length === 0) {
    return null;
  }

  const mainEntity: Question[] = eligible.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  }));

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity,
  };
}