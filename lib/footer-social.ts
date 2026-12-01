import { type SocialLink, siteConfig } from "@/lib/site-config";

const footerSocialOrder = ["linkedin", "facebook", "instagram"] as const;

const footerSocialLabels: Record<SocialLink["icon"], string> = {
  linkedin: "LinkedIn",
  facebook: "Facebook",
  instagram: "Instagram",
};

/** Footer Contact column — always show these icons; hrefs come from `siteConfig.social`. */
export function getFooterSocialLinks(): SocialLink[] {
  const configured = new Map(
    siteConfig.social.map((item) => [item.icon, item] as const),
  );

  return footerSocialOrder.map((icon) => {
    const fromConfig = configured.get(icon);
    return {
      icon,
      label: fromConfig?.label ?? footerSocialLabels[icon],
      href: fromConfig?.href ?? "",
    };
  });
}