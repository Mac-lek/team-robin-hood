import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';

const COLORS = ['#4F6DBA', '#6DA5D9', '#EF7D32', '#F1B60C', '#A7A7A7', '#5FA646'];

function Legend({ items }) {
  return (
    <div className="flex flex-col gap-3 md:pl-6" aria-label="chart legend">
      {items.map((item, index) => (
        <div key={item.name} className="flex items-center gap-3">
          <span
            className="inline-block h-3.5 w-3.5 rounded"
            style={{ background: COLORS[index % COLORS.length] }}
          />
          <span className="text-sm font-medium text-slate-700">
            {item.name}
            <span className="ml-2 text-xs text-slate-500">
              {item.value} {item.value === 1 ? 'car' : 'cars'}
            </span>
          </span>
        </div>
      ))}
    </div>
  );
}

export default function CarChart({ data }) {
  const chartData =
    data && data.length
      ? data
      : [
          { name: 'No cars', value: 1 },
        ];

  return (
    <div className="grid items-center gap-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-md md:grid-cols-[minmax(280px,1fr)_auto]">
      <div>
        <h2 className="mb-3 text-center text-sm font-semibold uppercase tracking-wide text-slate-500">
          Fleet Composition
        </h2>
        <div className="h-[280px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Tooltip
                formatter={(value, _name, item) => {
                  const label = item?.payload?.name ?? '';
                  return [`${value} ${value === 1 ? 'car' : 'cars'}`, label];
                }}
                cursor={{ fill: 'rgba(79,109,186,0.08)' }}
              />
              <Pie
                data={chartData}
                dataKey="value"
                nameKey="name"
                innerRadius={60}
                outerRadius={110}
                startAngle={90}
                endAngle={-270}
                stroke="#fff"
                strokeWidth={2}
              >
                {chartData.map((entry, index) => (
                  <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
      <Legend items={chartData} />
    </div>
  );
}
