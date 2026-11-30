import { Compass, Gauge, Navigation, Sunrise, Sunset } from "lucide-react";
import { format } from "date-fns";
import type { WeatherData } from "@/api/types";

interface WeatherDetailsProps {
  data: WeatherData;
}

const DIRECTIONS = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];

function getWindDirection(degree: number) {
  const d = ((degree % 360) + 360) % 360;
  return DIRECTIONS[Math.round(d / 45) % 8];
}

export function WeatherDetails({ data }: WeatherDetailsProps) {
  const { wind, main, sys, dt } = data;

  const formatTime = (timestamp: number) =>
    format(new Date(timestamp * 1000), "h:mm a");

  const daylightSeconds = sys.sunset - sys.sunrise;
  const daylightH = Math.floor(daylightSeconds / 3600);
  const daylightM = Math.floor((daylightSeconds % 3600) / 60);

  // `dt` = time the weather was measured (pure, no Date.now())
  const sunProgress = Math.min(
    100,
    Math.max(0, ((dt - sys.sunrise) / daylightSeconds) * 100),
  );

  const tile =
    "rounded-2xl border border-border/60 bg-background/50 p-4 transition-colors hover:bg-background/80";
  const chip = "flex h-9 w-9 items-center justify-center rounded-xl";

  return (
    <section className="rounded-3xl border border-border/60 bg-card/60 p-6 shadow-lg shadow-black/5 backdrop-blur-xl">
      <div>
        <h3 className="text-lg font-semibold tracking-tight">
          Weather Details
        </h3>
        <p className="text-sm text-muted-foreground">
          Sun, wind and pressure right now
        </p>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3">
        {/* Sun – spans full width */}
        <div className={`${tile} col-span-2`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className={`${chip} bg-orange-500/15 text-orange-500`}>
                <Sunrise className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs text-muted-foreground">Sunrise</p>
                <p className="font-semibold">{formatTime(sys.sunrise)}</p>
              </div>
            </div>
            <div className="text-center">
              <p className="text-xs text-muted-foreground">Daylight</p>
              <p className="text-sm font-semibold">
                {daylightH}h {daylightM}m
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-xs text-muted-foreground">Sunset</p>
                <p className="font-semibold">{formatTime(sys.sunset)}</p>
              </div>
              <span className={`${chip} bg-indigo-500/15 text-indigo-500`}>
                <Sunset className="h-5 w-5" />
              </span>
            </div>
          </div>

          <div className="relative mt-4 h-1.5 rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-gradient-to-r from-orange-400 to-indigo-500"
              style={{ width: `${sunProgress}%` }}
            />
            <div
              className="absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-background bg-amber-400 shadow"
              style={{ left: `${sunProgress}%` }}
            />
          </div>
        </div>

        {/* Wind direction */}
        <div className={tile}>
          <div className="flex items-center justify-between">
            <span className={`${chip} bg-emerald-500/15 text-emerald-500`}>
              <Compass className="h-5 w-5" />
            </span>
            <Navigation
              className="h-5 w-5 text-emerald-500 transition-transform"
              style={{ transform: `rotate(${wind.deg + 180 - 45}deg)` }}
            />
          </div>
          <p className="mt-3 text-xs text-muted-foreground">Wind direction</p>
          <p className="font-semibold">
            {getWindDirection(wind.deg)}{" "}
            <span className="text-sm font-normal text-muted-foreground">
              {wind.deg}°
            </span>
          </p>
        </div>

        {/* Pressure */}
        <div className={tile}>
          <span className={`${chip} bg-purple-500/15 text-purple-500`}>
            <Gauge className="h-5 w-5" />
          </span>
          <p className="mt-3 text-xs text-muted-foreground">Pressure</p>
          <p className="font-semibold">
            {main.pressure}{" "}
            <span className="text-sm font-normal text-muted-foreground">
              hPa
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
