import { JsonLd } from "@/components/seo/JsonLd";
import {
  buildBreadcrumbList,
  buildFaqPage,
  buildWebPage,
} from "@/lib/schema/builders";
import type { FaqItem } from "@/lib/site-config";

type PageSchemaProps = {
  path: string;
  title: string;
  description: string;
  breadcrumbs: { name: string; path: string }[];
  faq?: FaqItem[];
};

export function PageSchema({
  path,
  title,
  description,
  breadcrumbs,
  faq,
}: PageSchemaProps) {
  const webPage = buildWebPage({ path, name: title, description });
  const breadcrumb = buildBreadcrumbList(breadcrumbs);
  const faqSchema = faq ? buildFaqPage(faq) : null;

  return (
    <>
      <JsonLd data={webPage} />
      <JsonLd data={breadcrumb} />
      {faqSchema ? <JsonLd data={faqSchema} /> : null}
    </>
  );
}