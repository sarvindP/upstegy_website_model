"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { SharpCtaButton } from "@/components/ui/SharpCtaButton";
import {
  HiOutlineArrowTrendingUp,
  HiOutlineChartBarSquare,
  HiOutlineGlobeAlt,
  HiOutlineSquaresPlus,
} from "react-icons/hi2";

const paths = [
  "M107.88 370.54 L115.40 369.10 C233.86 346.48, 371.25 375.48, 401.22 429.43",
  "M893.65 345.75 L887.41 344.30 C788.97 321.44, 674.83 350.74, 649.93 405.25",
];

const stars = [
  [
    [9, 63],
    [36, 56],
    [58, 39],
    [82, 47],
    [61, 82],
    [20, 50],
    [55, 58],
    [35, 68],
  ],
  [
    [14, 52],
    [39, 40],
    [62, 61],
    [86, 64],
    [72, 85],
    [66, 53],
    [77, 63],
    [69, 36],
  ],
  [
    [19, 71],
    [44, 66],
    [67, 44],
    [90, 74],
    [50, 36],
    [24, 60],
    [88, 55],
    [93, 66],
  ],
  [
    [27, 46],
    [47, 52],
    [71, 70],
    [31, 79],
    [80, 42],
    [42, 45],
    [16, 76],
    [8, 72],
  ],
];

const hubs = [
  { x: 32.9408867, y: 49.99185, label: "GCC", duration: "3.6s", delay: "0s" },
  {
    x: 53.3604269,
    y: 47.17695,
    label: "India",
    duration: "3.4s",
    delay: "1.2s",
  },
];

const expertiseItems = [
  {
    id: "business-strategy",
    number: "01",
    label: "Business Strategy",
    description:
      "Identify where to compete, which opportunities to pursue and how to turn strategic priorities into measurable business decisions.",
    href: "/services",
    Icon: HiOutlineGlobeAlt,
  },
  {
    id: "financial-advisory",
    number: "02",
    label: "Financial Advisory",
    description:
      "Understand profitability, cash flow and financial performance to make better investment and resource allocation decisions.",
    href: "/services",
    Icon: HiOutlineChartBarSquare,
  },
  {
    id: "operational-excellence",
    number: "03",
    label: "Operational Excellence",
    description:
      "Build practical management systems, streamline workflows and establish clear responsibilities as your business grows.",
    href: "/services",
    Icon: HiOutlineSquaresPlus,
  },
  {
    id: "growth-and-expansion",
    number: "04",
    label: "Growth & Expansion",
    description:
      "Evaluate market demand, commercial feasibility and expansion opportunities across India and the GCC.",
    href: "/services",
    Icon: HiOutlineArrowTrendingUp,
  },
];

function Arrow() {
  return (
    <svg
      className="arrow"
      width="10"
      height="10"
      viewBox="0 0 10 10"
      aria-hidden="true"
    >
      <path className="shaft" d="M0 5h7" />
      <path className="tip" d="M1 1l4 4-4 4" />
    </svg>
  );
}

function Globe() {
  return (
    <div className="globe">
      <div className="sphere">
        <div className="sphere-mask">
          <img
            className="planet"
            src="/images/globe-sphere.avif"
            alt=""
            width={1619}
            height={971}
            loading="lazy"
            decoding="async"
          />
          <svg
            className="arcs"
            viewBox="0 0 1218 859"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              {paths.map((_, i) => (
                <linearGradient
                  key={i}
                  id={`upstegy-arc-${i}`}
                  gradientUnits="userSpaceOnUse"
                  x1={i ? 893.65 : 107.88}
                  y1={i ? 345.75 : 370.54}
                  x2={i ? 649.93 : 401.22}
                  y2={i ? 405.25 : 429.43}
                >
                  <stop stopColor="white" stopOpacity="0" />
                  <stop offset="1" stopColor="white" stopOpacity=".75" />
                </linearGradient>
              ))}
            </defs>
            {paths.map((d, i) => (
              <g key={i}>
                <path
                  d={d}
                  stroke={`url(#upstegy-arc-${i})`}
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                {[0, 1, 2, 3, 4, 5].map((j) => (
                  <path
                    key={j}
                    className="runner"
                    d={d}
                    pathLength="1"
                    stroke="white"
                    strokeOpacity={[0.154, 0.2222, 0.2857, 0.4, 0.6667, 1][j]}
                    strokeWidth={1.6 + j * 0.48}
                    strokeDasharray={`0 ${j * 0.036} ${0.24 - j * 0.036} 1`}
                    style={{
                      animationDuration: i ? "3.4s" : "3.6s",
                      animationDelay: i ? "1.2s" : "0s",
                    }}
                  />
                ))}
              </g>
            ))}
          </svg>
          {stars.map((group, i) => (
            <div
              className="stars"
              key={i}
              aria-hidden="true"
              style={{
                animationDuration: `${0.8 + i * 0.2}s`,
                animationDelay: `${[0, -1.05, -0.7, -0.35][i]}s`,
              }}
            >
              {group.map(([x, y], j) => (
                <i key={j} style={{ left: `${x}%`, top: `${y}%` }} />
              ))}
            </div>
          ))}
          <div className="hubs">
            {hubs.map((hub) => (
              <div
                className="hub"
                key={hub.label}
                style={{ left: `${hub.x}%`, top: `${hub.y}%` }}
              >
                <span
                  className="ring"
                  aria-hidden="true"
                  style={{
                    animationDuration: hub.duration,
                    animationDelay: hub.delay,
                  }}
                />
                <span className="dot" aria-hidden="true" />
                <span className="hub-label">{hub.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="caption left">
          <p>Based in Calicut</p>
          <small>Kerala, India</small>
        </div>
        <div className="caption right">
          <p>Cross-border advisory</p>
          <small>Across India and the GCC</small>
        </div>
      </div>
      <p className="uptime">
        <strong>100+</strong>
        <span>Strategic engagements</span>
      </p>
    </div>
  );
}

function ExpertiseBadge({ item }) {
  const Icon = item.Icon;

  return (
    <Link href={item.href} className="rc-badge">
      <div className="orb">
        <div className="orb-core" aria-hidden="true">
          <Icon size={32} strokeWidth={1.5} />
        </div>
      </div>
      <div className="rc-badge-label">{item.label}</div>
    </Link>
  );
}

export default function App() {
  const sectionRef = useRef(null);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    let rafId = null;
    let active = false;

    const evaluate = () => {
      rafId = null;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;

      if (!active) {
        if (rect.top < vh * 0.58 && rect.bottom > vh * 0.42) {
          active = true;
          setIsDark(true);
        }
      } else if (rect.top > vh * 0.7 || rect.bottom < vh * 0.3) {
        active = false;
        setIsDark(false);
      }
    };

    const schedule = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(evaluate);
    };

    evaluate();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("page-blackout-active", isDark);
    return () => {
      document.documentElement.classList.remove("page-blackout-active");
    };
  }, [isDark]);

  return (
    <section
      ref={sectionRef}
      id="regional-presence"
      className={isDark ? "is-dark" : undefined}
      aria-labelledby="regional-presence-heading"
    >
      <div className="container">
        <div className="heading">
          <p className="eyebrow">OUR REGIONAL PRESENCE</p>
          <h2 id="regional-presence-heading">
            Where should your
            <br />
            business{" "}
            <span className="rc-heading-accent">grow next?</span>
          </h2>
          <div className="mt-6 flex justify-center">
            <SharpCtaButton
              href="/contact"
              label="Contact Us"
              variant={isDark ? "surface" : "navy"}
            />
          </div>
        </div>
        <Globe />
        <div className="mobile-captions">
          <strong>Based in Calicut</strong> · Kerala, India
          <br />
          Cross-border advisory across India and the GCC
        </div>
        <div className="rc-badges">
          {expertiseItems.map((item) => (
            <ExpertiseBadge item={item} key={item.id} />
          ))}
        </div>
      </div>
    </section>
  );
}
