
import type { ChartSeries } from "@/types/dashboard";

type Props = ChartSeries & {
  highlightIndex?: number;
};

function growthLabel(values: number[], index: number) {
  if (index === 0) return "Tertinggi";

  const prev = values[index - 1];
  const current = values[index];

  if (prev === 0) {
    return current > 0 ? "Tertinggi" : "";
  }

  const growth = Math.round(
    ((current - prev) / prev) * 100
  );

  return growth > 0
    ? `↑ ${growth}%`
    : growth < 0
      ? `↓ ${Math.abs(growth)}%`
      : "0%";
}

export default function BarChart({
  labels,
  values,
  highlightIndex,
}: Props) {
  const maxData =
    values.length > 0 ? Math.max(...values) : 0;

  // Skala mengikuti data, tetapi minimal tetap 1200
  // agar desain grafik lama tidak berubah drastis.
  const maxValue = Math.max(1200, maxData);

  const yLabels = [
    maxValue,
    maxValue * 0.75,
    maxValue * 0.5,
    maxValue * 0.25,
    0,
  ].map((value, index) =>
    index === 4
      ? "0 jam"
      : Math.round(value).toLocaleString("id-ID")
  );

  return (
    <div className="mt-5 flex min-h-[205px] flex-1">
      <div className="flex w-14 shrink-0 flex-col justify-between pb-7 pr-2 text-right text-xs text-slate-400">
        {yLabels.map((label, index) => (
          <span key={index}>{label}</span>
        ))}
      </div>

      <div className="relative min-w-0 flex-1">
        <div className="pointer-events-none absolute inset-0 flex flex-col justify-between pb-7">
          {yLabels.map((label, index) => (
            <div
              key={index}
              className="border-t border-dashed border-slate-100"
            />
          ))}
        </div>

        <div
          className="relative z-10 grid h-full items-end gap-2 pb-7 sm:gap-3"
          style={{
            gridTemplateColumns:
              `repeat(${Math.max(values.length, 1)}, minmax(0, 1fr))`,
          }}
        >
          {values.map((value, index) => {
            const active =
              highlightIndex !== undefined &&
              highlightIndex >= 0 &&
              index === highlightIndex &&
              value > 0;

            const heightPercent =
              maxValue > 0
                ? (value / maxValue) * 100
                : 0;

            return (
              <div
                key={labels[index] + "-" + index}
                className="flex h-full min-w-0 flex-col items-center justify-end"
              >
                <span className="mb-2 text-xs text-slate-500">
                  {value.toLocaleString("id-ID")}
                </span>

                <div className="flex h-[145px] w-full items-end justify-center">
                  <div
                    title={`${labels[index]}: ${value} jam`}
                    className={
                      `relative w-full max-w-8 rounded-t-md transition-all ${
                        active
                          ? "bg-[#3B82F6]"
                          : "bg-[#B9D5F7]"
                      }`
                    }
                    style={{
                      height:
                        value > 0
                          ? `${Math.max(5, heightPercent)}%`
                          : "3px",
                    }}
                  >
                    {active && (
                      <span className="absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-orange-500 px-2 py-1 text-xs font-bold text-white">
                        {growthLabel(values, index)}
                      </span>
                    )}
                  </div>
                </div>

                <span
                  className={
                    `mt-2 text-xs ${
                      active
                        ? "font-bold text-[#3B82F6]"
                        : "text-slate-500"
                    }`
                  }
                >
                  {labels[index]}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
