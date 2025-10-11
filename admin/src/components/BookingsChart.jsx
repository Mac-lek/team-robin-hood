import React from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";


const DEFAULT_DATA = [
  { name: "Economy", value: 23 },
  { name: "Family", value: 14 },
  { name: "Business", value: 20 },
  { name: "Lifestyle", value: 17 },
  { name: "Luxury", value: 26 },
];

const DEFAULT_COLORS = [
  "#315fab", // Economy (blue)
  "#e47b2e", // Family (orange)
  "#9e9e9e", // Business (gray)
  "#f1b60c", // Lifestyle (yellow)
  "#6da5d9", // Luxury (light blue)
];

const RADIAN = Math.PI / 180;
const renderLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, value }) => {
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);
  return (
    <text
      x={x}
      y={y}
      fill="#ffffff"
      textAnchor={x > cx ? "start" : "end"}
      dominantBaseline="central"
      fontWeight={700}
      fontSize={14}
    >
      {`${value}%`}
    </text>
  );
};

function Legend({ items, colors }) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 mb-2" aria-label="legend">
      {items.map((item, i) => (
        <div key={item.name} className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded" style={{ background: colors[i % colors.length] }} />
          <span className="text-slate-700 text-sm font-medium">{item.name}</span>
        </div>
      ))}
    </div>
  );
}

export default function BookingsChart({
  title = "TOTAL BOOKINGS",
  data = DEFAULT_DATA,
  colors = DEFAULT_COLORS,
}) {
  return (
    <div className="w-full bg-white rounded-xl shadow-lg border border-slate-200">
      <div className="p-4">
        <h2 className="text-center text-slate-700 font-extrabold tracking-wide mb-2">{title}</h2>
        <Legend items={data} colors={colors} />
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
                cx="50%"
                cy="50%"
                outerRadius={110}
                labelLine={false}
                label={renderLabel}
                stroke="#ffffff"
                strokeWidth={1}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

