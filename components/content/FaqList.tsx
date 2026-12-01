import type { FaqItem } from "@/lib/site-config";

type FaqListProps = {
  items: readonly FaqItem[];
  /** Compact static list on home; expandable blocks on FAQ page. */
  variant?: "preview" | "page";
};

export function FaqList({ items, variant = "page" }: FaqListProps) {
  if (variant === "preview") {
    return (
      <ul className="mt-6 divide-y divide-base-300 border-y border-base-300">
        {items.map((item) => (
          <li key={item.question}>
            <article className="py-5">
              <h3 className="type-accordion text-base-content">{item.question}</h3>
              <p className="type-lead mt-2">{item.answer}</p>
            </article>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <dl className="mt-2 space-y-6">
      {items.map((item) => (
        <div
          key={item.question}
          className="rounded-box border border-base-300 bg-base-100 p-5 sm:p-6"
        >
          <dt className="type-accordion text-base-content">{item.question}</dt>
          <dd className="type-lead mt-3 font-normal">{item.answer}</dd>
        </div>
      ))}
    </dl>
  );
}