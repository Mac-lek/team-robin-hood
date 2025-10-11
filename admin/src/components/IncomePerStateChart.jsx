import React from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";



const DEFAULT_DATA = [
  { name: "Oyo", value: 1000 },
  { name: "Kano", value: 1000 },
  { name: "Port H.", value: 3500 },
  { name: "Enugu", value: 3000 },
  { name: "Lagos", value: 8600 },
  { name: "FCT", value: 8000 },
];

export default function IncomePerStateChart({
  title = "INCOME PER STATE",
  data = DEFAULT_DATA,
  barColor = "#3f6ec2",
}) {
  // compute a rounded-up max for a tidy axis (nearest 500)
  const max = Math.max(...data.map((d) => d.value), 0);
  const niceMax = Math.ceil(max / 500) * 500;

  return (
    <div className="w-full bg-white rounded-xl shadow-lg border border-slate-200">
      <div className="p-4">
        <h2 className="text-center text-slate-700 font-extrabold tracking-wide mb-3">
          {title}
        </h2>
        <div className="w-full h-[360px] md:h-[420px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              layout="vertical"
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" domain={[0, niceMax]} />
              <YAxis type="category" dataKey="name" width={100} />
              <Tooltip formatter={(v) => [v, "Income"]} />
              <Bar dataKey="value" fill={barColor} barSize={28} radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

