"use client";

import Image from "next/image";
import { useMemo, useState } from "react";

export type InsightArticle = {
  title: string;
  category: string;
  author: string;
  publishedDate: string;
  updatedDate?: string;
  summary: string;
  serviceLabel: string;
  serviceHref: "/services" | "/industries";
  imageSrc: string;
};

const insightCategories = [
  "All",
  "Business strategy and growth",
  "Finance and profitability",
  "Operations and management systems",
  "Family business and succession",
  "Sales and market development",
  "Leadership and people",
  "New business and investment planning",
  "M&A and transaction readiness",
  "Brand and marketing",
  "Healthcare",
] as const;

type InsightsCatalogProps = {
  articles: readonly InsightArticle[];
};

export function InsightsCatalog({ articles }: InsightsCatalogProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filteredArticles = useMemo(() => {
    if (selectedCategory === "All") return articles;
    return articles.filter((item) => item.category === selectedCategory);
  }, [articles, selectedCategory]);

  return (
    <section
      id="articles"
      aria-labelledby="popular-insights-heading"
      className="scroll-mt-24 bg-white pb-[100px]"
    >
      <div className="hero-fold-gutter mx-auto w-full">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2
              id="popular-insights-heading"
              className="text-[clamp(2rem,1.25rem+2.2vw,56px)] leading-[1.08] font-medium tracking-[-0.025em] text-[#05074d]"
            >
              Articles &amp;{" "}
              <span className="font-serif-display italic">Guidance</span>
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-[1.6] text-base-content/75 md:text-base">
              Original analysis, worked frameworks, and sector notes, each
              linking directly to the consulting practice area it belongs to.
            </p>
          </div>
        </div>

        {/* Category Filter Chips */}
        <div
          className="mt-8 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter insights by category"
        >
          {insightCategories.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                  isActive
                    ? "bg-[#05074d] text-white"
                    : "bg-[#f4f4f4] text-[#05074d] hover:bg-[#e5e7eb]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Articles Grid */}
        <ul className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {filteredArticles.map((article) => (
            <li key={article.title}>
              <article className="group flex h-full flex-col bg-transparent">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#f4f4f4]">
                  <Image
                    src={article.imageSrc}
                    alt={article.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2 text-[0.6875rem] font-semibold tracking-[0.06em] uppercase">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f4f4f4] px-3 py-1 text-[#05074d]">
                    <span
                      className="size-1.5 rounded-full bg-[#263eff]"
                      aria-hidden
                    />
                    {article.category}
                  </span>
                </div>

                <h3 className="mt-3 text-lg leading-[1.3] font-medium tracking-[-0.015em] text-[#05074d]">
                  {article.title}
                </h3>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
