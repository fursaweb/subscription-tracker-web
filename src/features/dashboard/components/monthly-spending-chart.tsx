import { ContentCard } from "@/components/common";
import type { MonthlySpendItem } from "@/types";

type MonthlySpendingChartProps = {
  items: MonthlySpendItem[];
};

const CHART_WIDTH = 600;
const CHART_HEIGHT = 220;
const CHART_PADDING_X = 24;
const CHART_PADDING_Y = 24;

type ChartPoint = {
  x: number;
  y: number;
};

function createChartPoints(items: MonthlySpendItem[]): ChartPoint[] {
  if (items.length === 0) {
    return [];
  }

  const amounts = items.map((item) => item.amount);
  const maximumAmount = Math.max(...amounts);
  const minimumAmount = Math.min(...amounts);
  const amountRange = maximumAmount - minimumAmount || 1;

  const usableWidth = CHART_WIDTH - CHART_PADDING_X * 2;
  const usableHeight = CHART_HEIGHT - CHART_PADDING_Y * 2;

  return items.map((item, index) => {
    const x =
      CHART_PADDING_X + (index / Math.max(items.length - 1, 1)) * usableWidth;

    const normalizedAmount = (item.amount - minimumAmount) / amountRange;

    const y = CHART_HEIGHT - CHART_PADDING_Y - normalizedAmount * usableHeight;

    return { x, y };
  });
}

export function MonthlySpendingChart({ items }: MonthlySpendingChartProps) {
  const chartPoints = createChartPoints(items);

  const polylinePoints = chartPoints.map(({ x, y }) => `${x},${y}`).join(" ");

  const areaPoints = [
    `${chartPoints[0]?.x ?? 0},${CHART_HEIGHT}`,
    ...chartPoints.map(({ x, y }) => `${x},${y}`),
    `${chartPoints.at(-1)?.x ?? CHART_WIDTH},${CHART_HEIGHT}`,
  ].join(" ");

  return (
    <ContentCard
      title="Monthly spending"
      description="Recurring expenses over the last six months."
      contentClassName="space-y-5"
    >
      <div className="overflow-hidden rounded-xl border bg-muted/20 p-4">
        <svg
          viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
          role="img"
          aria-label="Monthly spending line chart"
          className="h-auto w-full"
        >
          <defs>
            <linearGradient id="spending-gradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#7c3aed" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[0.25, 0.5, 0.75].map((position) => {
            const y = CHART_HEIGHT * position;

            return (
              <line
                key={position}
                x1="0"
                x2={CHART_WIDTH}
                y1={y}
                y2={y}
                className="stroke-border"
                strokeDasharray="4 6"
              />
            );
          })}

          <polygon points={areaPoints} fill="url(#spending-gradient)" />

          <polyline
            points={polylinePoints}
            fill="none"
            stroke="#7c3aed"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {chartPoints.map(({ x, y }, index) => (
            <circle
              key={`${items[index].month}-${x}-${y}`}
              cx={x}
              cy={y}
              r="5"
              className="fill-white"
              stroke="#7c3aed"
              strokeWidth="3"
            />
          ))}
        </svg>

        <div
          className="mt-2 grid text-center text-xs text-muted-foreground"
          style={{
            gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))`,
          }}
        >
          {items.map((item) => (
            <span key={item.month}>{item.month}</span>
          ))}
        </div>
      </div>

      <p className="text-xs text-muted-foreground">
        Values are based on mock data. The chart component is ready to receive
        data from the API later.
      </p>
    </ContentCard>
  );
}
