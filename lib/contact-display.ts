import { siteConfig } from "@/lib/site-config";

export function displayContactEmail(): string | null {
  const { email } = siteConfig.contact;
  if (email.startsWith("[Owner")) return null;
  return email;
}

export function displayContactPhone(): string | null {
  const { phone } = siteConfig.contact;
  if (phone.startsWith("[Owner")) return null;
  return phone;
}

export function displayWordmark(): string {
  const { wordmark, businessName } = siteConfig;
  if (wordmark.startsWith("[Owner")) {
    return businessName.toLowerCase();
  }
  return wordmark.toLowerCase();
}

export function isUsableHref(href: string): boolean {
  return (
    href.length > 0 &&
    !href.startsWith("[Owner") &&
    (href.startsWith("/") || href.startsWith("http") || href.startsWith("mailto:"))
  );
}