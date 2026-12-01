/** Rounded-cap 8-point star clip (inset so diagonals fit the 0–1 clip box). */

export const APPROACH_FEATURE_STAR_CLIP = "approach-feature-star-clip";
export const APPROACH_FEATURE_STAR_CLIP_COMPACT =
  "approach-feature-star-clip-compact";

const STAR_INSET_SCALE = 0.68;

const BAR_W = 0.24;
const BAR_R = 0.12;
const BAR_X = 0.38;
const BAR_Y = 0.38;

function BrandStarPillBars() {
  return (
    <>
      <rect x={BAR_X} y={0} width={BAR_W} height={1} rx={BAR_R} ry={BAR_R} />
      <rect x={0} y={BAR_Y} width={1} height={BAR_W} rx={BAR_R} ry={BAR_R} />
      <g transform="rotate(45 0.5 0.5)">
        <rect x={BAR_X} y={0} width={BAR_W} height={1} rx={BAR_R} ry={BAR_R} />
        <rect x={0} y={BAR_Y} width={1} height={BAR_W} rx={BAR_R} ry={BAR_R} />
      </g>
    </>
  );
}

export function ApproachFeatureStarClipDefs() {
  const inset = `translate(0.5 0.5) scale(${STAR_INSET_SCALE}) translate(-0.5 -0.5)`;

  return (
    <svg
      width={0}
      height={0}
      className="pointer-events-none absolute"
      aria-hidden
    >
      <defs>
        <clipPath
          id={APPROACH_FEATURE_STAR_CLIP}
          clipPathUnits="objectBoundingBox"
        >
          <g transform={inset}>
            <BrandStarPillBars />
          </g>
        </clipPath>
        <clipPath
          id={APPROACH_FEATURE_STAR_CLIP_COMPACT}
          clipPathUnits="objectBoundingBox"
        >
          <g transform={`translate(0.5 0.5) scale(0.62) translate(-0.5 -0.5)`}>
            <BrandStarPillBars />
          </g>
        </clipPath>
      </defs>
    </svg>
  );
}