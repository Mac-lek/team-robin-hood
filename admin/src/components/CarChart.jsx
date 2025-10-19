import { useMemo } from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { useCars } from "../contexts/CarContext";

const DEFAULT_DATA = [
  { name: "SUV", value: 6 },
  { name: "Sedan", value: 4 },
  { name: "Hatchback", value: 3 },
  { name: "Truck", value: 2 },
  { name: "Coupe", value: 1 },
];

const DEFAULT_COLORS = [
  "#4F6DBA",
  "#6DA5D9",
  "#EF7D32",
  "#F1B60C",
  "#A7A7A7",
  "#5FA646",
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
          <span className="text-slate-900 font-medium tracking-wide">
            {item.name}
            <span className="ml-2 text-sm font-normal text-slate-600">
              {item.value} {item.value === 1 ? "car" : "cars"}
            </span>
          </span>
        </div>
      ))}
    </div>
  );
}

const formatSegmentLabel = (value = "") =>
  value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();

export default function CarChart({
  title = "Fleet Distribution",
  colors = DEFAULT_COLORS,
}) {
  const { cars, isLoading } = useCars();

  const chartData = useMemo(() => {
    if (!cars || cars.length === 0) {
      return null;
    }

    const counter = cars.reduce((acc, car) => {
      const key = car?.carType || "other";
      acc[key] = (acc[key] || 0) + 1;
      return acc;
    }, {});

    return Object.entries(counter)
      .map(([name, value]) => ({
        name: formatSegmentLabel(name),
        value,
      }))
      .sort((a, b) => b.value - a.value);
  }, [cars]);

  const data = chartData;

  return (
    <div className="w-full rounded-xl bg-white p-4 md:p-6 shadow-lg border border-slate-200">
      <h2 className="mb-4 text-lg font-semibold text-[#0C3B2E] tracking-wide text-center md:text-left">
        {title}
      </h2>

      {data && data.length > 0 ? (
        <div className="mx-auto max-w-5xl grid gap-6 md:grid-cols-[minmax(260px,1fr)_auto] items-center">
          <div className="w-full h-[280px] md:h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Tooltip
                  formatter={(value, _label, entry) => {
                    const name = entry?.payload?.name ?? "Segment";
                    return [`${value} ${value === 1 ? "car" : "cars"}`, name];
                  }}
                  cursor={{ fill: "rgba(0,0,0,0.04)" }}
                />
                <Pie
                  data={data}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={55}
                  outerRadius={115}
                  paddingAngle={2}
                  startAngle={90}
                  endAngle={-270}
                  stroke="#ffffff"
                  strokeWidth={3}
                >
                  {data.map((_, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={colors[index % colors.length]}
                    />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>

          <Legend items={data} colors={colors} />
        </div>
      ) : (
        <div className="mx-auto flex h-[280px] w-full items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 text-sm text-slate-500">
          No fleet data yet. Add vehicles to populate the chart.
        </div>
      )}

      {isLoading && (
        <p className="mt-4 text-center text-sm text-slate-500">
          Loading fleet statistics…
        </p>
      )}

      {!isLoading && (!data || data.length === 0) && (
        <p className="mt-4 text-center text-sm text-slate-500">
          Add vehicles to populate the fleet chart.
        </p>
      )}
    </div>
  );
}
