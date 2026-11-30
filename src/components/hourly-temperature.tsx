import {
  Area,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { format } from "date-fns";
import { ArrowDown, ArrowUp } from "lucide-react";
import type { ForecastData } from "@/api/types";

interface HourlyTemperatureProps {
  data: ForecastData;
}

interface ChartData {
  time: string;
  temp: number;
  feels_like: number;
}

export function HourlyTemperature({ data }: HourlyTemperatureProps) {
  // Next 24 hours (3-hour intervals)
  const chartData: ChartData[] = data.list.slice(0, 8).map((item) => ({
    time: format(new Date(item.dt * 1000), "ha"),
    temp: Math.round(item.main.temp),
    feels_like: Math.round(item.main.feels_like),
  }));

  const temps = chartData.map((d) => d.temp);
  const high = Math.max(...temps);
  const low = Math.min(...temps);

  return (
    <section className="flex flex-1 flex-col rounded-3xl border border-border/60 bg-card/60 p-6 shadow-lg shadow-black/5 backdrop-blur-xl">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold tracking-tight">
            Next 24 Hours
          </h3>
          <p className="text-sm text-muted-foreground">
            Temperature trend, every 3 hours
          </p>
        </div>
        <div className="flex gap-2 text-sm font-medium">
          <span className="flex items-center gap-1 rounded-full bg-rose-500/10 px-2.5 py-1 text-rose-500">
            <ArrowUp className="h-3.5 w-3.5" />
            {high}°
          </span>
          <span className="flex items-center gap-1 rounded-full bg-sky-500/10 px-2.5 py-1 text-sky-500">
            <ArrowDown className="h-3.5 w-3.5" />
            {low}°
          </span>
        </div>
      </div>

      <div className="mt-4 h-[220px] w-full flex-1">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={chartData}
            margin={{ top: 8, right: 8, left: -16, bottom: 0 }}
          >
            <defs>
              <linearGradient id="tempFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0ea5e9" stopOpacity={0.45} />
                <stop offset="100%" stopColor="#0ea5e9" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid
              vertical={false}
              strokeDasharray="3 3"
              stroke="var(--border)"
            />
            <XAxis
              dataKey="time"
              stroke="var(--muted-foreground)"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <YAxis
              stroke="var(--muted-foreground)"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              domain={["dataMin - 2", "dataMax + 2"]}
              tickFormatter={(value) => `${Math.round(value)}°`}
            />
            <Tooltip
              cursor={{ stroke: "var(--muted-foreground)", strokeDasharray: 4 }}
              content={({ active, payload, label }) => {
                if (!active || !payload?.length) return null;
                const point = payload[0].payload as ChartData;
                return (
                  <div className="rounded-xl border border-border/60 bg-background/90 p-3 shadow-lg backdrop-blur-md">
                    <p className="mb-2 text-xs font-medium text-muted-foreground">
                      {label}
                    </p>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex flex-col">
                        <span className="text-[0.7rem] uppercase text-muted-foreground">
                          Temp
                        </span>
                        <span className="text-lg font-bold">{point.temp}°</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[0.7rem] uppercase text-muted-foreground">
                          Feels like
                        </span>
                        <span className="text-lg font-bold">
                          {point.feels_like}°
                        </span>
                      </div>
                    </div>
                  </div>
                );
              }}
            />

            <Area
              type="monotone"
              dataKey="temp"
              stroke="#0ea5e9"
              strokeWidth={3}
              fill="url(#tempFill)"
              dot={false}
              activeDot={{ r: 5, strokeWidth: 2, stroke: "var(--background)" }}
            />
            <Line
              type="monotone"
              dataKey="feels_like"
              stroke="var(--muted-foreground)"
              strokeWidth={2}
              strokeDasharray="5 5"
              dot={false}
              activeDot={false}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <span className="h-0.5 w-4 rounded bg-sky-500" />
          Temperature
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-0 w-4 border-t-2 border-dashed border-muted-foreground" />
          Feels like
        </span>
      </div>
    </section>
  );
}
