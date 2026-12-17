import { getAirQuality } from "@/api/airQuality";
import { useQuery } from "@tanstack/react-query";
import { CurrentWeather } from "@/components/current-weather";
import { FavoriteCities } from "@/components/favorite-cities";
import { HourlyTemperature } from "@/components/hourly-temperature";
import WeatherSkeleton from "@/components/loading-skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { WeatherDetails } from "@/components/weather-details";
import { WeatherForecast } from "@/components/weather-forecast";
import { useGeolocation } from "@/hooks/use-geolocation";
import {
  useForecastQuery,
  useReverseGeocodeQuery,
  useWeatherQuery,
} from "@/hooks/use-weather";
import { format } from "date-fns";
import { AlertTriangle, MapPin, RefreshCw } from "lucide-react";
import { AirQualityCard } from "@/components/air-quality-card";

const WeatherDashboard = () => {
  const {
    coordinates,
    error: locationError,
    getLocation,
    isLoading: locationLoading,
  } = useGeolocation();

  const weatherQuery = useWeatherQuery(coordinates);
  const forecastQuery = useForecastQuery(coordinates);
  const locationQuery = useReverseGeocodeQuery(coordinates);
  const airQuality = useQuery({
    queryKey: ["air-quality", coordinates?.lat, coordinates?.lon],
    queryFn: () => getAirQuality(coordinates!.lat, coordinates!.lon),
    enabled: !!coordinates,
  });

  const isRefreshing =
    weatherQuery.isFetching ||
    forecastQuery.isFetching ||
    locationQuery.isFetching;

  const handleRefresh = () => {
    getLocation();
    if (coordinates) {
      weatherQuery.refetch();
      forecastQuery.refetch();
      locationQuery.refetch();
    }
  };

  if (locationLoading) {
    return <WeatherSkeleton />;
  }

  if (locationError) {
    return (
      <Alert
        variant="destructive"
        className="rounded-3xl border-border/60 bg-card/60 backdrop-blur-xl"
      >
        <AlertTriangle className="h-4 w-4" />
        <AlertTitle>Location error</AlertTitle>
        <AlertDescription className="flex flex-col gap-4">
          <p>{locationError}</p>
          <Button
            variant="outline"
            onClick={getLocation}
            className="w-fit rounded-xl"
          >
            <MapPin className="mr-2 h-4 w-4" />
            Enable location
          </Button>
        </AlertDescription>
      </Alert>
    );
  }

  if (!coordinates) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center gap-4 rounded-3xl border border-border/60 bg-card/60 p-10 text-center shadow-lg shadow-black/5 backdrop-blur-xl">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-400 to-indigo-500 text-white shadow-md shadow-sky-500/30">
          <MapPin className="h-7 w-7" />
        </div>
        <div className="space-y-1">
          <h2 className="text-xl font-semibold tracking-tight">
            Location required
          </h2>
          <p className="text-sm text-muted-foreground">
            Enable location access to see your local weather, or search for a
            city above.
          </p>
        </div>
        <Button onClick={getLocation} className="rounded-xl">
          <MapPin className="mr-2 h-4 w-4" />
          Enable location
        </Button>
      </div>
    );
  }

  if (weatherQuery.error || forecastQuery.error) {
    return (
      <Alert
        variant="destructive"
        className="rounded-3xl border-border/60 bg-card/60 backdrop-blur-xl"
      >
        <AlertTriangle className="h-4 w-4" />
        <AlertTitle>Failed to load weather</AlertTitle>
        <AlertDescription className="flex flex-col gap-4">
          <p>
            Something went wrong while fetching weather data. Check your
            connection and try again.
          </p>
          <Button
            variant="outline"
            onClick={handleRefresh}
            className="w-fit rounded-xl"
          >
            <RefreshCw className="mr-2 h-4 w-4" />
            Retry
          </Button>
        </AlertDescription>
      </Alert>
    );
  }

  if (!weatherQuery.data || !forecastQuery.data) {
    return <WeatherSkeleton />;
  }

  const locationName = locationQuery.data?.[0];
  const placeLabel = [
    locationName?.name,
    locationName?.state,
    locationName?.country,
  ]
    .filter(Boolean)
    .join(", ");

  const lastUpdated = weatherQuery.dataUpdatedAt
    ? format(new Date(weatherQuery.dataUpdatedAt), "h:mm a")
    : null;

  return (
    <div className="space-y-8">
      <FavoriteCities />

      <div className="flex items-center justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-2xl font-bold tracking-tight">My Location</h1>
          <p className="flex items-center gap-1.5 truncate text-sm text-muted-foreground">
            <MapPin className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">{placeLabel || "Locating…"}</span>
            {lastUpdated && (
              <span className="shrink-0">· Updated {lastUpdated}</span>
            )}
          </p>
        </div>
        <Button
          variant="outline"
          size="icon"
          onClick={handleRefresh}
          disabled={isRefreshing}
          aria-label="Refresh weather"
          title="Refresh weather"
          className="h-10 w-10 shrink-0 rounded-xl border-border/60 bg-background/50 backdrop-blur-md hover:bg-background/80"
        >
          <RefreshCw
            className={`h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`}
          />
        </Button>
      </div>

      <div className="grid gap-6">
        <div className="flex flex-col gap-6 lg:flex-row">
          <CurrentWeather
            data={weatherQuery.data}
            locationName={locationName}
          />
          <HourlyTemperature data={forecastQuery.data} />
        </div>

        <div className="grid items-start gap-6 md:grid-cols-2">
          <WeatherDetails data={weatherQuery.data} />
          {airQuality.data && <AirQualityCard data={airQuality.data} />}
          <WeatherForecast data={forecastQuery.data} />
        </div>
      </div>
    </div>
  );
};

export default WeatherDashboard;
