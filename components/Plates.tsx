import type { ChartRow } from "@/lib/i18n/types";

// A weight plate: one plate = one person. Filled plates are people who said
// the thing; outlined plates are people who didn't. Shape, not just colour,
// carries the meaning.
export function Plate({ filled, tone = "ink", size = 26, index = 0 }: { filled: boolean; tone?: string; size?: number; index?: number }) {
  return (
    <svg
      className={`plate plate--${tone} ${filled ? "plate--on" : "plate--off"}`}
      width={size}
      height={size}
      viewBox="0 0 32 32"
      aria-hidden="true"
      focusable="false"
      style={{ ["--i" as string]: index }}
    >
      <circle cx="16" cy="16" r="14.5" className="plate__rim" />
      <circle cx="16" cy="16" r="9.5" className="plate__face" />
      <circle cx="16" cy="16" r="3.2" className="plate__hub" />
    </svg>
  );
}

export function PlateChart({
  title,
  rows,
  tone,
  ofWord,
  summary,
  animate = false,
}: {
  title: string;
  rows: ChartRow[];
  tone: string;
  ofWord: string;
  summary: string;
  animate?: boolean;
}) {
  let i = 0;
  return (
    <figure className={`chart${animate ? " chart--animate" : ""}`}>
      <figcaption className="chart__title">{title}</figcaption>
      {/* Screen readers get the numbers as one plain sentence. */}
      <p className="sr-only">{summary}</p>
      <div className="chart__rows" aria-hidden="true">
        {rows.map((row) => (
          <div className="chart__row" key={row.label}>
            <div className="chart__label">
              <span className="chart__figure">
                {row.value} <span className="chart__of">{ofWord} {row.total}</span>
              </span>
              <span className="chart__text">{row.label}</span>
            </div>
            <div className="chart__plates">
              {Array.from({ length: row.total }, (_, k) => (
                <Plate key={k} filled={k < row.value} tone={tone} index={i++} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </figure>
  );
}
