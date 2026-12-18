import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HiOutlineCalendarDays, HiOutlineMapPin } from "react-icons/hi2";
import {
  EventsGalleryClient,
  type GalleryPhotoItem,
  type GalleryVideoItem,
} from "@/components/events/EventsGalleryClient";
import { InteriorShell } from "@/components/layout/InteriorShell";
import { BrandStar } from "@/components/ui/BrandStar";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { SharpCtaButton } from "@/components/ui/SharpCtaButton";
import { createPageMetadata } from "@/lib/metadata";
import { PageSchema } from "@/lib/page-schema";

const pageTitle = "Events & Gallery | Upstegy";
const description =
  "Workshops, business summits, leadership forums, and photo & video highlights from Upstegy engagements across India and the GCC.";

const baseMetadata = createPageMetadata({
  title: "Events & Gallery",
  description,
  path: "/events-gallery",
});

export const metadata: Metadata = {
  ...baseMetadata,
  title: pageTitle,
  openGraph: {
    ...baseMetadata.openGraph,
    title: pageTitle,
  },
  twitter: {
    ...baseMetadata.twitter,
    title: pageTitle,
  },
};

const featuredEvents = [
  {
    id: "al-maskari-synergy",
    status: "Delivered",
    statusClass: "bg-[#dcfce7] text-[#166534]",
    category: "Corporate Workshop",
    title: "Al Maskari Synergy Workshop '26",
    location: "Seeb, Oman",
    date: "August 2026",
    summary:
      "Cross-brand strategy alignment, leadership clarity, and operating rhythm workshop for Al Maskari & Partners teams in Oman.",
    imageSrc: "/images/dd90d029-2883-4353-9544-8889b71d30bc.JPG",
  },
  {
    id: "ascendia-confluence",
    status: "Delivered",
    statusClass: "bg-[#dcfce7] text-[#166534]",
    category: "Leadership Forum",
    title: "ASCENDIA: Principals' Confluence",
    location: "Kozhikode, India",
    date: "May 2026",
    summary:
      "A curated confluence bringing school principals and education leaders together on governance, brand positioning, and institutional growth.",
    imageSrc: "/images/IMG_3791.jpg",
  },
  {
    id: "future-edu-leaders",
    status: "Delivered",
    statusClass: "bg-[#dcfce7] text-[#166534]",
    category: "Executive Retreat",
    title: "Future Edu Leaders Summit (IAME)",
    location: "Kozhikode, India",
    date: "August 2026",
    summary:
      "Residential executive retreat for school owners covering cash flow discipline, leadership, branding, and work culture.",
    imageSrc: "/images/0ac98a57-b984-42a6-94b5-a4b319193139.JPG",
  },
  {
    id: "ethihad-elevation-gala",
    status: "Delivered",
    statusClass: "bg-[#dcfce7] text-[#166534]",
    category: "Client Transformation",
    title: "Ethihad: The Elevation Gala",
    location: "Kerala, India",
    date: "December 2025",
    summary:
      "Vision alignment, team workshop, and 10-year milestone launch facilitated by Upstegy Consulting.",
    imageSrc: "/images/PHOTO-2025-12-17-17-22-16.jpg",
  },
] as const;

const galleryPhotos: readonly GalleryPhotoItem[] = [
  {
    id: "synergy-group",
    src: "/images/dd90d029-2883-4353-9544-8889b71d30bc.JPG",
    title: "Al Maskari Synergy Workshop: Full Team",
    event: "Al Maskari Synergy Workshop '26",
    location: "Seeb, Oman",
    date: "August 2026",
    category: "Workshops",
  },
  {
    id: "synergy-cofounders",
    src: "/images/IMG_5939.JPG",
    title: "Co-founders with Al Maskari leadership",
    event: "Al Maskari Synergy Workshop '26",
    location: "Seeb, Oman",
    date: "August 2026",
    category: "Workshops",
  },
  {
    id: "edu-summit-cashflow",
    src: "/images/0ac98a57-b984-42a6-94b5-a4b319193139.JPG",
    title: "Cash Flow & Financial Discipline Session",
    event: "Future Edu Leaders Summit",
    location: "Kozhikode, India",
    date: "August 2026",
    category: "Summits & Keynotes",
  },
  {
    id: "edu-summit-siddique",
    src: "/images/7eb95293-378a-48fc-9b3c-e0b6cf95aa22.JPG",
    title: "Dr. Siddique Sidheeqi addressing education leaders",
    event: "Future Edu Leaders Summit",
    location: "Kozhikode, India",
    date: "August 2026",
    category: "Summits & Keynotes",
  },
  {
    id: "ethihad-vision",
    src: "/images/PHOTO-2025-12-17-17-22-16.jpg",
    title: "Unveiling the Next-Decade Vision",
    event: "Ethihad: The Elevation Gala",
    location: "Kerala, India",
    date: "December 2025",
    category: "Client Galas",
  },
  {
    id: "ethihad-workshop",
    src: "/images/PHOTO-2025-12-17-17-22-22.jpg",
    title: "Interactive Team Alignment Workshop",
    event: "Ethihad: The Elevation Gala",
    location: "Kerala, India",
    date: "December 2025",
    category: "Workshops",
  },
  {
    id: "ethihad-celebration",
    src: "/images/PHOTO-2025-12-17-17-22-24.jpg",
    title: "Milestone Celebration with Client Team",
    event: "Ethihad: The Elevation Gala",
    location: "Kerala, India",
    date: "December 2025",
    category: "Client Galas",
  },
  {
    id: "management-summit-keynote",
    src: "/images/IMG_3791.jpg",
    title: "Abdul Basith Keynote at Management Summit",
    event: "Management Summit",
    location: "Kerala, India",
    date: "February 2026",
    category: "Summits & Keynotes",
  },
  {
    id: "dihliz-merit-day",
    src: "/images/c69a3788-dd04-40ad-ae7f-f641003603ac 2.JPG",
    title: "Annual Merit Day Address",
    event: "Dihliz World School",
    location: "Kerala, India",
    date: "2026",
    category: "Summits & Keynotes",
  },
  {
    id: "executive-networking",
    src: "/images/IMG_4247.jpg",
    title: "Executive Advisory & Leadership Dialogue",
    event: "Management Convention",
    location: "India",
    date: "2026",
    category: "Summits & Keynotes",
  },
];

const galleryVideos: readonly GalleryVideoItem[] = [
  {
    id: "ascendia-highlights",
    src: "/images/Highlights _ ASCENDIA _ Principals' Confluence 20 May 2026TIARA BY MPS,Kozhikode (1).mp4",
    poster: "/images/IMG_3791.jpg",
    title: "ASCENDIA Principals' Confluence: Official Highlights",
    event: "ASCENDIA Confluence",
    location: "Tiara by MPS, Kozhikode",
    date: "May 2026",
  },
  {
    id: "ascendia-reel",
    src: "/images/Ascendia.mp4",
    poster: "/images/0ac98a57-b984-42a6-94b5-a4b319193139.JPG",
    title: "ASCENDIA Leadership Forum Reel",
    event: "ASCENDIA Confluence",
    location: "Kozhikode, India",
    date: "May 2026",
  },
  {
    id: "workshop-reel",
    src: "/images/VIDEO-2026-03-31-12-43-48.mp4",
    poster: "/images/dd90d029-2883-4353-9544-8889b71d30bc.JPG",
    title: "Corporate Training & Strategy Session Moments",
    event: "Upstegy Workshops",
    location: "India & GCC",
    date: "2026",
  },
];

export default function EventsGalleryPage() {
  return (
    <InteriorShell>
      <PageSchema
        path="/events-gallery"
        title={pageTitle}
        description={description}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Events & Gallery", path: "/events-gallery" },
        ]}
      />

      <main id="main" className="bg-white text-base-content">
        {/* 1. Editorial Hero */}
        <section
          aria-labelledby="events-hero-heading"
          className="bg-white py-16 text-base-content md:py-[100px]"
        >
          <div className="hero-fold-gutter mx-auto w-full">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1.22fr)_minmax(0,1fr)] lg:items-start lg:gap-12">
              <h1
                id="events-hero-heading"
                className="text-[clamp(2rem,1.15rem+2vw,3.1rem)] leading-[1.08] font-medium tracking-[-0.035em] text-[#05074d]"
              >
                Events, workshops, and{" "}
                <span className="font-serif-display italic">gallery</span>
              </h1>

              <div className="flex flex-col items-start lg:items-end">
                <div className="flex flex-wrap items-center gap-3 lg:justify-end">
                  <SharpCtaButton
                    href="/contact"
                    label="Book a strategy call"
                    variant="navy"
                  />
                  <Link
                    href="#gallery"
                    className="inline-flex min-h-[2.75rem] items-center justify-center rounded-[10px] border border-[#05074d]/25 px-5 py-2.5 text-sm font-normal text-[#05074d] transition-colors hover:border-[#05074d] hover:bg-[#f4f4f4]"
                  >
                    Browse gallery
                  </Link>
                </div>
                <p className="mt-3.5 max-w-md text-left text-sm leading-[1.6] text-base-content/75 md:text-[0.9375rem] lg:text-right">
                  A look inside our corporate workshops, leadership summits, and
                  client engagements across India and the GCC.
                </p>
              </div>
            </div>

            <div className="mt-8 grid gap-5 lg:grid-cols-3 lg:items-stretch">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#f4f4f4] md:aspect-[16/9] md:rounded-3xl lg:col-span-2 lg:aspect-auto lg:min-h-[24rem]">
                <Image
                  src="/images/dd90d029-2883-4353-9544-8889b71d30bc.JPG"
                  alt="Upstegy Al Maskari Synergy Workshop in Seeb, Oman"
                  fill
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="object-cover object-center"
                  priority
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"
                />
              </div>

              <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl bg-[#263eff] p-7 text-white md:rounded-3xl md:p-8 lg:col-span-1">
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-[#93C5FD]/40 via-[#60A5FA]/15 to-transparent"
                />
                <div className="relative z-10 flex justify-end">
                  <BrandStar
                    size={48}
                    className="size-12 brightness-0 invert motion-safe:animate-[hero-eyebrow-star-rotate_12s_linear_infinite]"
                  />
                </div>
                <p className="relative z-10 mt-8 text-[clamp(1.125rem,1rem+0.4vw,1.35rem)] leading-[1.45] font-medium tracking-[-0.02em] text-white">
                  From executive retreats in Kozhikode to cross-brand strategy
                  workshops in Oman, every gathering turns ideas into clear
                  management action.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Featured Events */}
        <section
          id="featured-events"
          aria-labelledby="featured-events-heading"
          className="bg-[#f4f4f4] py-[100px]"
        >
          <div className="hero-fold-gutter mx-auto w-full">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <SectionEyebrow
                  className="eyebrow-muted"
                  style={{ backgroundColor: "#e4e4e4" }}
                >
                  Events &amp; Forums
                </SectionEyebrow>
                <h2
                  id="featured-events-heading"
                  className="mt-5 text-[clamp(2rem,1.25rem+2.2vw,56px)] leading-[1.08] font-medium tracking-[-0.025em] text-[#05074d]"
                >
                  Recent{" "}
                  <span className="font-serif-display italic">Engagements</span>
                </h2>
              </div>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {featuredEvents.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col overflow-hidden rounded-3xl bg-white"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#e5e7eb]">
                    <Image
                      src={item.imageSrc}
                      alt={item.title}
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6 md:p-8">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded-full px-3 py-1 text-[0.6875rem] font-semibold tracking-[0.06em] uppercase ${item.statusClass}`}
                        >
                          {item.status}
                        </span>
                        <span className="rounded-full bg-[#f4f4f4] px-3 py-1 text-[0.6875rem] font-medium tracking-[0.06em] text-[#05074d] uppercase">
                          {item.category}
                        </span>
                      </div>
                      <h3 className="mt-4 text-xl leading-snug font-medium tracking-[-0.02em] text-[#05074d]">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-[1.65] text-base-content/75">
                        {item.summary}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-5 border-t border-base-200 pt-4 text-xs text-base-content/65">
                      <span className="inline-flex items-center gap-1.5">
                        <HiOutlineMapPin className="size-4 shrink-0" aria-hidden />
                        {item.location}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <HiOutlineCalendarDays
                          className="size-4 shrink-0"
                          aria-hidden
                        />
                        {item.date}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Photo & Video Gallery */}
        <section
          aria-labelledby="gallery-heading"
          className="bg-white py-[100px]"
        >
          <div className="hero-fold-gutter mx-auto w-full">
            <div className="max-w-2xl">
              <SectionEyebrow>Photo &amp; Video Gallery</SectionEyebrow>
              <h2
                id="gallery-heading"
                className="mt-5 text-[clamp(2rem,1.25rem+2.2vw,56px)] leading-[1.08] font-medium tracking-[-0.025em] text-[#05074d]"
              >
                Inside Our{" "}
                <span className="font-serif-display italic">Sessions</span>
              </h2>
              <p className="mt-3 text-sm leading-[1.65] text-base-content/75 md:text-base">
                Browse photos and highlight reels from our workshops, keynotes,
                and client milestones. Click any photo to view it full-screen.
              </p>
            </div>

            <div className="mt-8">
              <EventsGalleryClient
                photos={galleryPhotos}
                videos={galleryVideos}
              />
            </div>
          </div>
        </section>
      </main>
    </InteriorShell>
  );
}
