import React from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";



const DEFAULT_DATA = [
  { name: "SUV", value: 33 },
  { name: "Sienna", value: 15 },
  { name: "Hilux", value: 16 },
  { name: "Buses", value: 12 },
  { name: "Highlander", value: 11 },
  { name: "Camry", value: 9 },
];


const DEFAULT_COLORS = [
  "#4F6DBA", // SUV (blue)
  "#6DA5D9", // Sienna (light blue)
  "#EF7D32", // Hilux (orange)
  "#F1B60C", // Buses (yellow)
  "#A7A7A7", // Highlander (gray)
  "#5FA646", // Camry (green)
];

function Legend({ items, colors }) {
  return (
    <div className="flex flex-col gap-4 md:pl-4" aria-label="legend">
      {items.map((item, i) => (
        <div key={item.name} className="flex items-center gap-3 min-w-[9rem]">
          <span
            className="inline-block h-4 w-4 rounded"
            style={{ background: colors[i % colors.length] }}
            aria-hidden
          />
          <span className="text-slate-900 font-medium tracking-wide">{item.name}</span>
        </div>
      ))}
    </div>
  );
}

export default function CarChart({
  title = "CARS",
  data = DEFAULT_DATA,
  colors = DEFAULT_COLORS,
}) {
  return (
    <div className="w-full p-4 md:p-6 rounded-xl">
      <div className="mx-auto max-w-5xl grid gap-6 md:grid-cols-[minmax(280px,1fr)_auto] items-center">
        <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-2 md:p-4">
          <h2 className="text-center text-slate-700 font-semibold tracking-wide mb-2">{title}</h2>
          <div className="w-full h-[280px] md:h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
			  <Tooltip
				formatter={(_, _name, item) => {
					const label = item?.payload?.name ?? "";
					const pct = item?.payload?.value ?? 0;
					return [`${pct}%`, label];
				}}
				cursor={{ fill: "rgba(0,0,0,0.04)" }}
			  />
                <Pie
                  data={data}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={50}
                  outerRadius={110}
                  paddingAngle={2}
                  startAngle={90}
                  endAngle={-270}
                  stroke="#ffffff"
                  strokeWidth={3}
                >
                  {data.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
        <Legend items={data} colors={colors} />
      </div>
    </div>
  );
}

