"use client";

type ProgressDotsProps = {
  total: number;
  current: number;
  onDotClick?: (i: number) => void;
  light?: boolean;
};

export default function ProgressDots({ total, current, onDotClick, light }: ProgressDotsProps) {
  return (
    <div className="flex items-center justify-center gap-2">
      {Array.from({ length: total }).map((_, i) => (
        <button
          key={i}
          aria-label={`Shko te pjesa ${i + 1}`}
          aria-current={i === current}
          onClick={() => onDotClick?.(i)}
          className="p-1.5"
        >
          <span
            className="block rounded-full transition-all duration-500"
            style={{
              width: i === current ? 18 : 6,
              height: 6,
              background:
                i === current
                  ? light
                    ? "var(--gold-soft)"
                    : "var(--wine)"
                  : light
                  ? "rgba(217,189,141,0.35)"
                  : "rgba(122,31,58,0.25)",
            }}
          />
        </button>
      ))}
    </div>
  );
}
