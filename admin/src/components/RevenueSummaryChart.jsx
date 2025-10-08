import React from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  LabelList,
} from "recharts";



const DEFAULT_DATA = [
  { month: "MONTHS", category: "CATEGORY", value: 0 },
  { month: "January", category: "Economy", value: 3000 },
  { month: "Feb - April", category: "Family", value: 2500 },
  { month: "May - July", category: "Business", value: 4000 },
  { month: "Aug. - Oct", category: "Lifestyle", value: 3500 },
  { month: "Nov - Dec.", category: "Luxury", value: 12000 },
];


function XTick(props) {
  const { x, y, payload, data } = props;
  const item = data[payload.index] || {};
  const width = 110;
  const height = 40;
  const rx = 4;
  const top = y + 4;
  const left = x - width / 2;
  const isHeader = item.month === "MONTHS" && item.category === "CATEGORY";

  return (
    <g>
      <rect
        x={left}
        y={top}
        width={width}
        height={height}
        rx={rx}
        ry={rx}
        fill="#ffffff"
        stroke="#d9d9d9"
      />
      <text x={x} y={top + 16} textAnchor="middle" fill="#666" fontSize={12}>
        {item.month || ""}
      </text>
      <text
        x={x}
        y={top + 32}
        textAnchor="middle"
        fill={isHeader ? "#666" : "#666"}
        fontSize={12}
        fontWeight={isHeader ? 700 : 500}
      >
        {item.category || ""}
      </text>
    </g>
  );
}

export default function RevenueSummaryChart({
  title = "REVENUE SUMMARY",
  data = DEFAULT_DATA,
  color = "#3f6ec2",
}) {
  return (
    <div className="w-full bg-white rounded-xl shadow-lg border border-slate-200">
      <div className="p-4 md:p-6">
        <h2 className="text-center text-slate-700 font-extrabold tracking-wide mb-1">{title}</h2>
        <div className="w-full h-[320px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                dataKey="month"
                tick={(tickProps) => <XTick {...tickProps} data={data} />}
                tickLine={false}
                axisLine={false}
                interval={0}
                height={70}
              />
              <YAxis tickLine={false} axisLine={false} />
              <Tooltip
                formatter={(v) => [v, "Revenue"]}
                labelFormatter={(label, payload) => {
                  const p = payload && payload[0] && payload[0].payload;
                  return p ? `${p.month} – ${p.category}` : label;
                }}
              />
              <Line
                type="monotone"
                dataKey="value"
                stroke={color}
                strokeWidth={3}
                dot={{ r: 4, strokeWidth: 2, stroke: "#3f6ec2" }}
                activeDot={{ r: 6 }}
              >
                <LabelList
                  dataKey="value"
                  position="top"
                  offset={8}
                  formatter={(v) => `${v}`}
                />
              </Line>
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

