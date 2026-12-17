import { getAirQuality } from "@/api/airQuality";
import { AirQualityCard } from "@/components/air-quality-card";
import { CurrentWeather } from "@/components/current-weather";
import { FavoriteButton } from "@/components/favorite-button";
import { HourlyTemperature } from "@/components/hourly-temperature";
import WeatherSkeleton from "@/components/loading-skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { WeatherDetails } from "@/components/weather-details";
import { WeatherForecast } from "@/components/weather-forecast";
import { useForecastQuery, useWeatherQuery } from "@/hooks/use-weather";
import { useQuery } from "@tanstack/react-query";
import { format } from "date-fns";
import { AlertTriangle, ArrowLeft, RefreshCw } from "lucide-react";
import { useNavigate, useParams, useSearchParams } from "react-router";

const iconBtn =
  "h-10 w-10 shrink-0 rounded-xl border-border/60 bg-background/50 backdrop-blur-md hover:bg-background/80";

const CityPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const params = useParams();

  const lat = parseFloat(searchParams.get("lat") ?? "");
  const lon = parseFloat(searchParams.get("lon") ?? "");
  const hasValidCoords =
    Number.isFinite(lat) &&
    Number.isFinite(lon) &&
    Math.abs(lat) <= 90 &&
    Math.abs(lon) <= 180;

  const coordinates = hasValidCoords ? { lat, lon } : null;

  const weatherQuery = useWeatherQuery(coordinates);
  const forecastQuery = useForecastQuery(coordinates);

  const airQuality = useQuery({
    queryKey: ["air-quality", coordinates?.lat, coordinates?.lon],
    queryFn: () => getAirQuality(coordinates!.lat, coordinates!.lon),
    enabled: !!coordinates,
  });

  const isRefreshing = weatherQuery.isFetching || forecastQuery.isFetching;

  const handleRefresh = () => {
    weatherQuery.refetch();
    forecastQuery.refetch();
  };

  if (!hasValidCoords) {
    return (
      <Alert
        variant="destructive"
        className="rounded-3xl border-border/60 bg-card/60 backdrop-blur-xl"
      >
        <AlertTriangle className="h-4 w-4" />
        <AlertTitle>Invalid location</AlertTitle>
        <AlertDescription className="flex flex-col gap-4">
          <p>This city link has missing or invalid coordinates.</p>
          <Button
            variant="outline"
            onClick={() => navigate("/")}
            className="w-fit rounded-xl"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to dashboard
          </Button>
        </AlertDescription>
      </Alert>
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
          <p>Something went wrong while fetching data. Please try again.</p>
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={handleRefresh}
              className="rounded-xl"
            >
              <RefreshCw className="mr-2 h-4 w-4" />
              Retry
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate("/")}
              className="rounded-xl"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Button>
          </div>
        </AlertDescription>
      </Alert>
    );
  }

  if (!weatherQuery.data || !forecastQuery.data || !params.cityName) {
    return <WeatherSkeleton />;
  }

  const lastUpdated = weatherQuery.dataUpdatedAt
    ? format(new Date(weatherQuery.dataUpdatedAt), "h:mm a")
    : null;

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <Button
            variant="outline"
            size="icon"
            onClick={() => navigate(-1)}
            aria-label="Go back"
            title="Go back"
            className={iconBtn}
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div className="min-w-0">
            <h1 className="truncate text-2xl font-bold tracking-tight">
              {params.cityName}, {weatherQuery.data.sys.country}
            </h1>
            {lastUpdated && (
              <p className="text-sm text-muted-foreground">
                Updated {lastUpdated}
              </p>
            )}
          </div>
        </div>

        <div className="flex shrink-0 gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={handleRefresh}
            disabled={isRefreshing}
            aria-label="Refresh weather"
            title="Refresh weather"
            className={iconBtn}
          >
            <RefreshCw
              className={`h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`}
            />
          </Button>
          <FavoriteButton
            data={{ ...weatherQuery.data, name: params.cityName }}
          />
        </div>
      </div>

      <div className="grid gap-6">
        <div className="flex flex-col gap-6 lg:flex-row">
          <CurrentWeather data={weatherQuery.data} />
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

export default CityPage;
