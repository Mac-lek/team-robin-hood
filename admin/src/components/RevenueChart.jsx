import React, { useMemo } from "react";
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



const DEFAULT_DATA = [
  { name: "SUV", value: 8 },
  { name: "HILUX", value: 4 },
  { name: "SIENNA", value: 4 },
  { name: "HIGHLANDER", value: 3 },
  { name: "BUSES", value: 3 },
  { name: "CAMRY", value: 2 },
];

export default function RevenueChart({
  title = "CARS",
  data = DEFAULT_DATA,
  barColor = "#3f6ec2",
  lineColor = "#f5851e",
}) {
  const prepared = useMemo(() => {
    const sorted = [...data].sort((a, b) => b.value - a.value);
    const total = sorted.reduce((acc, d) => acc + d.value, 0) || 1;
    let running = 0;
    return sorted.map((d) => {
      running += d.value;
      return {
        ...d,
        cumulative: (running / total) * 100,
      };
    });
  }, [data]);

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
                  return [value, "Count"];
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
      </div>
    </div>
  );
}

