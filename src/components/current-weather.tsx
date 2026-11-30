import {
  ArrowDown,
  ArrowUp,
  Droplets,
  MapPin,
  Thermometer,
  Wind,
} from "lucide-react";
import type { WeatherData, GeocodingResponse } from "@/api/types";

interface CurrentWeatherProps {
  data: WeatherData;
  locationName?: GeocodingResponse;
}

function getTheme(id: number, icon: string) {
  const isNight = icon.endsWith("n");

  if (id >= 200 && id < 300)
    return "from-slate-800 via-purple-900 to-slate-900";
  if (id >= 300 && id < 400) return "from-slate-500 via-sky-700 to-slate-800";
  if (id >= 500 && id < 600) return "from-slate-600 via-blue-800 to-slate-900";
  if (id >= 600 && id < 700) return "from-sky-300 via-slate-400 to-slate-600";
  if (id >= 700 && id < 800) return "from-stone-400 via-slate-500 to-slate-700";
  if (id === 800)
    return isNight
      ? "from-indigo-950 via-indigo-900 to-slate-900"
      : "from-sky-400 via-blue-500 to-indigo-600";
  return isNight
    ? "from-slate-700 via-slate-800 to-slate-900"
    : "from-sky-500 via-slate-500 to-slate-600";
}

export function CurrentWeather({ data, locationName }: CurrentWeatherProps) {
  const {
    weather: [currentWeather],
    main: { temp, feels_like, temp_min, temp_max, humidity },
    wind: { speed },
  } = data;

  const formatTemp = (value: number) => `${Math.round(value)}°`;

  const city = locationName?.name ?? data.name;
  const region = [
    locationName?.state,
    locationName?.country ?? data.sys.country,
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <section
      className={`relative flex-1 overflow-hidden rounded-3xl bg-gradient-to-br ${getTheme(
        currentWeather.id,
        currentWeather.icon,
      )} p-6 text-white shadow-xl md:p-8`}
    >
      {/* decorative glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/20 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-black/20 blur-3xl"
      />

      <div className="relative flex h-full flex-col justify-between gap-8">
        {/* top row: location + icon */}
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-white/80">
              <MapPin className="h-4 w-4 shrink-0" />
              <span className="truncate text-sm font-medium">{region}</span>
            </div>
            <h2 className="mt-1 truncate text-3xl font-bold tracking-tight md:text-4xl">
              {city}
            </h2>
            <p className="mt-1 text-base font-medium capitalize text-white/90">
              {currentWeather.description}
            </p>
          </div>

          <img
            src={`https://openweathermap.org/img/wn/${currentWeather.icon}@4x.png`}
            alt={currentWeather.description}
            className="-mr-2 -mt-2 h-28 w-28 shrink-0 object-contain drop-shadow-2xl md:h-36 md:w-36"
          />
        </div>

        {/* temp row */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex items-end gap-4">
            <p className="text-8xl font-bold leading-none tracking-tighter md:text-9xl">
              {formatTemp(temp)}
            </p>
            <div className="mb-2 space-y-1.5 text-sm font-medium">
              <p className="flex items-center gap-1.5 text-white/85">
                <Thermometer className="h-4 w-4" />
                Feels like {formatTemp(feels_like)}
              </p>
              <div className="flex gap-3">
                <span className="flex items-center gap-1 text-sky-200">
                  <ArrowDown className="h-3.5 w-3.5" />
                  {formatTemp(temp_min)}
                </span>
                <span className="flex items-center gap-1 text-rose-200">
                  <ArrowUp className="h-3.5 w-3.5" />
                  {formatTemp(temp_max)}
                </span>
              </div>
            </div>
          </div>

          {/* stat pills */}
          <div className="flex gap-3">
            <div className="rounded-2xl border border-white/20 bg-white/15 px-4 py-3 backdrop-blur-md">
              <div className="flex items-center gap-1.5 text-xs text-white/75">
                <Droplets className="h-3.5 w-3.5" />
                Humidity
              </div>
              <p className="mt-0.5 text-lg font-semibold">{humidity}%</p>
            </div>
            <div className="rounded-2xl border border-white/20 bg-white/15 px-4 py-3 backdrop-blur-md">
              <div className="flex items-center gap-1.5 text-xs text-white/75">
                <Wind className="h-3.5 w-3.5" />
                Wind
              </div>
              <p className="mt-0.5 text-lg font-semibold">{speed} m/s</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
