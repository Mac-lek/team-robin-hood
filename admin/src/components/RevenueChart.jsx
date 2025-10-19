import { useMemo } from "react";
import {
  ResponsiveContainer,
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { useCars } from "../contexts/CarContext";

const DEFAULT_DATA = [
  { name: "Economy", value: 250 },
  { name: "Family", value: 180 },
  { name: "Business", value: 140 },
  { name: "Luxury", value: 120 },
  { name: "Lifestyle", value: 90 },
];

export default function RevenueChart({
  title = "Projected Daily Revenue by Segment",
  barColor = "#3f6ec2",
  lineColor = "#f5851e",
}) {
  const { cars, isLoading } = useCars();

  const data = useMemo(() => {
    if (!cars || !cars.length) {
      return null;
    }

    const totals = cars.reduce((acc, car) => {
      const tag = car?.tag ? car.tag : "economy";
      const key = tag.toLowerCase();
      const dailyRate = Number(car?.dailyRate) || 0;
      acc[key] = (acc[key] || 0) + dailyRate;
      return acc;
    }, {});

    return Object.entries(totals)
      .map(([tag, value]) => ({
        name: tag.charAt(0).toUpperCase() + tag.slice(1),
        value: Math.round(value),
      }))
      .sort((a, b) => b.value - a.value);
  }, [cars]);

  const preparedData = data ?? DEFAULT_DATA;

  const prepared = useMemo(() => {
    const sorted = [...preparedData].sort((a, b) => b.value - a.value);
    const total = sorted.reduce((acc, d) => acc + d.value, 0) || 1;
    let running = 0;
    return sorted.map((d) => {
      running += d.value;
      return {
        ...d,
        cumulative: (running / total) * 100,
      };
    });
  }, [preparedData]);

  const maxLeft = Math.max(...prepared.map((d) => d.value), 0);

  return (
    <div className="w-full lg:p-4 rounded-xl">
      <div className="mx-auto bg-white rounded-xl shadow-lg border border-slate-200 p-2">
        <h2 className="text-center text-slate-700 font-semibold tracking-wide mb-2">{title}</h2>
        <div className="w-full overflow-auto h-[320px]">
          <ResponsiveContainer width="200%" height="100%">
            <ComposedChart data={prepared}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} interval={0} />
              <YAxis
                yAxisId="left"
                domain={[0, Math.ceil((maxLeft + 1) / 1) * 1]}
                allowDecimals={false}
              />
              <YAxis
                yAxisId="right"
                orientation="right"
                domain={[0, 100]}
                tickFormatter={(v) => `${v}%`}
              />
              <Tooltip
                formatter={(value, key) => {
                  if (key === "cumulative") return [`${value.toFixed(1)}%`, "Cumulative"];
                  return [
                    new Intl.NumberFormat("en-NG", {
                      style: "currency",
                      currency: "NGN",
                      maximumFractionDigits: 0,
                    }).format(value),
                    "Daily Rate Total",
                  ];
                }}
              />
              <Bar yAxisId="left" dataKey="value" fill={barColor} barSize={100} />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="cumulative"
                stroke={lineColor}
                strokeWidth={3}
                dot={false}
                activeDot={{ r: 4 }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
        {isLoading && (
          <p className="mt-3 text-center text-sm text-slate-500">
            Loading revenue statistics…
          </p>
        )}
        {!isLoading && data === null && (
          <p className="mt-3 text-center text-sm text-slate-500">
            Add vehicles to see revenue projections by segment.
          </p>
        )}
      </div>
    </div>
  );
}
