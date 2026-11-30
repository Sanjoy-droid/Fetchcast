import { useNavigate } from "react-router";
import { useWeatherQuery } from "@/hooks/use-weather";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { X, Loader2, Star } from "lucide-react";
import { useFavorites } from "@/hooks/use-favorite";
import { toast } from "./ui/toast";

interface FavoriteCityTabletProps {
  id: string;
  name: string;
  lat: number;
  lon: number;
  onRemove: (id: string) => void;
}

function FavoriteCityTablet({
  id,
  name,
  lat,
  lon,
  onRemove,
}: FavoriteCityTabletProps) {
  const navigate = useNavigate();
  const { data: weather, isLoading } = useWeatherQuery({ lat, lon });

  const handleClick = () => {
    navigate(`/city/${name}?lat=${lat}&lon=${lon}`);
  };

  return (
    <div
      onClick={handleClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleClick();
        }
      }}
      role="button"
      tabIndex={0}
      className="group relative flex min-w-[260px] cursor-pointer items-center gap-3 rounded-2xl border border-border/60 bg-card/60 p-4 pr-5 shadow-lg shadow-black/5 backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:bg-card/90 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <button
        type="button"
        aria-label={`Remove ${name} from favorites`}
        title="Remove"
        className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full border border-border/60 bg-background text-muted-foreground shadow transition-all hover:bg-destructive hover:text-white focus-visible:opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
        onClick={(e) => {
          e.stopPropagation();
          onRemove(id);
          toast.add({
            type: "error",
            description: `Removed ${name} from Favorites`,
            priority: "high",
          });
        }}
      >
        <X className="h-3.5 w-3.5" />
      </button>

      {isLoading ? (
        <div className="flex h-12 w-full items-center justify-center">
          <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
        </div>
      ) : weather ? (
        <>
          <img
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            alt={weather.weather[0].description}
            className="h-12 w-12 shrink-0 object-contain"
          />
          <div className="min-w-0 flex-1">
            <p className="truncate font-semibold leading-tight">{name}</p>
            <p className="text-xs text-muted-foreground">
              {weather.sys.country}
            </p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold leading-none tracking-tight">
              {Math.round(weather.main.temp)}°
            </p>
            <p className="mt-1 max-w-[90px] truncate text-xs capitalize text-muted-foreground">
              {weather.weather[0].description}
            </p>
          </div>
        </>
      ) : (
        <div className="min-w-0 flex-1">
          <p className="truncate font-semibold">{name}</p>
          <p className="text-xs text-muted-foreground">Weather unavailable</p>
        </div>
      )}
    </div>
  );
}

export function FavoriteCities() {
  const { favorites, removeFavorite } = useFavorites();

  if (!favorites.length) {
    return null;
  }

  return (
    <section className="space-y-3">
      <div className="flex items-center gap-2">
        <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
        <h2 className="text-lg font-semibold tracking-tight">Favorites</h2>
        <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
          {favorites.length}
        </span>
      </div>

      <ScrollArea className="w-full">
        <div className="flex gap-4 px-1 pb-4 pt-3">
          {favorites.map((city) => (
            <FavoriteCityTablet
              key={city.id}
              {...city}
              onRemove={() => removeFavorite.mutate(city.id)}
            />
          ))}
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </section>
  );
}
