import { ArrowDown, ArrowUp, Droplets, Wind } from "lucide-react";
import { format } from "date-fns";
import type { ForecastData } from "@/api/types";

interface WeatherForecastProps {
  data: ForecastData;
}

interface DailyAccumulator {
  date: number;
  temp_min: number;
  temp_max: number;
  humiditySum: number;
  windSum: number;
  count: number;
  noonDiff: number;
  weather: {
    id: number;
    main: string;
    description: string;
    icon: string;
  };
}

export function WeatherForecast({ data }: WeatherForecastProps) {
  // Group 3-hour entries by day
  const grouped = data.list.reduce(
    (acc, forecast) => {
      const dateObj = new Date(forecast.dt * 1000);
      const key = format(dateObj, "yyyy-MM-dd");
      const noonDiff = Math.abs(dateObj.getHours() - 12);

      if (!acc[key]) {
        acc[key] = {
          date: forecast.dt,
          temp_min: forecast.main.temp_min,
          temp_max: forecast.main.temp_max,
          humiditySum: forecast.main.humidity,
          windSum: forecast.wind.speed,
          count: 1,
          noonDiff,
          weather: forecast.weather[0],
        };
      } else {
        const day = acc[key];
        day.temp_min = Math.min(day.temp_min, forecast.main.temp_min);
        day.temp_max = Math.max(day.temp_max, forecast.main.temp_max);
        day.humiditySum += forecast.main.humidity;
        day.windSum += forecast.wind.speed;
        day.count += 1;
        // use the entry closest to midday for icon + description
        if (noonDiff < day.noonDiff) {
          day.noonDiff = noonDiff;
          day.weather = forecast.weather[0];
        }
      }

      return acc;
    },
    {} as Record<string, DailyAccumulator>,
  );

  // Next 5 days (skip today)
  const nextDays = Object.values(grouped)
    .slice(1, 6)
    .map((d) => ({
      ...d,
      humidity: Math.round(d.humiditySum / d.count),
      wind: Math.round((d.windSum / d.count) * 10) / 10,
    }));

  const formatTemp = (temp: number) => `${Math.round(temp)}°`;

  // Shared scale for the temperature range bars
  const weekMin = Math.min(...nextDays.map((d) => d.temp_min));
  const weekMax = Math.max(...nextDays.map((d) => d.temp_max));
  const span = weekMax - weekMin || 1;

  return (
    <section className="rounded-3xl border border-border/60 bg-card/60 p-6 shadow-lg shadow-black/5 backdrop-blur-xl">
      <div>
        <h3 className="text-lg font-semibold tracking-tight">5-Day Forecast</h3>
        <p className="text-sm text-muted-foreground">
          Daily range, humidity and wind
        </p>
      </div>

      <div className="mt-5 space-y-2">
        {nextDays.map((day) => {
          const left = ((day.temp_min - weekMin) / span) * 100;
          const width = Math.max(
            8,
            ((day.temp_max - day.temp_min) / span) * 100,
          );

          return (
            <div
              key={day.date}
              className="flex items-center gap-3 rounded-2xl border border-border/60 bg-background/50 px-3 py-2 transition-colors hover:bg-background/80 sm:gap-4"
            >
              <img
                src={`https://openweathermap.org/img/wn/${day.weather.icon}@2x.png`}
                alt={day.weather.description}
                className="h-12 w-12 shrink-0 object-contain"
              />

              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold">
                  {format(new Date(day.date * 1000), "EEE, MMM d")}
                </p>
                <p className="truncate text-sm capitalize text-muted-foreground">
                  {day.weather.description}
                </p>
              </div>

              {/* range bar */}
              <div className="flex w-36 shrink-0 items-center gap-2 text-sm font-medium sm:w-44">
                <span className="flex w-9 items-center justify-end gap-0.5 text-sky-500">
                  <ArrowDown className="h-3 w-3" />
                  {formatTemp(day.temp_min)}
                </span>
                <div className="relative h-1.5 flex-1 rounded-full bg-muted">
                  <div
                    className="absolute h-full rounded-full bg-gradient-to-r from-sky-400 to-rose-400"
                    style={{ left: `${left}%`, width: `${width}%` }}
                  />
                </div>
                <span className="flex w-9 items-center gap-0.5 text-rose-500">
                  <ArrowUp className="h-3 w-3" />
                  {formatTemp(day.temp_max)}
                </span>
              </div>

              {/* humidity + wind */}
              <div className="hidden w-16 shrink-0 flex-col gap-0.5 text-xs text-muted-foreground lg:flex">
                <span className="flex items-center gap-1">
                  <Droplets className="h-3.5 w-3.5 text-sky-500" />
                  {day.humidity}%
                </span>
                <span className="flex items-center gap-1">
                  <Wind className="h-3.5 w-3.5 text-sky-500" />
                  {day.wind} m/s
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
